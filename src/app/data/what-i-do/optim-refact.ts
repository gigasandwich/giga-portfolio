import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

@Component({
  selector: 'app-optim-refact-description',
  template: `
    <div class="space-y-8">
      <div class="flex flex-col gap-2">
        <h3 class="text-white">Optimization &amp; Refactor</h3>
        <p>
          Again, applying the same patterns from the
          <span class="text-primary font-bold underline italic">Object-Oriented Development with Database design</span>
          section.
        </p>
        <p>Implementing patterns at the first try, but always leaving room for measurable improvements.</p>
      </div>

      <div class="flex items-center gap-4 py-3 border-t border-b border-white/5 text-sm text-white italic">
        <i class="fas fa-quote-left text-primary"></i>
        <span>"A module should be open for extension but closed for modification"</span> -
        <span class="font-bold">Bertrand Meyer</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          class="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-primary/40 transition-all"
        >
          <div class="flex gap-2">
            <i class="text-white fas fa-code-branch text-2xl"></i>
            <h4 class="font-bold text-white mb-2 uppercase tracking-wide">Refactoring</h4>
          </div>
          <p class="text-white text-sm leading-relaxed">
            Ameliorating existing codebases using cleaner code structure (legacy or not).
          </p>
        </div>
        <div
          class="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-primary/40 transition-all"
        >
          <div class="flex gap-2">
            <i class="text-white fas fa-code-branch text-2xl"></i>
            <h4 class="font-bold text-white mb-2 uppercase tracking-wide">Optimization</h4>
          </div>
          <p class="text-white text-sm leading-relaxed">Again using SOLID, while the goal is to improve scalability.</p>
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
