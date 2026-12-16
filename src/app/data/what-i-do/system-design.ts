import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

const pillars = [
  {
    name: 'Data modeling',
    text: 'Schemas built around access patterns, with indexes that match real queries.',
  },
  {
    name: 'Scalability & performance',
    text: 'Caching, queues and async processing, after finding the real bottleneck.',
  },
  {
    name: 'Reliability',
    text: 'Idempotency, retries and observability, so failures are survivable and visible.',
  },
  {
    name: 'Trade-offs & decisions',
    text: 'Consistency, cost and complexity weighed explicitly and written down.',
  },
];

@Component({
  selector: 'app-system-design-description',
  template: `
    <ul class="reset-list grid grid-cols-1 gap-x-8">
      @for (p of pillars; track p.name; let i = $index) {
        <li class="flex items-baseline gap-4 border-t border-line py-4">
          <span class="label">{{ '0' + (i + 1) }}</span>
          <div>
            <h4 class="text-ink">{{ p.name }}</h4>
            <p class="mt-1 text-sm">{{ p.text }}</p>
          </div>
        </li>
      }
    </ul>
  `,
})
export class SystemDesignDescription {
  protected readonly pillars = pillars;
}

const systemDesign: WhatIDoType = {
  title: 'System Design & Database Architecture',
  icon: 'fa-diagram-project',
  description: SystemDesignDescription,
};

export default systemDesign;
