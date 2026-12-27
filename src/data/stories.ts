import type { CategoryId } from './categories';

import burgundySetImg from '../assets/images/product_arcopal_burgundy_set_1798355889085.jpg';
import blackOpalImg from '../assets/images/product_arcopal_black_opal_1798355888672.jpg';
import floralSetImg from '../assets/images/product_arcopal_floral_set_1798355890754.jpg';
import servingPlatterImg from '../assets/images/product_arcopal_serving_platter_1798355889929.jpg';
import teasetBowlsImg from '../assets/images/product_arcopal_teaset_bowls_1798355891407.jpg';
import ovalPlatterCropImg from '../assets/images/crop_oval_platter_burgundy.jpg';
import floralPlatesCropImg from '../assets/images/crop_floral_plates.jpg';
import tableSettingCropImg from '../assets/images/crop_table_setting_detail.jpg';

export type StoryIconKey =
  | 'plates'
  | 'obsidian'
  | 'bridal'
  | 'serving'
  | 'platter'
  | 'floral'
  | 'table'
  | 'care';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  coverImage: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-burgundy-26',
    title: 'سرویس ۲۶ پارچه',
    coverImage: burgundySetImg,
    icon: 'plates',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس کلاسیک حاشیه‌زرشکی',
        caption: 'ترکیب ظریف سفید اوپال با خط باریک زرشکی؛ مناسب میزهای ۶ و ۱۲ نفره.',
        accentLabel: 'سرویس آرکوپال',
        targetProductId: 'arcopal-burgundy-26',
        gradientClass: 'from-[#34121d] via-[#561a2e] to-[#231217]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب تعداد پارچه و رنگ حاشیه',
        caption: 'در صفحه محصول می‌توانید بین ۲۶ و ۵۲ پارچه با حاشیه زرشکی یا نقره‌ای انتخاب کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'arcopal-burgundy-26',
        gradientClass: 'from-[#28151b] via-[#6f1f38] to-[#262124]',
      },
    ],
  },
  {
    id: 'story-black-opal',
    title: 'اوپال مشکی',
    coverImage: blackOpalImg,
    icon: 'obsidian',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'سادگی لوکس در اوپال مشکی براق',
        caption: 'برای علاقه‌مندان به چیدمان مدرن و مینیمال روی میز غذاخوری و پذیرایی.',
        accentLabel: 'کالکشن مدرن',
        targetProductId: 'arcopal-obsidian-black-19',
        gradientClass: 'from-[#18181b] via-[#2f2b2d] to-[#1a1115]',
      },
    ],
  },
  {
    id: 'story-bridal',
    title: 'سرویس جهیزیه',
    coverImage: floralSetImg,
    icon: 'bridal',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-3-1',
        headline: 'طرح رز آنتیک ویژه جهیزیه',
        caption: 'گل‌های لطیف آبرنگی با هارمونی زرشکی و سبز مریم‌گلی روی لبه دالبری.',
        accentLabel: 'چیدمان عروس',
        targetProductId: 'arcopal-bridal-floral-26',
        gradientClass: 'from-[#421928] via-[#6f263d] to-[#26181c]',
      },
    ],
  },
  {
    id: 'story-serving',
    title: 'ظروف پذیرایی',
    coverImage: teasetBowlsImg,
    icon: 'serving',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شیرینی‌خوری پایه‌دار و کاسه میوه',
        caption: 'حاشیه هندسی شامپاینی ملایم برای جلوه‌ای گرم روی میز عصرانه و مهمانی.',
        accentLabel: 'میز پذیرایی',
        targetProductId: 'arcopal-dessert-hospitality-set',
        gradientClass: 'from-[#3a2820] via-[#592c34] to-[#261f1e]',
      },
    ],
  },
  {
    id: 'story-platters',
    title: 'دیس و کاسه',
    coverImage: ovalPlatterCropImg,
    icon: 'platter',
    slides: [
      {
        id: 'st-5-1',
        headline: 'دیس بیضی سرو و کاسه سالاد',
        caption: 'تکمیل‌کننده کاربردی سرویس‌های غذاخوری با وزن سبک و شستشوی آسان.',
        accentLabel: 'دیس و کاسه',
        targetProductId: 'arcopal-serving-platter-set',
        gradientClass: 'from-[#282d2f] via-[#3a4042] to-[#461c29]',
      },
    ],
  },
  {
    id: 'story-floral',
    title: 'بشقاب طرح‌دار',
    coverImage: floralPlatesCropImg,
    icon: 'floral',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست ۶ عددی بشقاب و پیش‌دستی',
        caption: 'امکان خرید بسته ۶ عددی پلوخوری یا پیش‌دستی هماهنگ با سرویس اصلی.',
        accentLabel: 'تکمیل سرویس',
        targetProductId: 'arcopal-floral-plates-6',
        gradientClass: 'from-[#3f1a29] via-[#5d2638] to-[#261c20]',
      },
    ],
  },
  {
    id: 'story-table',
    title: 'چیدمان میز',
    coverImage: tableSettingCropImg,
    icon: 'table',
    slides: [
      {
        id: 'st-7-1',
        headline: 'پک ۳۶ پارچه میز ناهارخوری',
        caption: 'هماهنگی کامل سرویس غذاخوری و ظروف سرو در یک انتخاب یکپارچه.',
        accentLabel: 'الهام چیدمان',
        targetProductId: 'arcopal-table-bridal-combo',
        gradientClass: 'from-[#25171c] via-[#4a1c2b] to-[#2b2e30]',
      },
    ],
  },
  {
    id: 'story-care',
    title: 'نگهداری اوپال',
    coverImage: servingPlatterImg,
    icon: 'care',
    slides: [
      {
        id: 'st-8-1',
        headline: 'راهنمای افزایش عمر و درخشش ظروف',
        caption: 'نکات شستشو در ماشین ظرفشویی، تفکیک بشقاب‌ها و نگهداری نوارهای نقره‌ای.',
        accentLabel: 'راهنمای نگهداری',
        targetProductId: 'arcopal-serving-platter-set',
        gradientClass: 'from-[#2a2e30] via-[#3e4346] to-[#341721]',
      },
    ],
  },
];
