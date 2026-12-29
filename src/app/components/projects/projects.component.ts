import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { RouteComponent } from '../route/route.component';
import { TillComponent } from '../till/till.component';

@Component({
  selector: 'app-projects',
  imports: [RouteComponent, TillComponent],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  protected readonly language = inject(LanguageService);
}
