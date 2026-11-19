import { Component } from '@angular/core';
import { ExperienceType } from './experience.types';
import Hackathon from './hackathon';
import HIUStaff from './hiu-staff';
import Okizeme from './okizeme';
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
  meta: null,
  start: new Date(),
  end: null,
  icon: 'fa-briefcase',
  description: AvailableNowDescription,
});

experienceData.push(TeamLead);
experienceData.push(Hackathon);
experienceData.push(Okizeme);
experienceData.push(HIUStaff);

// Newest first
experienceData.sort((a, b) => b.start.getTime() - a.start.getTime());

const defaultIdx = experienceData.findIndex((e) => e.default);
export const defaultExperienceIndex = defaultIdx === -1 ? 1 : defaultIdx;

export default experienceData;
