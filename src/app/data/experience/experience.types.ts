import { Type } from '@angular/core';

export type ExperienceCategory = 'experience' | 'community';

export type ExperienceType = {
  title: string;
  category: ExperienceCategory;
  start: Date;
  end?: Date | null;
  meta?: string | null; // Like location
  icon?: string;
  /** Component rendering the rich description (replaces the JSX ReactNode) */
  description: Type<unknown>;
  default?: boolean;
};
