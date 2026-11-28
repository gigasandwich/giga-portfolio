import { Component } from '@angular/core';
import { ExperienceType } from './experience.types';

@Component({
  selector: 'app-team-lead-description',
  template: `
    <div>
      <h3 class="text-white">Led a team of 10 developers</h3>
      <ul class="list-disc pl-5 text-white/80">
        <li>Established best practices for <strong>domain documentation</strong></li>
        <li>Built skills in <strong>collaboration and communication</strong></li>
      </ul>
    </div>
  `,
})
export class TeamLeadDescription {}

const TeamLead: ExperienceType = {
  title: 'Team Lead - School Project: Beekeeping Management App',
  category: 'experience',
  meta: 'ITU',
  start: new Date(2025, 5, 1),
  end: new Date(2025, 6, 1),
  icon: 'fa-users',
  description: TeamLeadDescription,
};

export default TeamLead;
