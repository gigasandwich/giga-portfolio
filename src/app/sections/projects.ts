import { Component, computed, inject, signal, WritableSignal } from '@angular/core';
import { BackgroundlessButton } from '../components/backgroundless-button';
import { CardContainer } from '../components/card-container';
import { CardlikeButton } from '../components/cardlike-button';
import { Reveal } from '../components/reveal';
import { Title } from '../components/title';
import projectsData, { ProjectType } from '../data/projects/projects';
import { Viewport } from '../services/viewport';

@Component({
  selector: 'app-projects',
  imports: [Reveal, Title, BackgroundlessButton, CardContainer, CardlikeButton],
  host: { class: 'block', '(window:keydown.escape)': 'selected.set(null)' },
  template: `
    @if (filtered().length === 0) {
      <section>
        <app-title>Projects</app-title>
        <p class="text-white/70">No projects match the selected filters.</p>
        <div class="mt-4">
          <app-cardlike-button content="Reset filters" color="bg-white/6 text-white" (click)="resetFilters()" />
        </div>
      </section>
    } @else {
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start p-4">
        <aside class="col-span-1 flex flex-col gap-6">
          <div>
            <h3 class="text-white mb-2">Languages</h3>
            <!-- This layout will visually break later, God help me -->
            <div class="flex flex-nowrap gap-2 max-w-full py-2 pr-3 overflow-x-auto thin-scrollbar lg:flex-wrap lg:overflow-visible">
              @for (lang of languages; track lang) {
                <div class="relative shrink-0">
                  <app-backgroundless-button
                    [content]="lang"
                    [active]="languageFilter().includes(lang)"
                    (click)="toggle(languageFilter, lang)"
                  />
                  <span [class]="badgeClass">{{ languageCount(lang) }}</span>
                </div>
              }
            </div>
          </div>

          <div>
            <h3 class="text-white mb-2">Stack</h3>
            <div class="flex flex-nowrap gap-2 max-w-full py-2 pr-3 overflow-x-auto thin-scrollbar lg:flex-wrap lg:overflow-visible">
              @for (s of stack; track s) {
                <div class="relative shrink-0">
                  <app-backgroundless-button
                    [content]="s"
                    [active]="stackFilter().includes(s)"
                    (click)="toggle(stackFilter, s)"
                  />
                  <span [class]="badgeClass">{{ stackCount(s) }}</span>
                </div>
              }
            </div>
          </div>

          <div>
            <h3 class="text-white mb-2">Themes</h3>
            <div class="flex flex-nowrap gap-2 max-w-full py-2 pr-3 overflow-x-auto thin-scrollbar lg:flex-wrap lg:overflow-visible">
              @for (t of themes; track t) {
                <div class="relative shrink-0">
                  <app-backgroundless-button
                    [content]="t"
                    [active]="themeFilter().includes(t)"
                    (click)="toggle(themeFilter, t)"
                  />
                  <span [class]="badgeClass">{{ themeCount(t) }}</span>
                </div>
              }
            </div>
          </div>

          <div class="mt-4">
            <app-cardlike-button content="Reset filters" color="bg-white/6 text-white" (click)="resetFilters()" />
          </div>
        </aside>

        <div class="col-span-1 lg:col-span-2">
          <app-card-container
            [contentKey]="languageFilter().join(',') + '-' + stackFilter().join(',') + '-' + themeFilter().join(',') + '-' + pageIndex()"
            (prev)="prev()"
            (next)="next()"
            cardClass="min-h-[700px] max-h-[700px] lg:min-h-[850px] lg:max-h-[850px]"
          >
            <div class="max-w-4xl mx-auto w-full pb-12">
              <div appReveal class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                @for (proj of currentPage(); track proj.title) {
                  <article
                    (click)="selected.set(proj)"
                    class="giga-sub-card cursor-pointer p-4 h-full flex flex-col"
                  >
                    <header class="flex items-start gap-3">
                      <div class="flex h-11 w-11 items-center justify-center bg-primary/15 rounded-full text-primary flex-none shrink-0">
                        <i class="fa-solid fa-folder-open"></i>
                      </div>
                      <div class="flex-1 min-w-0">
                        <h3 class="font-semibold text-white truncate text-lg">{{ proj.title }}</h3>
                        @if (proj.date) {
                          <time class="block text-xs text-white/60 mt-1" [attr.datetime]="proj.date.toISOString()">
                            {{ formatDate(proj.date) }}
                          </time>
                        }
                      </div>
                    </header>

                    <div class="mt-3 text-sm text-white/80 line-clamp-3 flex-1">{{ proj.description }}</div>

                    <div class="mt-4 flex flex-col gap-3">
                      <!-- Wraps over rows; scrolls vertically past ~2 rows -->
                      <div class="flex flex-wrap items-center gap-2 max-h-[4.75rem] overflow-y-auto pr-1 mid-scrollbar">
                        @for (language of proj.languages; track language) {
                          <app-backgroundless-button
                            size="sm"
                            [content]="language"
                            [active]="languageFilter().includes(language)"
                            (click)="$event.stopPropagation(); toggle(languageFilter, language)"
                          />
                        }
                        @for (s of proj.stack; track s) {
                          <app-backgroundless-button
                            size="sm"
                            [content]="s"
                            [active]="stackFilter().includes(s)"
                            (click)="$event.stopPropagation(); toggle(stackFilter, s)"
                          />
                        }
                        @for (theme of proj.themes; track theme) {
                          <app-backgroundless-button
                            size="sm"
                            [content]="theme"
                            [active]="themeFilter().includes(theme)"
                            (click)="$event.stopPropagation(); toggle(themeFilter, theme)"
                          />
                        }
                      </div>

                      <div class="flex items-center justify-end gap-2">
                        @if (proj.experience) {
                          <a
                            (click)="$event.stopPropagation()"
                            [href]="proj.experience"
                            class="px-4 py-1.5 rounded-full border border-line text-primary text-sm font-medium no-underline transition-colors hover:bg-primary/10"
                            >Experience</a
                          >
                        }
                        @if (proj.demo) {
                          <a
                            (click)="$event.stopPropagation()"
                            [href]="proj.demo"
                            target="_blank"
                            rel="noreferrer"
                            class="px-4 py-1.5 rounded-full bg-primary text-[#04120c] text-sm font-medium no-underline transition-shadow hover:shadow-md"
                            >Demo</a
                          >
                        }
                        @if (proj.repo) {
                          <a
                            (click)="$event.stopPropagation()"
                            [href]="proj.repo"
                            target="_blank"
                            rel="noreferrer"
                            class="px-4 py-1.5 rounded-full border border-line text-primary text-sm font-medium no-underline transition-colors hover:bg-primary/10"
                            >Repo</a
                          >
                        }
                      </div>
                    </div>
                  </article>
                }
              </div>

              <div class="absolute right-8 bottom-8">
                <div class="flex items-center gap-2">
                  @for (_ of pages(); track $index) {
                    <button
                      type="button"
                      (click)="pageIndex.set($index)"
                      [attr.aria-label]="'Go to page ' + ($index + 1)"
                      [class]="
                        'w-2 h-2 rounded-full transition-all ' +
                        ($index === pageIndex() ? 'bg-white' : 'bg-white/20 hover:bg-white/40')
                      "
                    ></button>
                  }
                </div>
              </div>
            </div>
          </app-card-container>

          <!-- Dialog: rendered at the root of the column so it appears above everything -->
          @if (selected(); as project) {
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div class="absolute inset-0 bg-black/60 animate-fade-in" (click)="selected.set(null)"></div>
              <div
                role="dialog"
                aria-modal="true"
                [attr.aria-label]="project.title"
                class="animate-modal-in relative z-10 flex h-[34rem] max-h-[90vh] w-[36rem] max-w-full flex-col rounded-[28px] bg-secondary p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] md:p-8"
              >
                <button
                  type="button"
                  (click)="selected.set(null)"
                  aria-label="Close"
                  class="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-white/8 hover:text-ink"
                >
                  <i class="fas fa-times"></i>
                </button>

                <div class="min-h-0 flex-1 overflow-y-auto pr-1">
                  <h2 class="pr-10 !text-2xl md:!text-[1.75rem] !font-normal !leading-tight text-ink">{{ project.title }}</h2>
                  @if (project.date) {
                    <p class="mt-1 text-sm text-ink-3">{{ formatDate(project.date) }}</p>
                  }
                  <p class="mt-5 text-ink-2">{{ project.description }}</p>

                  <div class="mt-5 flex flex-wrap gap-2">
                    @for (l of project.languages; track l) {
                      <span class="rounded-lg border border-line px-3 py-1 text-sm text-ink-2">{{ l }}</span>
                    }
                    @for (s of project.stack; track s) {
                      <span class="rounded-lg border border-line px-3 py-1 text-sm text-ink-2">{{ s }}</span>
                    }
                    @for (t of project.themes; track t) {
                      <span class="rounded-lg border border-line px-3 py-1 text-sm text-ink-2">{{ t }}</span>
                    }
                  </div>
                </div>

                <div class="mt-6 flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    (click)="selectAdjacent('prev')"
                    aria-label="Previous project"
                    class="flex h-10 w-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-white/8 hover:text-ink"
                  >
                    <i class="fa-solid fa-chevron-left"></i>
                  </button>
                  <button
                    type="button"
                    (click)="selectAdjacent('next')"
                    aria-label="Next project"
                    class="flex h-10 w-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-white/8 hover:text-ink"
                  >
                    <i class="fa-solid fa-chevron-right"></i>
                  </button>

                  <div class="ml-auto flex items-center gap-2">
                    @if (project.experience) {
                      <a
                        [href]="project.experience"
                        (click)="selected.set(null)"
                        class="rounded-full px-5 py-2.5 text-sm font-medium text-primary no-underline transition-colors hover:bg-primary/10"
                        >Experience</a
                      >
                    }
                    @if (project.repo) {
                      <a
                        [href]="project.repo"
                        target="_blank"
                        rel="noreferrer"
                        class="rounded-full px-5 py-2.5 text-sm font-medium text-primary no-underline transition-colors hover:bg-primary/10"
                        >Repo</a
                      >
                    }
                    @if (project.demo) {
                      <a
                        [href]="project.demo"
                        target="_blank"
                        rel="noreferrer"
                        class="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-[#04120c] no-underline transition-shadow hover:bg-primary hover:shadow-md"
                        >Demo</a
                      >
                    }
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    }
  `,
})
export class Projects {
  private readonly width = inject(Viewport).width;

