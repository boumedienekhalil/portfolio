import { Component, inject } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { LanguageService } from './services/language.service';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroComponent,
    ProjectsComponent,
    ExperienceComponent,
    SkillsComponent,
    ContactComponent,
    FooterComponent
  ],
  template: `
    <a class="skip-link" href="#main">{{ language.text().nav.skip }}</a>
    <app-navbar />
    <main id="main" tabindex="-1">
      <app-hero />
      <app-projects />
      <app-experience />
      <app-skills />
      <app-contact />
    </main>
    <app-footer />
  `
})
export class AppComponent {
  protected readonly language = inject(LanguageService);
}
