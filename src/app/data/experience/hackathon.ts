import { Component } from '@angular/core';
import { BackgroundlessButton } from '../../components/backgroundless-button';
import { Person, PersonCard } from '../../components/person-card';
import { ExperienceType } from './experience.types';

const techStack = ['Spring Boot', 'Next.js', 'PostGIS', 'OpenStreetMap'];

/*
    I wrote these hand by hand (checking on phone)
    because I had no connection while writing this code
    This shows how much I love you guys :P
*/
const teammates: Person[] = [
  {
    name: 'Ny Aina Mickael',
    linkedin: 'https://www.linkedin.com/in/ny-aina-micka%C3%ABl-andrianarivelo-152514355/',
    github: 'https://github.com/NyAinaMickael',
    image: 'https://avatars.githubusercontent.com/u/192534594?v=4',
  },
  {
    name: 'Nathan Lovaniaina',
    linkedin: 'https://www.linkedin.com/in/lovaniaina-nathan-andriamarozaka-092653365',
    github: 'https://github.com/Nathanlovaniaina',
    image: 'https://avatars.githubusercontent.com/u/142962456?v=4',
  },
  {
    name: 'Mamisoa Laurent',
    linkedin: 'https://www.linkedin.com/in/laurent-mamisoa-341584290',
    github: 'https://github.com/Laurent-create',
    image: 'https://avatars.githubusercontent.com/u/188788184?v=4',
  },
];

@Component({
  selector: 'app-hackathon-description',
  imports: [PersonCard, BackgroundlessButton],
  template: `
    <div class="space-y-3">
      <div>
        <h3 class="text-white/90 mb-1">Placement</h3>
        <div class="flex gap-3">
          <p class="font-light text-white/80">finalist among 15+ teams</p>
        </div>
      </div>

      <div class="mt-6">
        <h3 class="text-white/90 mt-4 mb-2">Team</h3>
        <div class="flex gap-3 overflow-x-auto pb-1 thin-scrollbar">
          @for (t of teammates; track t.name) {
            <div class="min-w-[200px] sm:min-w-[220px]">
              <app-person-card [person]="t" />
            </div>
          }
        </div>
      </div>

      <div class="mt-6">
        <h3 class="text-white/90 mt-4 mb-2">Stack</h3>
        <div class="flex gap-2 flex-wrap sm:flex-nowrap overflow-x-auto pb-1 thin-scrollbar">
          @for (tech of techStack; track tech) {
            <div class="shrink-0">
              <app-backgroundless-button [content]="tech" />
            </div>
          }
        </div>
      </div>

      <p>Built a <strong>concrete solution</strong> focused on ethical and eco-responsible fashion.</p>
    </div>
  `,
})
export class HackathonDescription {
  protected readonly teammates = teammates;
  protected readonly techStack = techStack;
}

const Hackathon: ExperienceType = {
  title: 'Hackathon: Ethical & Sustainable Fashion Program',
  category: 'experience',
  meta: 'IFM / Passion for Humanity',
  start: new Date(2025, 7, 1),
  end: new Date(2025, 10, 1),
  icon: 'fa-flag',
  description: HackathonDescription,
};

export default Hackathon;
