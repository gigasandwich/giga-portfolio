import { Component, computed, input } from '@angular/core';

const COLORS = [
  'border-red-500 text-red-500',
  'border-rose-500 text-rose-500',
  'border-pink-500 text-pink-500',
  'border-fuchsia-500 text-fuchsia-500',
  'border-purple-500 text-purple-500',
  'border-violet-500 text-violet-500',
  'border-indigo-500 text-indigo-500',
  'border-sky-500 text-sky-500',
  'border-cyan-500 text-cyan-500',
  'border-teal-500 text-teal-500',
  'border-emerald-500 text-emerald-500',
  'border-lime-500 text-lime-500',
  'border-yellow-500 text-yellow-500',
  'border-amber-500 text-amber-500',
  'border-orange-500 text-orange-500',
  'border-amber-400 text-amber-400',
];

/** Click handling: bind `(click)` on the host element, it bubbles from the inner button. */
@Component({
  selector: 'app-backgroundless-button',
  template: `
    <button type="button" [class]="classes()">{{ content() }}</button>
  `,
})
export class BackgroundlessButton {
  readonly content = input('');
  readonly color = input<string | undefined>(undefined);
  readonly active = input(false);
  readonly size = input<'sm' | 'md'>('md');
  readonly className = input('');

  protected readonly classes = computed(() => {
    // Deterministic color based on the label (same color across instances).
    // Unlike the React version, no hydration workaround is needed: the value is pure.
    const hash = this.content()
      .split('')
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const color = this.color() ?? COLORS[hash % COLORS.length];
    const size = this.size() === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm';

    return [
      'bg-transparent border',
      color,
      'hover:bg-white/5 transition',
      size,
      'rounded-full font-medium cursor-pointer',
      this.active() ? 'bg-white/10' : '',
      this.className(),
    ].join(' ');
  });
}
