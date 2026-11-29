import { NgComponentOutlet } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { BorderedIcon } from '../components/bordered-icon';
import { CardContainer } from '../components/card-container';
import { CloseButton } from '../components/close-button';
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
  imports: [NgComponentOutlet, VerticalTimeline, CardContainer, CloseButton, BorderedIcon],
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

    <!-- Mobile modal -->
    @if (isModalOpen()) {
      <div
        class="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/90 backdrop-blur-md lg:hidden"
        (click)="isModalOpen.set(false)"
      >
        <div class="relative w-full max-h-[60vh] h-[60vh] mx-auto overflow-visible" (click)="$event.stopPropagation()">
          <app-card-container
            [contentKey]="'' + index()"
            (prev)="prev()"
            (next)="next()"
            [allowOverflow]="true"
            cardClass="h-full min-h-[60vh] max-h-[60vh] !bg-[#161616]"
          >
            <div class="mt-4 h-full overflow-y-auto pr-6">
              <div class="mb-6 pr-8">
                <h2 class="font-bold text-white mb-1 leading-tight">{{ current().title }}</h2>
                @if (current().meta) {
                  <h3 class="text-primary font-medium uppercase">{{ current().meta }}</h3>
                }
              </div>

              <div class="text-white/80 text-base leading-relaxed space-y-4 normal-case pr-2">
                <ng-container *ngComponentOutlet="current().description" />
              </div>
            </div>
          </app-card-container>
          <app-close-button (closed)="isModalOpen.set(false)" />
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
