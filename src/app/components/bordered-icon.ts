import { Component, input } from '@angular/core';

@Component({
  selector: 'app-bordered-icon',
  template: `
    <div class="p-4 bg-tertiary rounded-2xl text-white">
      <i [class]="'fas text-3xl ' + icon()"></i>
    </div>
  `,
})
export class BorderedIcon {
  readonly icon = input.required<string>();
}