  protected readonly data: ProjectType[] = projectsData;
  protected readonly badgeClass =
    'absolute -top-2 -right-2 z-10 h-6 min-w-6 flex items-center justify-center text-[11px] px-0.5 py-0.5 rounded-full bg-white/90 text-black font-bold';

  protected readonly languages = [...new Set(this.data.flatMap((p) => p.languages))];
  protected readonly stack = [...new Set(this.data.flatMap((p) => p.stack))];
  protected readonly themes = [...new Set(this.data.flatMap((p) => p.themes))];

  protected readonly languageFilter = signal<string[]>([]);
  protected readonly stackFilter = signal<string[]>([]);
  protected readonly themeFilter = signal<string[]>([]);
  protected readonly pageIndex = signal(0);
  protected readonly selected = signal<ProjectType | null>(null);

  // At least 2 on small screens (width is 0 until the browser reports it)
  private readonly itemsPerPage = computed(() => {
    const w = this.width();
    if (w >= 1200) return 6;
    if (w >= 900) return 4;
    if (w >= 640) return 3;
    return 2;
  });

  protected readonly filtered = computed(() =>
    this.data.filter((p) => {
      const langs = this.languageFilter();
      const stack = this.stackFilter();
      const themes = this.themeFilter();
      // A project matches if it has at least one selected language and one selected theme (when set)
      if (langs.length > 0 && !langs.some((l) => p.languages.includes(l))) return false;
      if (stack.length > 0 && !stack.some((x) => p.stack.includes(x))) return false;
      if (themes.length > 0 && !themes.some((t) => p.themes.includes(t))) return false;
      return true;
    }),
  );

