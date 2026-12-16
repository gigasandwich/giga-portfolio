import { Component, inject, input, model } from '@angular/core';
import sidebarData from '../data/sidebar';
import { Viewport } from '../services/viewport';
import { createSwipe } from './swipe';

@Component({
  selector: 'app-info-with-icon',
  template: `
    <div class="flex items-center text-sm group">
      <div class="w-4 flex-none text-center mr-2">
        <i [class]="'fa-solid text-white/90 group-hover:text-primary transition-colors ' + icon()" aria-hidden="true"></i>
      </div>
      <div class="flex-1 text-white leading-snug font-inter"><ng-content /></div>
    </div>
  `,
})
export class InfoWithIcon {
  readonly icon = input.required<string>();
}

@Component({
  selector: 'app-sidebar',
  imports: [InfoWithIcon],
  template: `
    <aside
      [class]="asideClasses()"
      [attr.inert]="isOpen() ? null : ''"
      style="background: var(--background)"
      (pointerdown)="swipe.down($event)"
      (pointerup)="swipe.up($event)"
      (pointercancel)="swipe.cancel()"
    >
      <!-- Mobile close button -->
      <button
        type="button"
        (click)="isOpen.set(false)"
        [class]="
          isWide()
            ? 'hidden'
            : 'absolute top-2 left-4 z-[60] h-10 w-10 bg-neutral-bg/70 text-white/80 flex items-center justify-center'
        "
        aria-label="Close menu"
      >
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>

      <div class="flex flex-col items-start gap-3 mt-12 lg:mt-0">
        <!-- Avatar wrapper -->
        <div class="w-24 h-24 relative self-center">
          <!-- Image mask -->
          <div class="w-full h-full rounded-full overflow-hidden border-2 border-primary/20 shadow-inner">
            <img [src]="d.avatar" [alt]="d.firstName + ' ' + d.lastName" width="96" height="96" />
          </div>

          <!-- Status badge -->
          <div
            class="absolute -top-3 -right-12 bg-primary text-neutral-bg font-bold text-[10px] uppercase tracking-wider px-2 py-1 rounded-xl shadow-lg z-50"
          >
            {{ d.status }}
          </div>
        </div>

        <div class="w-full text-center">
          <div class="text-white mb-1">
            <!-- Must be h1 for SEO -->
            <h1 class="font-semibold text-2xl break-words tracking-tight leading-tight">
              <span class="block">{{ d.firstName }}</span>
              <span class="block">{{ d.lastName }}</span>
            </h1>
          </div>

          <h4 class="mt-1 bg-none px-3 py-1.5 rounded-md inline-block border border-primary text-white">{{ d.role }}</h4>

          <div class="mt-8 text-left w-full flex flex-col gap-4">
            <app-info-with-icon icon="fa-location-dot">{{ d.location }}</app-info-with-icon>
            <app-info-with-icon icon="fa-envelope">
              <a [href]="d.contacts.email" class="text-white hover:underline">{{ email }}</a>
            </app-info-with-icon>

            @for (p of d.contacts.phones; track p) {
              <app-info-with-icon icon="fa-phone">{{ p }}</app-info-with-icon>
            }
          </div>
        </div>

        <div class="mt-4">
          <h6 class="font-normal text-left leading-relaxed border-l-2 border-primary pl-4 py-1">{{ d.about }}</h6>
        </div>
      </div>

      <div class="mt-8 mb-8">
        <a
          [href]="d.cvLink"
          target="_blank"
          rel="noopener noreferrer"
          class="reset-link hover:no-underline block w-full text-center bg-primary text-neutral-bg font-bold py-2 px-4 rounded-lg shadow-md hover:bg-primary/90 transition-all"
        >
          My CV
        </a>

        <div class="flex items-center justify-center gap-6 mt-8">
          @for (s of d.contacts.socials; track s.url) {
            <a
              [href]="s.url"
              [attr.target]="s.url.startsWith('mailto:') ? null : '_blank'"
              [attr.rel]="s.url.startsWith('mailto:') ? null : 'noopener noreferrer'"
              [attr.aria-label]="s.name"
              class="text-white/60 hover:text-primary transition-all duration-300 transform hover:scale-110"
            >
              <i [class]="s.icon + ' fa-xl'"></i>
            </a>
          }
        </div>
      </div>
    </aside>

    <!-- Backdrop for mobile to close the menu when clicking outside -->
    @if (isOpen() && !isWide()) {
      <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[50] animate-fade-in" (click)="isOpen.set(false)"></div>
    }
  `,
})
export class Sidebar {
  readonly isOpen = model.required<boolean>();

  protected readonly d = sidebarData;
  protected readonly email = sidebarData.contacts.email.replace('mailto:', '');
  protected readonly isWide = inject(Viewport).isWide;

  // Swipe left to close
  protected readonly swipe = createSwipe(
    100,
    () => this.isOpen.set(false),
    () => {},
  );

  protected asideClasses() {
    const base = 'p-6 flex flex-col justify-between max-h-screen overflow-y-auto transition-transform duration-300 ease-out ';
    if (this.isWide()) return base + 'static z-[55] w-72 h-screen border-r border-white/5 shadow-2xl';
    return (
      base +
      'fixed inset-y-0 left-0 z-[55] w-[85%] sm:w-72 touch-pan-y ' +
      (this.isOpen() ? 'translate-x-0' : '-translate-x-full')
    );
  }
}
