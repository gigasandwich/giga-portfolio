import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

@Component({
  selector: 'app-optim-refact-description',
  template: `
    <div class="space-y-8">
      <p class="text-lg md:text-xl text-ink">
        The same patterns as in <em class="text-primary not-italic font-medium">object-oriented development</em>,
        applied at the first try, while always leaving room for measurable improvements.
      </p>

      <figure class="border-l border-primary pl-5">
        <blockquote class="text-xl md:text-2xl font-medium !text-ink !not-italic !border-0 !p-0 leading-snug">
          “A module should be open for extension but closed for modification.”
        </blockquote>
        <figcaption class="label mt-3">Bertrand Meyer</figcaption>
      </figure>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8">
        <div class="border-t border-line pt-4 pb-6">
          <h4 class="mb-2 text-ink">Refactoring</h4>
          <p class="text-sm">Improving existing codebases with a cleaner structure, legacy or not.</p>
        </div>
        <div class="border-t border-line pt-4 pb-6">
          <h4 class="mb-2 text-ink">Optimization</h4>
          <p class="text-sm">Again using SOLID, with scalability as the goal.</p>
        </div>
      </div>
    </div>
  `,
})
export class OptimRefactDescription {}

const optimRefact: WhatIDoType = {
  title: 'Application Optimization & Refactor',
  icon: 'fa-screwdriver-wrench',
  description: OptimRefactDescription,
};

export default optimRefact;
