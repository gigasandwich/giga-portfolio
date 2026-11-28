import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-close-button',
  template: `
    <button
      type="button"
      (click)="closed.emit()"
      [attr.aria-label]="ariaLabel()"
      [class]="
        'absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-ink-2 hover:bg-white/8 hover:text-ink transition-colors z-[80] ' +
        className()
      "
    >
      <i class="fas fa-times text-xl"></i>
    </button>
  `,
})
export class CloseButton {
  readonly className = input('');
  readonly ariaLabel = input('Close');
  readonly closed = output<void>();
}
