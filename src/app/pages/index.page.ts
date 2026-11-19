import { Component, effect, inject, signal } from '@angular/core';
import { Navbar } from '../components/navbar';
import { ParallaxedSection } from '../components/parallaxed-section';
import { Sidebar } from '../components/sidebar';
import { Experience } from '../sections/experience';
import { Projects } from '../sections/projects';
import { WhatIDo } from '../sections/what-i-do';
import { Viewport } from '../services/viewport';

@Component({
  selector: 'app-home',
  imports: [Sidebar, Navbar, ParallaxedSection, WhatIDo, Experience, Projects],
  template: `
    <div [class]="'flex ' + (isWide() ? 'flex-row' : 'flex-col') + ' min-h-screen bg-neutral-bg'">
      <!--
        Sidebar:
        - Mobile: toggleable overlay
        - Desktop: stays on the left (72 width)
      -->
      <app-sidebar [(isOpen)]="isSidebarOpen" />

      <!--
        Main content wrapper:
        - flex-1: takes up remaining horizontal space on desktop
        - h-screen overflow-y-auto: fixed height scrolling area (the navbar tracks this selector)
        - scroll-smooth: for section jumping
      -->
      <div class="flex-1 relative h-screen overflow-y-auto scroll-smooth">
        <app-navbar (menuClick)="isSidebarOpen.set(true)" />

        <main class="p-4 lg:p-8 pt-20 lg:pt-0 mt-4">
          <app-parallaxed-section sectionId="what-i-do" [image]="parallaxImage">
            <span slot-title>What I Do</span>
            <app-what-i-do />
          </app-parallaxed-section>

          <app-parallaxed-section class="mt-8" sectionId="experience" [image]="parallaxImage">
            <span slot-title>Experience &amp; <span class="text-primary">involvement</span></span>
            <app-experience />
          </app-parallaxed-section>

          <app-parallaxed-section class="mt-8" sectionId="projects" [image]="parallaxImage">
            <span slot-title>Projects</span>
            <app-projects />
          </app-parallaxed-section>
        </main>
      </div>
    </div>
  `,
})
export default class Home {
  protected readonly isWide = inject(Viewport).isWide;
  protected readonly isSidebarOpen = signal(true);
  protected readonly parallaxImage = '/assets/svgs/bg.svg';

  constructor() {
    // Force open on wide screens.
    // On small screens: starts open, never auto-closes.
    effect(() => {
      if (this.isWide()) this.isSidebarOpen.set(true);
    });
  }
}
