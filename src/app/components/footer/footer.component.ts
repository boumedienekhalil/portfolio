import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  protected readonly language = inject(LanguageService);
  protected readonly year = new Date().getFullYear();
}
