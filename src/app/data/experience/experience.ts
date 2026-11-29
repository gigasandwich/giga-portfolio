import { Component } from '@angular/core';
import { ExperienceType } from './experience.types';
import Hackathon from './hackathon';
import GDGAntananarivo from './gdg-antananarivo';
import HIUStaff from './hiu-staff';
import Indabax from './indabax';
import Okizeme from './okizeme';
import Vita from './vita';
import TeamLead from './team-lead';

export type { ExperienceType } from './experience.types';

@Component({
  selector: 'app-available-now-description',
  template: `
    <span>
      Your project could be the next step here,
      <a href="mailto:contact@yvannandy@gmail.com" class="underline ml-0.5">contact me</a>
    </span>
  `,
})
export class AvailableNowDescription {}

const experienceData: ExperienceType[] = [];
experienceData.push({
  title: 'Available Now',
  category: 'experience',
  meta: null,
  start: new Date(),
  end: null,
  icon: 'fa-briefcase',
  description: AvailableNowDescription,
});

experienceData.push(TeamLead);
experienceData.push(Hackathon);
experienceData.push(Vita);
experienceData.push(Okizeme);
experienceData.push(HIUStaff);
experienceData.push(Indabax);
experienceData.push(GDGAntananarivo);

// Newest first
experienceData.sort((a, b) => b.start.getTime() - a.start.getTime());


export default experienceData;
