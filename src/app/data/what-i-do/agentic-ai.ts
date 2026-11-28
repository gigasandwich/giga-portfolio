import { Component } from '@angular/core';
import { WhatIDoType } from './what-i-do.types';

const stack = [
  {
    name: 'Google Gen AI SDK',
    text: 'Gemini models behind a typed client: structured output, function calling and streaming.',
  },
  {
    name: 'Vertex AI',
    text: 'Managed models and deployment on Google Cloud, for when a prototype has to run in production.',
  },
  {
    name: 'LangChain',
    text: 'Chains, tools and agent graphs to orchestrate multi-step workflows and retrieval.',
  },
];

@Component({
  selector: 'app-agentic-ai-description',
  template: `
    <div class="space-y-8">
      <p class="text-lg md:text-xl text-ink">
        Applications where an LLM does more than chat: it calls
        <em class="text-primary not-italic font-medium">tools</em>, reads
        <em class="text-primary not-italic font-medium">your data</em> and carries a task through several steps.
      </p>

      <ul class="reset-list grid grid-cols-1 gap-x-8">
        @for (s of stack; track s.name; let i = $index) {
          <li class="flex items-baseline gap-4 border-t border-line py-4">
            <span class="label">{{ '0' + (i + 1) }}</span>
            <div>
              <h4 class="text-ink">{{ s.name }}</h4>
              <p class="mt-1 text-sm">{{ s.text }}</p>
            </div>
          </li>
        }
      </ul>

      <p class="border-l border-primary pl-5 text-ink">
        An agent is still software: typed contracts, limited permissions and logs on every tool call.
      </p>
    </div>
  `,
})
export class AgenticAiDescription {
  protected readonly stack = stack;
}

const agenticAi: WhatIDoType = {
  title: 'Agentic AI with Google AI SDK, Vertex AI & LangChain',
  icon: 'fa-robot',
  description: AgenticAiDescription,
};

export default agenticAi;