  protected readonly pages = computed(() => {
    const list = this.filtered();
    const size = this.itemsPerPage();
    const pages: ProjectType[][] = [];
    for (let i = 0; i < list.length; i += size) pages.push(list.slice(i, i + size));
    return pages;
  });

  protected readonly currentPage = computed(() => {
    const pages = this.pages();
    return pages[this.pageIndex() % Math.max(pages.length, 1)] ?? [];
  });

  protected languageCount(lang: string) {
    return this.data.filter((p) => p.languages.includes(lang)).length;
  }

  protected stackCount(item: string) {
    return this.data.filter((p) => p.stack.includes(item)).length;
  }

  protected themeCount(theme: string) {
    return this.data.filter((p) => p.themes.includes(theme)).length;
  }

  protected toggle(filter: WritableSignal<string[]>, value: string) {
    filter.update((s) => (s.includes(value) ? s.filter((x) => x !== value) : [...s, value]));
    this.pageIndex.set(0);
  }

  protected resetFilters() {
    this.languageFilter.set([]);
    this.stackFilter.set([]);
    this.themeFilter.set([]);
    this.pageIndex.set(0);
  }

  protected prev() {
    const n = Math.max(this.pages().length, 1);
    this.pageIndex.update((s) => (s - 1 + n) % n);
  }

  protected next() {
    const n = Math.max(this.pages().length, 1);
    this.pageIndex.update((s) => (s + 1) % n);
  }

  protected selectAdjacent(dir: 'prev' | 'next') {
    const current = this.selected();
    if (!current) return;
    const list = this.filtered();
    const idx = list.findIndex((p) => p.title === current.title && p.date?.toISOString() === current.date?.toISOString());
    if (idx === -1) return;
    const nextIdx = dir === 'next' ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length;
    this.selected.set(list[nextIdx]);
  }

  protected formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  }
}
