import { Component, computed, input } from '@angular/core';

export type Person = {
  name: string;
  role?: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
  facebook?: string;
  website?: string;
  image?: string;
};

@Component({
  selector: 'app-person-card',
  template: `
    <div
      class="flex items-center gap-4 bg-white/3 px-4 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 w-full max-w-[300px] border border-white/5"
    >
      <div
        class="w-12 h-12 flex-shrink-0 rounded-full overflow-hidden bg-gradient-to-tr from-primary to-purple-600 flex items-center justify-center text-black font-bold text-sm"
      >
        @if (person().image) {
          <img [src]="person().image" [alt]="person().name" class="w-full h-full object-cover" />
        } @else {
          <span class="text-sm">{{ initials() }}</span>
        }
      </div>

      <div class="flex flex-col truncate min-w-0">
        <span class="text-sm font-bold text-white truncate">{{ person().name }}</span>
        @if (person().role) {
          <span class="text-[10px] uppercase tracking-wider text-white/50">{{ person().role }}</span>
        }

        <div class="flex gap-3 items-center mt-1.5">
          @if (person().linkedin) {
            <a [href]="person().linkedin" target="_blank" rel="noreferrer" [class]="linkClass">
              <i class="fab fa-linkedin text-base" aria-hidden="true"></i>
              <span class="sr-only">LinkedIn</span>
            </a>
          }
          @if (person().github) {
            <a [href]="person().github" target="_blank" rel="noreferrer" [class]="linkClass">
              <i class="fab fa-github text-base" aria-hidden="true"></i>
              <span class="sr-only">GitHub</span>
            </a>
          }
          @if (person().twitter) {
            <a [href]="'https://twitter.com/' + person().twitter" target="_blank" rel="noreferrer" [class]="linkClass">
              <i class="fab fa-twitter text-base" aria-hidden="true"></i>
              <span class="sr-only">Twitter</span>
            </a>
          }
          @if (person().facebook) {
            <a [href]="person().facebook" target="_blank" rel="noreferrer" [class]="linkClass">
              <i class="fab fa-facebook text-base" aria-hidden="true"></i>
              <span class="sr-only">Facebook</span>
            </a>
          }
          @if (person().website) {
            <a [href]="person().website" target="_blank" rel="noreferrer" [class]="linkClass">
              <i class="fas fa-globe text-base" aria-hidden="true"></i>
              <span class="sr-only">Website</span>
            </a>
          }
        </div>
      </div>
    </div>
  `,
})
export class PersonCard {
  readonly person = input.required<Person>();

  protected readonly linkClass =
    'text-xs text-white/80 flex items-center gap-2 p-1 rounded-md hover:bg-white/5 transition-colors';

  protected readonly initials = computed(() =>
    this.person()
      .name.split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
  );
}
