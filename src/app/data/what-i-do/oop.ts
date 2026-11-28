import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

const goodPractices: string[] = ['Step by step conception', 'SOLID principle', 'Design patterns', 'Refactoring'];

@Component({
  selector: 'app-oop-description',
  template: `
    <div class="space-y-8">
      <p class="text-lg md:text-xl text-ink">
        I build systems on top of solid foundations by following proven
        <em class="text-primary not-italic font-medium">patterns</em> and
        <em class="text-primary not-italic font-medium">good practices</em>.
      </p>

      <ul class="reset-list grid grid-cols-1 sm:grid-cols-2 gap-x-8">
        @for (gp of goodPractices; track gp; let i = $index) {
          <li class="flex items-baseline gap-4 border-t border-line py-3">
            <span class="label">{{ '0' + (i + 1) }}</span>
            <span class="text-ink">{{ gp }}</span>
          </li>
        }
      </ul>

      <blockquote class="text-xl md:text-2xl font-medium !text-ink !not-italic leading-snug">
        Maintainable, easily upgradable architectures for your system.
      </blockquote>
    </div>
  `,
})
export class OopDescription {
  protected readonly goodPractices = goodPractices;
}

const oop: WhatIDoType = {
  title: 'Object-Oriented Development with Database design',
  icon: 'fa-cubes',
  description: OopDescription,
};

export default oop;
