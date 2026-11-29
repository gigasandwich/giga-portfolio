import { NgComponentOutlet } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { BorderedIcon } from '../components/bordered-icon';
import { CardContainer } from '../components/card-container';
import { VerticalTimeline } from '../components/vertical-timeline';
import experienceData, { ExperienceType } from '../data/experience/experience';

type ExperienceFilter = 'experience' | 'community' | 'all';

const FILTERS: { value: ExperienceFilter; label: string }[] = [
  { value: 'experience', label: 'Experience' },
  { value: 'community', label: 'Community volunteering' },
  { value: 'all', label: 'All' },
];

function defaultIndex(items: ExperienceType[]): number {
  const idx = items.findIndex((e, i) => i > 0 && e.default);
  return idx === -1 ? Math.min(1, items.length - 1) : idx;
}

@Component({
  selector: 'app-experience',
  imports: [NgComponentOutlet, VerticalTimeline, CardContainer, BorderedIcon],
  host: { class: 'block' },
  template: `
    <div class="relative z-10 px-4 py-3 lg:py-15 lg:px-0">
      <div class="flex flex-wrap justify-center gap-2 mb-8" role="tablist" aria-label="Filter experience">
        @for (f of filters; track f.value) {
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="filter() === f.value"
            (click)="setFilter(f.value)"
            [class]="
              'px-4 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer ' +
              (filter() === f.value
                ? 'bg-primary border-primary text-white'
                : 'border-white/20 text-white/60 hover:text-white hover:border-white/40')
            "
          >
            {{ f.label }}
          </button>
        }
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div class="col-span-1 flex justify-center">
          <div
            class="w-full max-w-xs sm:max-w-sm lg:max-w-[350px] max-h-[520px] sm:max-h-[620px] lg:max-h-[720px] overflow-y-auto lg:overflow-visible thin-scrollbar mx-auto"
          >
            <app-vertical-timeline [items]="data()" [selected]="index()" (selectItem)="handleSelect($event)" />
          </div>
        </div>

        <!-- Description - desktop only -->
        <div class="hidden lg:block col-span-1 lg:col-span-2 relative h-full">
          <app-card-container
            [contentKey]="'' + index()"
            (prev)="prev()"
            (next)="next()"
            cardClass="min-h-[500px] max-h-[500px] lg:min-h-[700px] lg:max-h-[700px]"
          >
            <div class="flex justify-between items-start mb-6 pb-6 border-b border-line">
              <div class="px-2 md:px-8">
                <h2 class="text-white mb-2 tracking-tight">{{ current().title }}</h2>
                @if (current().meta) {
                  <h3 class="text-primary font-medium">{{ current().meta }}</h3>
                }
              </div>
              @if (current().icon; as icon) {
                <app-bordered-icon [icon]="icon" />
              }
            </div>

            <div class="text-white/80 leading-relaxed space-y-4 lg:max-h-[500px] lg:overflow-y-auto lg:pr-3 px-2 md:px-8 thin-scrollbar">
              <ng-container *ngComponentOutlet="current().description" />
            </div>
          </app-card-container>
        </div>
      </div>
    </div>

    <!-- Mobile bottom sheet: drag the handle down (or tap outside) to close -->
    @if (isModalOpen()) {
      <div class="fixed inset-0 z-[100] lg:hidden">
        <div class="absolute inset-0 bg-black/60 animate-fade-in" (click)="closeSheet()"></div>
        <div
          role="dialog"
          aria-modal="true"
          class="animate-sheet-in absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-[28px] bg-secondary shadow-[0_-8px_32px_rgba(0,0,0,0.5)]"
          [style.transform]="'translateY(' + dragY() + 'px)'"
          [style.transition]="dragging() ? 'none' : 'transform 0.2s ease-out'"
        >
          <div
            class="flex shrink-0 cursor-grab touch-none justify-center py-4"
            (pointerdown)="dragStart($event)"
            (pointermove)="dragMove($event)"
            (pointerup)="dragEnd()"
            (pointercancel)="dragEnd()"
          >
            <div class="h-1 w-10 rounded-full bg-white/30"></div>
          </div>

          <!-- Header stays visible; only the description scrolls -->
          <div class="shrink-0 px-6 pb-4">
            <h2 class="text-white mb-1 leading-tight">{{ current().title }}</h2>
            @if (current().meta) {
              <h3 class="text-primary font-medium">{{ current().meta }}</h3>
            }
          </div>

          <div class="min-h-0 flex-1 overflow-y-auto border-t border-line px-6 py-4 text-white/80 leading-relaxed space-y-4">
            <ng-container *ngComponentOutlet="current().description" />
          </div>

          <!-- Prev/next pinned at the bottom, within thumb reach -->
          <div class="flex shrink-0 items-center justify-between border-t border-line px-6 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <button type="button" (click)="prev()" aria-label="Previous" class="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary text-ink active:scale-95">
              <i class="fa-solid fa-chevron-left"></i>
            </button>
            <button type="button" (click)="next()" aria-label="Next" class="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary text-ink active:scale-95">
              <i class="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class Experience {
  protected readonly filters = FILTERS;
  protected readonly filter = signal<ExperienceFilter>('experience');
  // Index 0 ("Available now") is always kept, the rest follows the filter
  protected readonly data = computed(() => {
    const [availableNow, ...rest] = experienceData;
    const f = this.filter();
    return [availableNow, ...rest.filter((e) => f === 'all' || e.category === f)];
  });
  protected readonly index = signal(defaultIndex(this.data()));
  protected readonly isModalOpen = signal(false);
  protected readonly current = computed(() => this.data()[this.index()] ?? this.data()[0]);

  // Bottom sheet drag-to-dismiss
  protected readonly dragY = signal(0);
  protected readonly dragging = signal(false);
  private startY = 0;

  protected dragStart(e: PointerEvent) {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this.startY = e.clientY;
    this.dragging.set(true);
  }

  protected dragMove(e: PointerEvent) {
    if (this.dragging()) this.dragY.set(Math.max(0, e.clientY - this.startY));
  }

  protected dragEnd() {
    if (!this.dragging()) return;
    this.dragging.set(false);
    if (this.dragY() > 100) this.closeSheet();
    else this.dragY.set(0);
  }

  protected closeSheet() {
    this.isModalOpen.set(false);
    this.dragY.set(0);
  }

  protected setFilter(f: ExperienceFilter) {
    this.filter.set(f);
    this.index.set(defaultIndex(this.data()));
  }

  // Index 0 ("Available now") is not selectable: skip it
  protected prev() {
    const len = this.data().length;
    if (len < 2) return;
    this.index.update((s) => {
      const newIndex = (s - 1 + len) % len;
      return newIndex === 0 ? len - 1 : newIndex;
    });
  }

  protected next() {
    const len = this.data().length;
    if (len < 2) return;
    this.index.update((s) => {
      const newIndex = (s + 1) % len;
      return newIndex === 0 ? 1 : newIndex;
    });
  }

  protected handleSelect(i: number) {
    this.index.set(i);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      this.isModalOpen.set(true);
    }
  }
}
