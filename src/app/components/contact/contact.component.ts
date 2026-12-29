import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { EMAIL, GITHUB, GMAIL_COMPOSE, LINKEDIN } from '../../content/content';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  protected readonly language = inject(LanguageService);
  protected readonly email = EMAIL;
  protected readonly gmail = GMAIL_COMPOSE;
  protected readonly linkedin = LINKEDIN;
  protected readonly github = GITHUB;
  protected readonly copied = signal(false);

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    } catch {
      // Clipboard refused: the address stays visible and can be selected by hand.
    }
  }
}
