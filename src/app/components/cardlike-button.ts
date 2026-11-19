import { Component, computed, input } from '@angular/core';

/** Click handling: bind `(click)` on the host element, it bubbles from the inner button. */
@Component({
  selector: 'app-cardlike-button',
  template: `
    <button type="button" [class]="classes()">{{ content() }}</button>
  `,
})
export class CardlikeButton {
  readonly content = input('');
  readonly color = input<string | undefined>(undefined);

  protected readonly classes = computed(
    () =>
      `${this.color() ?? 'bg-secondary text-white'} hover:bg-white/5 transition px-4 py-2 rounded-xl cursor-pointer`,
  );
}
