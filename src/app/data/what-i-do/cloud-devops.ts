import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

const stack = [
  {
    name: 'Google Cloud',
    text: 'Deploying and running services on GCP, from Cloud Run to Vertex AI.',
  },
  {
    name: 'Docker',
    text: 'Containerized apps that run the same everywhere.',
  },
  {
    name: 'CI/CD',
    text: 'Automated build, test and deploy pipelines on every push.',
  },
];

@Component({
  selector: 'app-cloud-devops-description',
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
export class CloudDevopsDescription {
  protected readonly stack = stack;
}

const cloudDevops: WhatIDoType = {
  title: 'Cloud & DevOps',
  icon: 'fa-cloud',
  description: CloudDevopsDescription,
};

export default cloudDevops;
