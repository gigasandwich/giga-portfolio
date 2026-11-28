import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

@Component({
  selector: 'app-mobile-description',
  template: `
    <div class="space-y-6">
      <p class="text-lg md:text-xl text-ink">
        Cross-platform mobile apps with good UX in mind
        <span class="text-ink-3">(I am not a specialized designer)</span>, using
        <em class="text-primary not-italic font-medium">Ionic</em>,
        <em class="text-primary not-italic font-medium">Flutter</em> and similar.
      </p>

      <p>My best client in this domain (for now) is my mom, who needs to automate some of her cooking work.</p>

      <!-- TODO: preview of the app made for her -->
      <div class="flex h-48 flex-col items-center justify-center gap-2 border border-dashed border-line">
        <span class="label">Preview</span>
        <span class="text-xl text-ink-3">coming soon</span>
      </div>
    </div>
  `,
})
export class MobileDescription {}

const mobile: WhatIDoType = {
  title: 'Hybrid Mobile Application Development',
  icon: 'fa-mobile-screen',
  description: MobileDescription,
};

export default mobile;
