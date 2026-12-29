import { Injectable, computed, effect, signal } from '@angular/core';
import { CONTENT, CV_FILES, Lang } from '../content/content';

/** Holds the current language and exposes the matching texts. */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>(this.initialLang());
  readonly text = computed(() => CONTENT[this.lang()]);
  readonly cv = computed(() => CV_FILES[this.lang()]);

  constructor() {
    effect(() => {
      document.documentElement.lang = this.lang();
    });
  }

  toggle(): void {
    const next: Lang = this.lang() === 'en' ? 'fr' : 'en';
    this.lang.set(next);
    try {
      localStorage.setItem('lang', next);
    } catch {
      // Storage can be blocked: the choice then lasts for this visit only.
    }
  }

  private initialLang(): Lang {
    try {
      const stored = localStorage.getItem('lang');
      if (stored === 'en' || stored === 'fr') {
        return stored;
      }
    } catch {
      // Storage can be blocked: fall back to the browser language.
    }
    return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }
}
