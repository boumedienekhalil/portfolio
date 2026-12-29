import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { RoadSceneComponent } from '../road-scene/road-scene.component';

@Component({
  selector: 'app-hero',
  imports: [RoadSceneComponent],
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  protected readonly language = inject(LanguageService);
  protected readonly paused = signal(false);
}
