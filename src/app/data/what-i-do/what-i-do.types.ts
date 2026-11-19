import { Type } from '@angular/core';

export type WhatIDoType = {
  title: string;
  icon: string;
  /** Component rendering the rich description (replaces the JSX ReactNode) */
  description: Type<unknown>;
};
