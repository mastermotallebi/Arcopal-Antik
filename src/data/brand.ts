export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandContact {
  owner: string;
  landlines: string[];
  mobiles: string[];
  whatsappTelegram: string;
  instagramHandle: string;
  address: string;
  city: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  subLabel: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
  contact: BrandContact;
}

export const BRAND: BrandConfig = {
  id: 'arcopal_antik',
  persianName: 'آرکوپال آنتیک',
  latinName: 'ANTIQUE STORE',
  subLabel: 'روانخواه',
  domainTitle: 'عرضه و فروش انواع ظروف آرکوپال، غذاخوری و پذیرایی',
  slogan: 'اصالت و ظرافت در چیدمان میز شما',
  description:
    'گالری و فروشگاه آرکوپال آنتیک (روانخواه) عرضه‌کننده تخصصی انواع ظروف آرکوپال، سرویس‌های غذاخوری، دیس و کاسه، ظروف پذیرایی و سرویس‌های جهیزیه با تمرکز بر طرح‌های خاص، شیک و ماندگار.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ قیمت‌ها، موجودی، تخفیف‌ها و مشخصات محصولات به‌صورت نمونه درج شده‌اند.',
  palette: {
    primary: '#6f1f38',
    primaryHover: '#57172b',
    primarySoft: 'rgba(111, 31, 56, 0.09)',
    secondary: '#3a4042',
    background: '#f5f4f6',
    surface: '#ffffff',
    surfaceAlt: '#efedf0',
    text: '#1f181b',
    muted: '#665e63',
    border: '#e4dee1',
    dark: '#28151b',
    darkElevated: '#361e26',
  },
  searchKeywords: [
    'سرویس آرکوپال',
    'سرویس ۲۶ پارچه',
    'اوپال مشکی',
    'سرویس جهیزیه',
    'دیس بیضی',
    'کاسه سالاد',
    'بشقاب طرح‌دار',
    'ظروف پذیرایی',
  ],
  contact: {
    owner: 'روانخواه',
    landlines: ['۰۳۱-۳۴۷۱۹۲۴۴', '۰۳۱-۳۴۷۱۹۲۱۴'],
    mobiles: ['۰۹۱۳۱۱۳۷۱۵۴', '۰۹۳۳۷۰۵۹۸۹۸'],
    whatsappTelegram: '۰۹۳۳۷۰۵۹۸۹۸',
    instagramHandle: 'antik_gallery',
    address: 'اصفهان، خیابان عبدالرزاق، نبش کوچه ۱۶، بین بانک سپه و رفاه',
    city: 'اصفهان',
  },
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
