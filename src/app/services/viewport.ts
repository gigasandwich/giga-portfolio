import { afterNextRender, computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { SIDEBAR_BREAKPOINT } from '../config/ui';

/**
 * Replaces the `useIsWide` hook.
 * Width starts at 0 (server + first render) so SSR and hydration markup match,
 * then tracks the real window width once in the browser.
 */
@Injectable({ providedIn: 'root' })
export class Viewport {
  readonly width = signal(0);
  readonly isWide = computed(() => this.width() >= SIDEBAR_BREAKPOINT);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const update = () => this.width.set(window.innerWidth);
      update();
      window.addEventListener('resize', update);
      destroyRef.onDestroy(() => window.removeEventListener('resize', update));
    });
  }
}
