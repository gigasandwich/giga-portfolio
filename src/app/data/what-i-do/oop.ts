import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

const goodPractices: string[] = ['Step by step conception', 'SOLID principle', 'Design patterns', 'Refactoring'];

@Component({
  selector: 'app-oop-description',
  template: `
    <div class="space-y-8">
      <div class="flex flex-col gap-2">
        <h3 class="text-white">Overview</h3>
        <p>
          I build systems on top of solid foundations by following proven
          <span class="text-primary font-bold italic">patterns</span> and
          <span class="text-primary font-bold italic">good practices</span>.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        @for (gp of goodPractices; track gp) {
          <div
            class="group relative flex items-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300"
          >
            <div class="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity"></div>
            <div class="flex items-center gap-3 relative z-10 w-full">
              <div class="w-1.5 h-1.5 bg-primary rounded-full group-hover:scale-150 transition-transform"></div>
              <span class="font-medium text-white/80 group-hover:text-white transition-colors">{{ gp }}</span>
            </div>
          </div>
        }
      </div>

      <div class="mt-6 p-4 border-l-2 border-primary bg-primary/5 italic text-white">
        Focusing on maintainable and easily upgradable architectures for your system
      </div>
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
