import { afterNextRender, Component, DestroyRef, ElementRef, inject, output, signal, viewChild } from '@angular/core';
import { Viewport } from '../services/viewport';

const NAV_LINKS = [
  { name: 'What I do', href: '#what-i-do' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
];

// Scroll container of the page (see pages/index.page.ts)
const ROOT_SELECTOR = '.h-screen.overflow-y-auto';
const OFFSET = 8;
const ROOT_MARGIN = '-40% 0px -40% 0px';

/** Navbar + active-section tracking (replaces the `useActiveSection` hook). */
@Component({
  selector: 'app-navbar',
  template: `
    <div
      #nav
      [class]="
        (isWide() ? 'lg:sticky top-6' : 'fixed top-1') +
        ' z-50 flex justify-center w-full font-manrope px-4 left-0'
      "
    >
      <div class="w-full max-w-lg flex items-center gap-3">
        <!-- Mobile toggle button inside navbar -->
        @if (!isWide()) {
          <button
            type="button"
            (click)="menuClick.emit()"
            class="h-10 w-10 bg-bg border border-white/10 rounded-2xl text-white shadow-2xl flex-none flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <i class="fa-solid fa-id-card text-lg"></i>
          </button>
        }

        <nav class="flex-1 backdrop-blur-md border border-white/10 rounded-2xl p-1 shadow-2xl">
          <ul class="reset-list flex items-center justify-between gap-1">
            @for (link of links; track link.href) {
              <li class="flex-1 text-center">
                <a
                  [href]="link.href"
                  (click)="handleNavClick($event, link.href)"
                  [class]="
                    'relative block py-1.5 px-3 text-sm font-bold tracking-tight rounded-xl transition-all duration-200 ' +
                    (activeSection() === link.href
                      ? 'text-primary bg-primary/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]'
                      : 'text-white/60 hover:text-white hover:bg-white/5')
                  "
                >
                  {{ link.name }}

                  @if (activeSection() === link.href) {
                    <span
                      class="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                    ></span>
                  }
                </a>
              </li>
            }
          </ul>
        </nav>
      </div>
    </div>
  `,
})
export class Navbar {
  readonly menuClick = output<void>();

  protected readonly links = NAV_LINKS;
  protected readonly isWide = inject(Viewport).isWide;
  protected readonly activeSection = signal('');

  private readonly nav = viewChild.required<ElementRef<HTMLElement>>('nav');
  private scrollRoot: HTMLElement | null = null;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(this.track()));
  }

  ////////////////////////////////
  // Active section tracking
  ////////////////////////////////

  private track(): () => void {
    const ids = this.links.map((l) => l.href.replace(/^#/, ''));
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!elements.length) return () => {};

    const scrollRoot = this.detectScrollRoot(elements);
    this.scrollRoot = scrollRoot;

    // 1. Intersection Observer for reliable high-level tracking
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        visible.sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0));
        this.activeSection.set(`#${visible[0].target.id}`);
      },
      { root: scrollRoot, rootMargin: ROOT_MARGIN, threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    elements.forEach((el) => observer.observe(el));

    // 2. Initial state & fallback scroll listener (handles mobile/edge cases)
    const updateActive = () => this.activeByCentroid(elements, scrollRoot);

    const hash = window.location.hash;
    if (hash && ids.includes(hash.replace(/^#/, ''))) this.activeSection.set(hash);
    else updateActive();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    };
    const onHashChange = () => this.activeSection.set(window.location.hash || '');

    const scrollEl: HTMLElement | Window = scrollRoot ?? window;
    scrollEl.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateActive);
    window.addEventListener('hashchange', onHashChange);

    return () => {
      observer.disconnect();
      scrollEl.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateActive);
      window.removeEventListener('hashchange', onHashChange);
    };
  }

  private detectScrollRoot(elements: HTMLElement[]): HTMLElement | null {
    const s = document.querySelector(ROOT_SELECTOR) as HTMLElement | null;
    if (s && s.scrollHeight > s.clientHeight && elements.every((el) => s.contains(el))) return s;

    // Fallback: nearest scrollable ancestor
    let candidate = elements[0]?.parentElement;
    while (candidate && candidate !== document.body) {
      if (candidate.scrollHeight > candidate.clientHeight) return candidate;
      candidate = candidate.parentElement;
    }
    return null;
  }

  private activeByCentroid(elements: HTMLElement[], root: HTMLElement | null) {
    const rootRect = root?.getBoundingClientRect();
    const viewportCenter = (rootRect ? rootRect.height : window.innerHeight) / 2;

    let best: { id: string; distance: number } | null = null;
    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      const top = rootRect ? rect.top - rootRect.top : rect.top;
      const distance = Math.abs(top + rect.height / 2 - viewportCenter);
      if (!best || distance < best.distance) best = { id: el.id, distance };
    }

    if (best) this.activeSection.set(`#${best.id}`);
  }

  ////////////////////////////////
  // Handlers
  ////////////////////////////////

  protected handleNavClick(e: Event, href: string) {
    e.preventDefault();

    const el = document.getElementById(href.replace(/^#/, ''));
    if (!el) return;

    const navHeight = this.nav().nativeElement.getBoundingClientRect().height || 0;
    const finalOffset = navHeight + OFFSET;

    // Use scroll-padding-top + hash for native, reliable smooth-scrolling
    const scrollRoot = this.scrollRoot ?? document.documentElement;
    const prevPadding = scrollRoot.style.scrollPaddingTop;

    scrollRoot.style.scrollPaddingTop = `${finalOffset}px`;
    window.location.hash = href;

    setTimeout(() => {
      if (scrollRoot.style.scrollPaddingTop === `${finalOffset}px`) {
        scrollRoot.style.scrollPaddingTop = prevPadding;
      }
    }, 1000);

    try {
      window.history.pushState(null, '', href);
    } catch {}
    this.activeSection.set(href);
  }
}
