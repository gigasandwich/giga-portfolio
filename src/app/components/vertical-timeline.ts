import { NgComponentOutlet } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Reveal } from './reveal';
import { ExperienceType } from '../data/experience/experience.types';

@Component({
  selector: 'app-vertical-timeline',
  imports: [NgComponentOutlet, Reveal],
  host: { class: 'block' },
  template: `
    <div class="relative">
      <!-- Vertical line -->
      <div class="absolute left-[15px] top-6 bottom-6 w-px bg-white/10 pointer-events-none"></div>

      <!-- pr-12 for the scrollbar -->
      <div appReveal class="flex flex-col gap-10 lg:max-h-[720px] lg:overflow-y-auto lg:pr-12 thin-scrollbar">
        @for (item of items(); track $index; let i = $index) {
          @if (i === 0) {
            <!-- First item: non-clickable -->
            <div class="relative pl-12 text-left w-full opacity-100">
              <div class="absolute left-0 top-[6px] w-[31px] flex justify-center">
                <div class="w-3.5 h-3.5 rounded-full ring-3 ring-primary/20"></div>
              </div>

              <div class="flex flex-col gap-1 max-w-[250px] lg:max-w-[300px]">
                <h3 class="leading-snug tracking-widest text-primary uppercase">{{ item.title }}</h3>
                <p class="font-bold leading-tight text-white">
                  <ng-container *ngComponentOutlet="item.description" />
                </p>
              </div>
            </div>
          } @else {
            <button
              type="button"
              (click)="selectItem.emit(i)"
              [class]="
                'relative pl-12 text-left group w-full transition-all duration-200 cursor-pointer ' +
                (i === selected() ? 'opacity-100' : 'opacity-40 hover:opacity-100')
              "
            >
              <!-- Dot -->
              <div class="absolute left-0 top-[6px] w-[31px] flex justify-center">
                @if (i === selected()) {
                  <div class="w-3.5 h-3.5 rounded-full bg-primary"></div>
                } @else {
                  <div class="w-3 h-3 rounded-full border-2 border-white/20 group-hover:border-white/40 bg-neutral-bg"></div>
                }
              </div>

              <div class="flex flex-col gap-2 max-w-[260px] lg:max-w-[320px]">
                <time class="font-semibold tracking-wide text-white/70 uppercase">
                  {{ format(item.start) }} — {{ item.end ? format(item.end) : 'PRESENT' }}
                </time>
                <h3
                  [class]="
                    'font-bold leading-snug !text-xl md:!text-2xl ' + (i === selected() ? 'text-white' : 'text-white/80 group-hover:text-white')
                  "
                >
                  {{ item.title }}
                </h3>
                @if (item.meta) {
                  <p class="text-white/50 font-medium">{{ item.meta }}</p>
                }
              </div>
            </button>
          }
        }
      </div>
    </div>
  `,
})
export class VerticalTimeline {
  readonly items = input.required<ExperienceType[]>();
  readonly selected = input.required<number>();
  readonly selectItem = output<number>();

  protected format(date: Date): string {
    return date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
  }
}
