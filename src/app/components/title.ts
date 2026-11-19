import { Component } from '@angular/core';

@Component({
  selector: 'app-title',
  host: { class: 'block' },
  template: `
    <div class="mb-6">
      <h2 class="font-bold text-white"><ng-content /></h2>
      <div class="w-16 h-1 rounded-full bg-primary mt-2"></div>
    </div>
  `,
})
export class Title {}
