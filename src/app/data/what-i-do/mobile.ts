import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

@Component({
  selector: 'app-mobile-description',
  template: `
    <div class="space-y-6">
      <div class="flex flex-col gap-2">
        <h3 class="text-white">Cross-platform mobile</h3>
        <p>
          I deliver cross-platform mobile solutions while trying to implement good UX
          <i>(as I am not a specialized designer)</i>, using stacks like
          <span class="text-primary font-bold">Ionic</span>, <span class="text-primary font-bold">Flutter</span> and
          similar.
        </p>
      </div>

      <div>
        <p>My best client in this domain (for now) is my mom, who needs to automate some of her cooking work.</p>
        <p>Here is a preview of the app I made for her:</p>
        <!-- TODO: implement later xD -->
      </div>

      <div class="mt-4 relative group">
        <div class="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur opacity-30"></div>
        <div
          class="relative w-full h-[200px] bg-neutral-bg border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 transition-all duration-300"
        >
          <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1">
            <i class="fas fa-hammer text-xl animate-pulse"></i>
          </div>
          <p class="text-white/60 font-bold tracking-wider text-sm">PROJECT PREVIEW</p>
        </div>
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
