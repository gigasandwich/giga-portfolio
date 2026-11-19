import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-parallax',
  host: { class: 'block' },
  template: `
    <div
      [class]="classes()"
      [style.background-image]="'url(' + image() + ')'"
      style="background-attachment: fixed; background-size: cover; background-position: center"
    >
      <ng-content />
    </div>
  `,
})
export class Parallax {
  readonly image = input.required<string>();

  protected readonly classes = computed(
    () => 'relative overflow-visible ' + (this.image().trim() !== '' ? 'rounded-3xl border border-white/5' : ''),
  );
}
