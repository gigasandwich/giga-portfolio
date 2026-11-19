import { Component, input } from '@angular/core';
import { Parallax } from './parallax';
import { Title } from './title';

/**
 * Usage:
 * <app-parallaxed-section sectionId="x" [image]="img">
 *   <span slot-title>My title</span>
 *   ...content...
 * </app-parallaxed-section>
 */
@Component({
  selector: 'app-parallaxed-section',
  imports: [Parallax, Title],
  host: { class: 'block' },
  template: `
    <section [attr.id]="sectionId()" style="scroll-margin-top: 5rem">
      <app-title><ng-content select="[slot-title]" /></app-title>
      <app-parallax [image]="image()"><ng-content /></app-parallax>
    </section>
  `,
})
export class ParallaxedSection {
  readonly sectionId = input.required<string>();
  readonly image = input.required<string>();
}
