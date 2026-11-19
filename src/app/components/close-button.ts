import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-close-button',
  template: `
    <button
      type="button"
      (click)="closed.emit()"
      [attr.aria-label]="ariaLabel()"
      [class]="
        'absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white transition-colors ring-1 ring-white/10 hover:ring-white/20 z-[80] ' +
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
