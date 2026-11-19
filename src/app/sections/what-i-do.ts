import { NgComponentOutlet } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { BorderedIcon } from '../components/bordered-icon';
import { CardContainer } from '../components/card-container';
import whatIDoData from '../data/what-i-do/what-i-do';

@Component({
  selector: 'app-what-i-do',
  imports: [NgComponentOutlet, CardContainer, BorderedIcon],
  host: { class: 'block' },
  template: `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start p-4">
      <!-- Left side: navigation cards & SVG overlay -->
      <div class="col-span-1 flex flex-col gap-4 relative">
        <div class="flex flex-col gap-4 lg:max-h-[550px] lg:overflow-y-auto lg:px-2 lg:py-2 scrollbar-thin scrollbar-thumb-white/10">
          @for (wid of data; track wid.title; let id = $index) {
            <button
              type="button"
              (click)="index.set(id)"
              [class]="
                'group w-full text-left transition-all duration-300 p-4 lg:p-5 rounded-2xl border cursor-pointer relative overflow-hidden ' +
                (current().title === wid.title ? 'bg-primary/10 border-primary ring-1 ring-primary/50' : 'giga-card')
              "
            >
              <div class="flex items-center gap-4 relative z-10">
                <div
                  [class]="
                    'min-w-12 min-h-12 flex items-center justify-center rounded-xl transition-all duration-300 ' +
                    (current().title === wid.title
                      ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30'
                      : 'bg-white/5 text-white/40 group-hover:text-white/60 group-hover:bg-white/10')
                  "
                >
                  <i [class]="'fas text-xl ' + wid.icon"></i>
                </div>
                <div>
                  <h4
                    [class]="
                      'font-bold transition-colors ' +
                      (current().title === wid.title ? 'text-white' : 'text-white/40 group-hover:text-white/70')
                    "
                  >
                    {{ wid.title }}
                  </h4>
                </div>
              </div>
            </button>
          }
        </div>

        <!-- Coding SVG decoration (large screens only) -->
        <div class="hidden lg:flex mt-8 justify-center items-center opacity-80 group/svg">
          <div class="animate-float pointer-events-none">
            <img
              src="/assets/svgs/coding.svg"
              alt="Coding Illustration"
              width="300"
              height="300"
              class="w-full max-w-[220px] h-auto filter invert brightness-200 transition-all duration-300 group-hover/svg:brightness-100"
              loading="eager"
            />
          </div>
        </div>
      </div>

      <!-- Right side: detailed description -->
      <div class="col-span-1 lg:col-span-2 relative">
        <app-card-container
          [contentKey]="'' + index()"
          (prev)="prev()"
          (next)="next()"
          cardClass="min-h-[500px] max-h-[500px] lg:min-h-[750px] lg:max-h-[750px]"
        >
          <div class="flex items-center gap-4 mb-8 px-2 md:px-8">
            <app-bordered-icon [icon]="current().icon" class="hidden md:block" />
            <h2 class="text-white">{{ current().title }}</h2>
          </div>

          <div class="text-white/80 leading-relaxed px-2 md:px-8">
            <ng-container *ngComponentOutlet="current().description" />
          </div>
        </app-card-container>
      </div>
    </div>
  `,
})
export class WhatIDo {
  protected readonly data = whatIDoData;
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.data[this.index()]);

  protected prev() {
    this.index.update((s) => (s - 1 + this.data.length) % this.data.length);
  }

  protected next() {
    this.index.update((s) => (s + 1) % this.data.length);
  }
}
