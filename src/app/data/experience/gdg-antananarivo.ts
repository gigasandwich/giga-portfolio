import { Component } from '@angular/core';
import { ExperienceType } from './experience.types';

@Component({
  selector: 'app-gdg-antananarivo-description',
  template: `
    <div class="space-y-4">
      <div>
        <h3 class="text-white/90 mb-1">Responsibility</h3>
        <p class="text-white/80">
          Active member of <a href="https://gdg.community.dev/gdg-antananarivo" target="_blank" rel="noopener" class="underline">GDG Antananarivo</a>,
          the local Google Developer Group community.
        </p>
      </div>

      <div class="mt-6">
        <h3 class="text-white/90 mb-1">Highlights</h3>
        <ul>
          <li>
            Organizer of
            <a href="https://sessionize.com/devfest-antananarivo-2026" target="_blank" rel="noopener" class="underline">DevFest Antananarivo 2026</a>:
            helped with social media posts and video editing
          </li>
        </ul>
      </div>
    </div>
  `,
})
export class GdgAntananarivoDescription {}

const GDGAntananarivo: ExperienceType = {
  title: 'GDG Antananarivo member',
  category: 'community',
  meta: 'GDG Antananarivo',
  start: new Date(2026, 5, 1),
  end: null,
  icon: 'fa-users',
  description: GdgAntananarivoDescription,
};

export default GDGAntananarivo;
