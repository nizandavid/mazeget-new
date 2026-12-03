// Which shelf and kind each AI example belongs to — David's classification, 2026-12-04.
// Three shelves: openers that come with a presentation, full AI films, and short "magic moments".
export type ShelfKey = 'openers' | 'films' | 'moments';

export const SHELVES: Record<ShelfKey, {
  n: number; title: string; kick: string; sub: string; price: string; color: string; card: string; kinds: string[];
}> = {
  openers: {
    n: 1, kick: 'פתיחים למצגת', title: 'פתיח AI למצגת',
    sub: 'קליפ קולנועי קצר שפותח את המצגת, סוגר אותה, או פותח כל פרק בה. המצגת עצמה נשארת מהתמונות שלכם.',
    price: '₪120 לכל 12 שניות', color: '#22C7C3', card: '#0D2427',
    kinds: ['פתיח אחד', 'פתיח וסיום', 'פתיחי פרקים'],
  },
  films: {
    n: 2, kick: 'סרטי AI', title: 'סרט AI שלם',
    sub: 'סרט עם סיפור, דמות ותפאורה שנבנים במיוחד. אנחנו עושים הכל: תסריט, סטוריבורד, דמויות וקריינות.',
    price: 'מ-₪600 לדקה · מחיר סופי אחרי התסריט', color: '#9B7BFF', card: '#18122E',
    kinds: ['סרט היכרות לחתונה', 'סרט לבר/בת מצווה'],
  },
  moments: {
    n: 3, kick: 'רגעי קסם', title: 'רגעי קסם בתוך המצגת',
    sub: 'רגע קצר אחד שכולם מדברים עליו: תמונה שקמה לחיים, סלפי עם כוכב, ברכה מגיבור אהוב.',
    price: '₪120 לכל 12 שניות', color: '#FF7A59', card: '#2A1812',
    kinds: ['תמונה שקמה לחיים', 'וידאו גדילה', 'סלפי ותמונות AI', 'ברכה מכוכב'],
  },
};

export const SHELF_OF: Record<string, { shelf: ShelfKey; kind: string }> = {
  'ido': { shelf: 'openers', kind: 'פתיח אחד' },
  'yahel-opening': { shelf: 'openers', kind: 'פתיח אחד' },
  'adel': { shelf: 'openers', kind: 'פתיח וסיום' },
  'ami': { shelf: 'openers', kind: 'פתיחי פרקים' },
  'omer': { shelf: 'openers', kind: 'פתיחי פרקים' },

  'tami-gadi': { shelf: 'films', kind: 'סרט היכרות לחתונה' },
  'hagar-michael': { shelf: 'films', kind: 'סרט היכרות לחתונה' },
  'oded-leo': { shelf: 'films', kind: 'סרט היכרות לחתונה' },
  'one-perfect-day': { shelf: 'films', kind: 'סרט לבר/בת מצווה' },
  'adam-race': { shelf: 'films', kind: 'סרט לבר/בת מצווה' },
  'yahel-13': { shelf: 'films', kind: 'סרט לבר/בת מצווה' },
  'tallit': { shelf: 'films', kind: 'סרט לבר/בת מצווה' },

  'thailand': { shelf: 'moments', kind: 'תמונה שקמה לחיים' },
  'girl-with-bow': { shelf: 'moments', kind: 'תמונה שקמה לחיים' },
  'old-wedding-couple': { shelf: 'moments', kind: 'תמונה שקמה לחיים' },
  'golden-wedding': { shelf: 'moments', kind: 'תמונה שקמה לחיים' },
  'army-friends': { shelf: 'moments', kind: 'תמונה שקמה לחיים' },
  'paris': { shelf: 'moments', kind: 'תמונה שקמה לחיים' },
  'noia': { shelf: 'moments', kind: 'תמונה שקמה לחיים' },
  'nadav-soccer': { shelf: 'moments', kind: 'וידאו גדילה' },
  'football': { shelf: 'moments', kind: 'סלפי ותמונות AI' },
  'wicked': { shelf: 'moments', kind: 'סלפי ותמונות AI' },
  'singers': { shelf: 'moments', kind: 'סלפי ותמונות AI' },
  'alex': { shelf: 'moments', kind: 'סלפי ותמונות AI' },
  'world-travel': { shelf: 'moments', kind: 'סלפי ותמונות AI' },
  'alon-astronaut': { shelf: 'moments', kind: 'סלפי ותמונות AI' },
  'ronaldo': { shelf: 'moments', kind: 'ברכה מכוכב' },
  'mbappe-alon': { shelf: 'moments', kind: 'ברכה מכוכב' },
};

// how an AI film is made (David, 2026-12-04): "we do everything"
export const FILM_STEPS = ['שיחת היכרות', 'בונים דמות', 'מיקום ותפאורה', 'תסריט', 'סטוריבורד', 'הצעת מחיר', 'מתחילים לעבוד'];

export const shelfOf = (slug: string) => SHELF_OF[slug] ?? { shelf: 'moments' as ShelfKey, kind: '' };
