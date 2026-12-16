import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { animate } from 'motion';

const KEYFRAMES = {
  opacity: [0, 1],
  y: [24, 0],
  scale: [0.97, 1],
  filter: ['blur(8px)', 'blur(0px)'],
};
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const BATCH_STAGGER = 0.06;

@Directive({ selector: '[appReveal]', host: { class: 'reveal-host' } })
export class Reveal {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const show = (el: HTMLElement) => el.setAttribute('data-revealed', '');

      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        Array.from(this.host.children).forEach((el) => show(el as HTMLElement));
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          const entering = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
          entering.forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            io.unobserve(el);
            el.style.opacity = '0';
            show(el);
            animate(el, KEYFRAMES, { duration: 0.6, delay: i * BATCH_STAGGER, ease: EASE_OUT_EXPO }).then(() => {
              el.style.removeProperty('transform');
              el.style.removeProperty('filter');
              el.style.removeProperty('opacity');
            });
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );

      const watch = (el: Element) => io.observe(el);
      Array.from(this.host.children).forEach(watch);

      const mo = new MutationObserver((records) => records.forEach((r) => r.addedNodes.forEach((n) => n instanceof HTMLElement && watch(n))));
      mo.observe(this.host, { childList: true });

      this.destroyRef.onDestroy(() => {
        io.disconnect();
        mo.disconnect();
      });
    });
  }
}
