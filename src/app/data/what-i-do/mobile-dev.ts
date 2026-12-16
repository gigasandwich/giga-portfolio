import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

const stack = [
  {
    name: 'Kotlin',
    text: 'Native Android with coroutines, Flow and a layered architecture.',
  },
  {
    name: 'Flutter',
    text: 'One Dart codebase for Android and iOS.',
  },
];

@Component({
  selector: 'app-mobile-dev-description',
  template: `
    <ul class="reset-list grid grid-cols-1 gap-x-8">
      @for (s of stack; track s.name; let i = $index) {
        <li class="flex items-baseline gap-4 border-t border-line py-4">
          <span class="label">{{ '0' + (i + 1) }}</span>
          <div>
            <h4 class="text-ink">{{ s.name }}</h4>
            <p class="mt-1 text-sm">{{ s.text }}</p>
          </div>
        </li>
      }
    </ul>
  `,
})
export class MobileDevDescription {
  protected readonly stack = stack;
}

const mobileDev: WhatIDoType = {
  title: 'Mobile Development',
  icon: 'fa-mobile-screen',
  description: MobileDevDescription,
};

export default mobileDev;
