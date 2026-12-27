export type CategoryId =
  | 'all'
  | 'arcopal-sets'
  | 'dinnerware'
  | 'plates'
  | 'platters-bowls'
  | 'serving'
  | 'bridal'
  | 'floral';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام ظروف آرکوپال، سرویس‌های غذاخوری و پذیرایی',
  },
  {
    id: 'arcopal-sets',
    title: 'سرویس آرکوپال',
    shortTitle: 'آرکوپال',
    description: 'سرویس‌های ۱۸، ۲۵ و ۲۶ پارچه اوپال با طراحی کلاسیک و مدرن',
  },
  {
    id: 'dinnerware',
    title: 'سرویس غذاخوری',
    shortTitle: 'غذاخوری',
    description: 'سرویس‌های کامل ۶ نفره و ۱۲ نفره مناسب مهمانی و مصرف روزمره',
  },
  {
    id: 'plates',
    title: 'بشقاب و پیش‌دستی',
    shortTitle: 'بشقاب',
    description: 'بشقاب پلوخوری، خورشت‌خوری و پیش‌دستی‌های لبه دالبری و ساده',
  },
  {
    id: 'platters-bowls',
    title: 'دیس و کاسه',
    shortTitle: 'دیس و کاسه',
    description: 'دیس‌های بیضی، کاسه‌های سالاد، سوپ و خورشت با لعاب مقاوم',
  },
  {
    id: 'serving',
    title: 'ظروف پذیرایی',
    shortTitle: 'پذیرایی',
    description: 'میوه‌خوری، شیرینی‌خوری پایه‌دار، فنجان و نعلبکی پذیرایی',
  },
  {
    id: 'bridal',
    title: 'سرویس‌های جهیزیه',
    shortTitle: 'جهیزیه',
    description: 'ست‌های هماهنگ و شیک گل‌دار و کلاسیک ویژه چیدمان جهیزیه',
  },
  {
    id: 'floral',
    title: 'ظروف طرح‌دار و فانتزی',
    shortTitle: 'طرح‌دار',
    description: 'نقش‌های گل‌ریز، رز مجلسی و حاشیه‌های هندسی ظریف',
  },
];
