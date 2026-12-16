import { NgComponentOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Reveal } from '../components/reveal';
import whatIDoData from '../data/what-i-do/what-i-do';

/** Editorial index: numbered rows, one open at a time. */
@Component({
  selector: 'app-what-i-do',
  imports: [NgComponentOutlet, Reveal],
  host: { class: 'block' },
  template: `
    <ol appReveal class="reset-list mx-auto w-full px-6 py-4 md:px-12 md:py-8 lg:px-16 lg:py-10">
      @for (item of data; track item.title; let i = $index) {
        <li class="border-b border-line first:border-t">
          <h3 class="!text-[length:inherit] !leading-[inherit]">
            <button
              type="button"
              class="group flex w-full items-baseline gap-5 md:gap-10 py-6 md:py-8 text-left cursor-pointer"
              [attr.aria-expanded]="open() === i"
              [attr.aria-controls]="'wid-panel-' + i"
              (click)="toggle(i)"
            >
              <span class="label w-6 shrink-0">{{ pad(i) }}</span>
              <span
                class="flex-1 text-2xl md:text-4xl font-medium leading-[1.1] tracking-tight transition-colors duration-300"
                [class]="open() === i ? 'text-primary' : 'text-ink group-hover:text-primary'"
              >
                {{ item.title }}
              </span>
              <span
                class="font-mono text-2xl leading-none text-ink-3 transition-transform duration-500 ease-out group-hover:text-primary"
                [class.rotate-45]="open() === i"
                aria-hidden="true"
                >+</span
              >
            </button>
          </h3>

          <div
            [id]="'wid-panel-' + i"
            class="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
            [style.grid-template-rows]="open() === i ? '1fr' : '0fr'"
            [attr.inert]="open() === i ? null : ''"
          >
            <div class="overflow-hidden">
              <div class="max-w-3xl pb-10 md:pb-14 md:pl-[4.25rem]">
                <ng-container *ngComponentOutlet="item.description" />
              </div>
            </div>
          </div>
        </li>
      }
    </ol>
  `,
})
export class WhatIDo {
  protected readonly data = whatIDoData;
  protected readonly open = signal<number | null>(null);

  protected toggle(i: number) {
    this.open.update((o) => (o === i ? null : i));
  }

  protected pad(i: number) {
    return String(i + 1).padStart(2, '0');
  }
}
