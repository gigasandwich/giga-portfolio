import { NgTemplateOutlet } from '@angular/common';
import { afterRenderEffect, Component, computed, ElementRef, input, output, signal, viewChild } from '@angular/core';
import { CloseButton } from './close-button';
import { createSwipe } from './swipe';

const NAV_BUTTON =
  'flex h-12 w-12 items-center justify-center rounded-full bg-tertiary border border-line text-ink-2 shadow-[0_1px_3px_rgb(0_0_0/0.4),0_4px_8px_3px_rgb(0_0_0/0.2)] hover:text-primary hover:border-primary/50 hover:shadow-[0_2px_6px_rgb(0_0_0/0.4),0_8px_12px_6px_rgb(0_0_0/0.2)] hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 transition-all duration-200 group/btn cursor-pointer';

@Component({
  selector: 'app-card-container',
  imports: [NgTemplateOutlet, CloseButton],
  host: { class: 'block' },
  template: `
    <!-- Projected content lives in a template so it can be shown either in the card or in the modal -->
    <ng-template #body><ng-content /></ng-template>

    <div class="relative group/wrapper">
      <div #card [class]="cardClasses()">
        <!-- Re-created whenever contentKey changes: plays the enter animation -->
        @for (key of keys(); track key) {
          <div
            class="flex-1 flex flex-col h-full min-h-0 relative animate-card-in touch-pan-y"
            (pointerdown)="swipe.down($event)"
            (pointerup)="swipe.up($event)"
            (pointercancel)="swipe.cancel()"
          >
            <div #content [class]="'w-full h-full ' + (allowOverflow() ? 'overflow-auto' : 'overflow-hidden')">
              @if (!isModalOpen()) {
                <ng-container [ngTemplateOutlet]="body" />
              }
            </div>

            @if (isOverflowing() && !isModalOpen() && !allowOverflow()) {
              <!-- small placeholder to keep layout; actual full-width overlay is rendered outside -->
              <div class="h-[28px]" aria-hidden="true"></div>
            }
          </div>
        }
      </div>

      <!-- Full-width Read more overlay (spans card edges) -->
      @if (isOverflowing() && !isModalOpen() && !allowOverflow()) {
        <div
          (click)="isModalOpen.set(true)"
          class="absolute left-0 right-0 bottom-0 h-[120px] flex items-end cursor-pointer z-20 pointer-events-auto"
        >
          <div
            class="absolute left-0 right-0 bottom-0 h-[120px] rounded-b-[28px] bg-gradient-to-t from-secondary via-secondary/80 to-transparent"
          ></div>
          <div class="relative right-2 bottom-2 z-30 w-full flex items-end justify-end pb-4 pr-6">
            <span class="text-white text-sm font-medium drop-shadow-lg">Read more</span>
          </div>
        </div>
      }

      <!-- Navigation buttons: positioned outside/overlapping -->
      <div class="absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-6 z-50">
        <button type="button" (click)="prev.emit()" aria-label="Previous" [class]="navButton">
          <i class="fa-solid fa-chevron-left text-lg group-hover/btn:-translate-x-0.5 transition-transform"></i>
        </button>
      </div>
      <div class="absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-6 z-50">
        <button type="button" (click)="next.emit()" aria-label="Next" [class]="navButton">
          <i class="fa-solid fa-chevron-right text-lg group-hover/btn:translate-x-0.5 transition-transform"></i>
        </button>
      </div>

      <!-- Modal for full-screen view -->
      @if (isModalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
          <div class="absolute inset-0 bg-black/60" (click)="isModalOpen.set(false)"></div>
          <div class="relative z-50 flex items-center justify-center p-4 animate-modal-in">
            <div class="w-full max-w-[900px] mx-auto relative">
              <div class="w-full max-h-[85vh] h-auto overflow-auto rounded-[28px] bg-secondary p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] lg:p-10">
                <ng-container [ngTemplateOutlet]="body" />
              </div>

              <app-close-button (closed)="isModalOpen.set(false)" />
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class CardContainer {
  /** Unique key: changing it re-plays the enter animation. */
  readonly contentKey = input.required<string>();
  readonly allowOverflow = input(false);
  readonly cardClass = input('');

  readonly prev = output<void>();
  readonly next = output<void>();

  protected readonly navButton = NAV_BUTTON;
  protected readonly keys = computed(() => [this.contentKey()]);
  protected readonly isOverflowing = signal(false);
  protected readonly isModalOpen = signal(false);

  protected readonly swipe = createSwipe(
    50,
    () => this.next.emit(),
    () => this.prev.emit(),
  );

  private readonly card = viewChild<ElementRef<HTMLElement>>('card');
  private readonly content = viewChild<ElementRef<HTMLElement>>('content');

  protected readonly cardClasses = computed(
    () =>
      'relative group/container p-6 lg:p-8 pb-0 giga-card w-full flex flex-col overflow-hidden ' +
      this.cardClass(),
  );

  constructor() {
    // Watch both container and content and re-check overflow (browser only)
    afterRenderEffect((onCleanup) => {
      const container = this.card()?.nativeElement;
      const content = this.content()?.nativeElement;
      this.isModalOpen(); // re-run when the content moves back into the card
      if (!container || !content) return;

      // content clientHeight is the visible space; scrollHeight is the full content
      const check = () => this.isOverflowing.set(content.scrollHeight > content.clientHeight + 4);

      check();
      const settleTimer = window.setTimeout(check, 350); // after the enter animation settles
      const ro = new ResizeObserver(check);
      ro.observe(container);
      ro.observe(content);
      window.addEventListener('resize', check);

      onCleanup(() => {
        ro.disconnect();
        window.removeEventListener('resize', check);
        window.clearTimeout(settleTimer);
      });
    });
  }
}
