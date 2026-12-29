import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '../../services/language.service';

/** Animated landscape behind the hero. Clicking the truck shows a fact about Khalil's work. */
@Component({
  selector: 'app-road-scene',
  templateUrl: './road-scene.component.html'
})
export class RoadSceneComponent {
  protected readonly language = inject(LanguageService);

  /** The list is shown twice so the loop has no visible seam. */
  private readonly names = ['Java 17', 'Spring Boot', 'Angular', 'SQL Server', 'Docker', 'Hibernate'];
  protected readonly boards = [...this.names, ...this.names];

  /** Index 0 is the invitation to click, then the facts take turns. */
  protected readonly fact = signal(0);
  protected readonly honking = signal(false);

  protected honk(): void {
    const facts = this.language.text().hero.facts.length;
    this.fact.update((index) => (index % (facts - 1)) + 1);
    this.honking.set(true);
    setTimeout(() => this.honking.set(false), 500);
  }
}
