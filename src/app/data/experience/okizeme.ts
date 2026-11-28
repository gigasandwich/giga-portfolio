import { Component } from '@angular/core';
import { Person, PersonCard } from '../../components/person-card';
import { ExperienceType } from './experience.types';

const founders: Person[] = [
  { name: 'Eskimo', role: 'Co-Founder', twitter: 'EskimoSSB', image: 'https://okizeme.gg/_next/image?url=%2Fassets%2Fimages%2FprofilePicture%2Freina%2Freina-profile12.png&w=128&q=75' },
  { name: 'Sehkiro', role: 'Co-Founder', twitter: 'Sehkiro7', image: 'https://okizeme.gg/_next/image?url=%2Fassets%2Fimages%2FprofilePicture%2Fhwoarang%2Fhwoarang-profile8.png&w=128&q=75' },
  { name: 'Mocha Unicorn', role: 'UX/UI Researcher', twitter: '@Mocha__Unicorn', image: 'https://okizeme.gg/_next/image?url=%2Fassets%2Fimages%2FprofilePicture%2Fkazuya%2Fkazuya-profile11.png&w=128&q=75' },
];

@Component({
  selector: 'app-okizeme-description',
  imports: [PersonCard],
  template: `
    <div>
      <div>
        <h3 class="text-white/90 mb-1">Responsibility</h3>
        <p class="text-white">
          Contributing to <a href="https://okizeme.gg">okizeme.gg</a> through assigned data tasks.
        </p>
      </div>

      <div class="mt-6">
        <h3 class="text-white/90 mb-1">Impact</h3>
        <ul>
          <li>
            Standardized <strong class="text-primary">97%</strong> of malformed source records, measured by the share of
            entries passing format validation, by writing a Google Sheets API script that detects and normalizes
            inconsistent values.
          </li>
          <li>
            Helped keep site content accurate through the Tekken 8 <strong>Season 2 &rarr; Season 3</strong> transition
            (Ver.3.00, March 2026: ranked reset, Heat system rework and
            <strong class="text-primary">3</strong> new characters: Kunimitsu, Bob and Roger Jr.), by updating the
            affected data after each patch.
          </li>
        </ul>
      </div>

      <div class="mt-6">
        <h3 class="text-white/90 mt-4 mb-2">Meet the Founders</h3>
        <div class="flex gap-3 overflow-x-auto pb-1 thin-scrollbar">
          @for (f of founders; track f.name) {
            <div class="min-w-[260px]">
              <app-person-card [person]="f" />
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class OkizemeDescription {
  protected readonly founders = founders;
}

const Okizeme: ExperienceType = {
  title: 'Contributor',
  category: 'experience',
  meta: 'okizeme.gg',
  default: true,
  start: new Date(2026, 3, 28),
  end: null,
  icon: 'fa-users',
  description: OkizemeDescription,
};

export default Okizeme;
