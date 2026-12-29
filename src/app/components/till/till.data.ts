export type TillLang = 'fr' | 'en' | 'ar';

export interface Article {
  id: number;
  code: string;
  /** Price in centimes, VAT included. Integers keep every total exact. */
  price: number;
  stock: number;
  name: Record<TillLang, string>;
}

export const VAT_RATE = 19;

/** Made-up articles, for this demo only. */
export const ARTICLES: Article[] = [
  { id: 1, code: '6130001000017', price: 240000, stock: 4, name: { fr: 'Plaquettes de frein', en: 'Brake pads', ar: 'فحمات الفرامل' } },
  { id: 2, code: '6130001000024', price: 185000, stock: 6, name: { fr: 'Huile moteur 1 L', en: 'Engine oil 1 L', ar: 'زيت المحرك 1 ل' } },
  { id: 3, code: '6130001000031', price: 38050, stock: 9, name: { fr: 'Ampoule LED', en: 'LED bulb', ar: 'مصباح LED' } },
  { id: 4, code: '6130001000048', price: 790000, stock: 2, name: { fr: 'Kit chaîne', en: 'Chain kit', ar: 'طقم السلسلة' } },
  { id: 5, code: '6130001000055', price: 65000, stock: 7, name: { fr: 'Câble USB-C', en: 'USB-C cable', ar: 'كابل USB-C' } },
  { id: 6, code: '6130001000062', price: 420000, stock: 3, name: { fr: 'Rétroviseur', en: 'Mirror', ar: 'مرآة جانبية' } }
];

export interface TillText {
  title: string;
  intro: string;
  articles: string;
  stock: string;
  soldOut: string;
  ticket: string;
  empty: string;
  remove: string;
  vat: string;
  total: string;
  pay: string;
  invoice: string;
  paid: string;
  next: string;
  language: string;
}

export const TILL_TEXT: Record<TillLang, TillText> = {
  fr: {
    title: 'Essayez la caisse',
    intro: 'Une version réduite de mon logiciel, avec des articles fictifs. Ajoutez des articles, encaissez, puis changez de langue.',
    articles: 'Articles', stock: 'En stock :', soldOut: 'Épuisé', ticket: 'Vente en cours', empty: 'Choisissez un article pour commencer.',
    remove: 'Retirer', vat: 'dont TVA 19 %', total: 'Total', pay: 'Encaisser', invoice: 'Facture', paid: 'Payé', next: 'Nouvelle vente', language: 'Langue de la caisse'
  },
  en: {
    title: 'Try the till',
    intro: 'A small version of my software, with made-up articles. Add articles, take the payment, then change the language.',
    articles: 'Articles', stock: 'In stock:', soldOut: 'Sold out', ticket: 'Current sale', empty: 'Choose an article to start.',
    remove: 'Remove', vat: 'including 19% VAT', total: 'Total', pay: 'Take payment', invoice: 'Invoice', paid: 'Paid', next: 'New sale', language: 'Till language'
  },
  ar: {
    title: 'جرّب نقطة البيع',
    intro: 'نسخة مصغّرة من برنامجي بمنتجات وهمية. أضف منتجات، ثم اقبض المبلغ، ثم غيّر اللغة.',
    articles: 'المنتجات', stock: 'المخزون:', soldOut: 'نفد', ticket: 'البيع الحالي', empty: 'اختر منتجًا للبدء.',
    remove: 'حذف', vat: 'منها TVA 19%', total: 'المجموع', pay: 'قبض المبلغ', invoice: 'فاتورة', paid: 'مدفوعة', next: 'بيع جديد', language: 'لغة نقطة البيع'
  }
};
