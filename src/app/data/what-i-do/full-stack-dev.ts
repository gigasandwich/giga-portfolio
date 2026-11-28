import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

@Component({
  selector: 'app-full-stack-dev-description',
  template: `
    <div class="space-y-8">
      <div class="border-t border-line pt-4">
        <h4 class="mb-2 text-ink">Backend</h4>
        <p>Backend applies what I claimed in the other domains. I do not have a lot to add here.</p>
      </div>

      <div class="border-t border-line pt-4">
        <h4 class="mb-2 text-ink">Frontend</h4>
        <p>
          Frontend is not my strongest point, but you can judge me on the portfolio you are viewing right now. It is
          inspired by talented designers and developers in my network: they make their work look good, and I try to do
          the same.
        </p>
      </div>
    </div>
  `,
})
export class FullStackDevDescription {}

const fullStackDev: WhatIDoType = {
  title: 'Full-Stack Development Across the above domains',
  icon: 'fa-layer-group',
  description: FullStackDevDescription,
};

export default fullStackDev;
