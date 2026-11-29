import { Component } from '@angular/core';
import { BackgroundlessButton } from '../../components/backgroundless-button';
import { ExperienceType } from './experience.types';

const techStack = [
  'C#',
  'ASP.NET Web API',
  'Next.js (PWA)',
  'LangChain JS',
  'FPDF.NET',
  'ClosedXML',
  'Google AI SDK',
  'Vertex AI',
  'Sage 100 Gestion Commerciale v9',
  'PostgreSQL (embeddings)',
  'Tailscale',
];

@Component({
  selector: 'app-vita-description',
  imports: [BackgroundlessButton],
  template: `
    <div>
      <div>
        <h3 class="text-white/90 mb-1">Responsibility</h3>
        <p class="text-white">
          Built an internal app for a food-processing company, replacing handwritten notebooks and the double
          entry into <strong>Sage 100 Gestion Commerciale v9</strong>.
        </p>
      </div>

      <div class="mt-6">
        <h3 class="text-white/90 mb-1">Impact</h3>
        <ul>
          <li>
            Digitized <strong class="text-primary">75%</strong> of the pen-written notebooks.
          </li>
          <li>
            Reduced double entry with <strong>computer vision</strong> field extraction
            (<strong>LangChain JS</strong>, <strong>Google AI SDK</strong>, <strong>Vertex AI</strong>) reaching
            <strong class="text-primary">90%</strong> accuracy, mapped to Sage business objects through the
            <strong>Sage 100 API</strong> in <strong>C#</strong>.
          </li>
          <li>
            Built a two-way synchronization between the app and Sage 100, with <strong>ClosedXML</strong> for
            spreadsheet handling and <strong>FPDF.NET</strong> for PDF generation.
          </li>
          <li>
            Optimized the <strong>ASP.NET</strong> backend and <strong>PostgreSQL</strong> database to handle
            <strong class="text-primary">10M+</strong> nested entities.
          </li>
          <li>
            Removed a <strong class="text-primary">~15s</strong> cold start on every request with a session-based
            warm start.
          </li>
        </ul>
      </div>

      <div class="mt-6">
        <h3 class="text-white/90 mt-4 mb-2">Stack</h3>
        <div class="flex gap-2 flex-wrap">
          @for (tech of techStack; track tech) {
            <div class="shrink-0">
              <app-backgroundless-button [content]="tech" />
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class VitaDescription {
  protected readonly techStack = techStack;
}

const Vita: ExperienceType = {
  title: 'Software Engineer Intern',
  category: 'experience',
  meta: 'VITA',
  start: new Date(2026, 7, 3),
  end: new Date(2026, 10, 2),
  icon: 'fa-building',
  description: VitaDescription,
};

export default Vita;
