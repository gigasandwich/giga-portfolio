import { Component } from '@angular/core';
import { ExperienceType } from './experience.types';

@Component({
  selector: 'app-indabax-description',
  template: `
    <div class="space-y-4">
      <div>
        <h3 class="text-white/90 mb-1">Responsibility</h3>
        <p class="text-white/80">
          Staff member and part of the team that developed the
          <a href="https://www.indabaxmada.com/" target="_blank" rel="noopener" class="underline">IndabaX Madagascar website</a>.
        </p>
      </div>
    </div>
  `,
})
export class IndabaxDescription {}

const Indabax: ExperienceType = {
  title: 'IndabaX 2026 staff',
  category: 'community',
  meta: 'IndabaX Madagascar',
  start: new Date(2026, 8, 1),
  end: new Date(2026, 9, 31),
  icon: 'fa-users',
  description: IndabaxDescription,
};

export default Indabax;
