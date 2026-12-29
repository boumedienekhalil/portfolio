import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ARTICLES, Article, TILL_TEXT, TillLang, VAT_RATE } from './till.data';

interface Line {
  article: Article;
  quantity: number;
}

/** Playable point of sale: stock limits, exact amounts, VAT and gap-free invoice numbers. */
@Component({
  selector: 'app-till',
  templateUrl: './till.component.html'
})
export class TillComponent {
  private readonly site = inject(LanguageService);

  protected readonly languages: { code: TillLang; label: string }[] = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' }
  ];
  /** Follows the language of the site until the visitor picks another one here. */
  protected readonly lang = linkedSignal<TillLang>(() => this.site.lang());
  protected readonly text = computed(() => TILL_TEXT[this.lang()]);

  protected readonly articles = ARTICLES;
  protected readonly lines = signal<Line[]>([]);
  protected readonly paid = signal(false);
  private readonly stock = signal<Record<number, number>>(Object.fromEntries(ARTICLES.map((a) => [a.id, a.stock])));
  private readonly invoiceNumber = signal(1);

  protected readonly invoice = computed(() => `FAC-2026-${String(this.invoiceNumber()).padStart(5, '0')}`);
  protected readonly total = computed(() => this.lines().reduce((sum, line) => sum + line.article.price * line.quantity, 0));
  protected readonly vat = computed(() => this.total() - Math.round((this.total() * 100) / (100 + VAT_RATE)));

  /** What is left on the shelf, minus what is already in the current sale. */
  protected left(article: Article): number {
    const inSale = this.paid() ? 0 : (this.lines().find((line) => line.article.id === article.id)?.quantity ?? 0);
    return this.stock()[article.id] - inSale;
  }

  protected add(article: Article): void {
    if (this.paid()) {
      this.next();
    }
    if (this.left(article) < 1) {
      return;
    }
    this.lines.update((lines) =>
      lines.some((line) => line.article.id === article.id)
        ? lines.map((line) => (line.article.id === article.id ? { ...line, quantity: line.quantity + 1 } : line))
        : [...lines, { article, quantity: 1 }]
    );
  }

  protected remove(article: Article): void {
    this.lines.update((lines) => lines.filter((line) => line.article.id !== article.id));
  }

  protected pay(): void {
    this.stock.update((stock) => {
      const updated = { ...stock };
      for (const line of this.lines()) {
        updated[line.article.id] -= line.quantity;
      }
      return updated;
    });
    this.paid.set(true);
  }

  protected next(): void {
    this.lines.set([]);
    this.paid.set(false);
    this.invoiceNumber.update((number) => number + 1);
  }

  /** Always two decimals, never rounded or shortened. */
  protected amount(centimes: number): string {
    const locale = this.lang() === 'en' ? 'en-GB' : 'fr-FR';
    const value = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(centimes / 100);
    return `${value} ${this.lang() === 'ar' ? 'دج' : 'DA'}`;
  }

  /** Bar widths drawn from the digits of the code: decorative, not scannable. */
  protected bars(code: string): string {
    let x = 0;
    let path = '';
    for (const digit of code) {
      const width = 1 + (Number(digit) % 3);
      path += `M${x} 0h${width}v18h-${width}z`;
      x += width + 2;
    }
    return path;
  }
}
