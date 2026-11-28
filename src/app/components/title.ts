import { Component } from '@angular/core';

@Component({
  selector: 'app-title',
  host: { class: 'block' },
  template: `
    <div class="mb-8 md:mb-12 border-t border-line pt-6">
      <h2><ng-content /></h2>
    </div>
  `,
})
export class Title {}
