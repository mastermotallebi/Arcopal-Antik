import type { CategoryId } from './categories';

import heroBannerImg from '../assets/images/hero_arcopal_banner_1798355889086.jpg';
import burgundySetImg from '../assets/images/product_arcopal_burgundy_set_1798355889085.jpg';
import blackOpalImg from '../assets/images/product_arcopal_black_opal_1798355888672.jpg';
import floralSetImg from '../assets/images/product_arcopal_floral_set_1798355890754.jpg';
import servingPlatterImg from '../assets/images/product_arcopal_serving_platter_1798355889929.jpg';
import teasetBowlsImg from '../assets/images/product_arcopal_teaset_bowls_1798355891407.jpg';
import ovalPlatterCropImg from '../assets/images/crop_oval_platter_burgundy.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-burgundy-collection',
    eyebrow: 'گالری آرکوپال آنتیک · روانخواه',
    title: 'اصالت و ظرافت در چیدمان میز شما',
    subtitle:
      'سرویس‌های آرکوپال ۲۶ پارچه حاشیه‌زرشکی با لبه دالبری، مناسب پذیرایی رسمی و سرویس جهیزیه',
    ctaLabel: 'مشاهده سرویس‌های آرکوپال',
    targetProductId: 'arcopal-burgundy-26',
    image: heroBannerImg,
    gradientBg: 'from-[#231217] via-[#341a23] to-[#2a2d2f]',
  },
  {
    id: 'slide-black-opal',
    eyebrow: 'کالکشن مدرن و خاص',
    title: 'اوپال مشکی براق؛ ساده، شیک و ماندگار',
    subtitle:
      'سرویس‌های غذاخوری و پذیرایی مشکی خالص برای چیدمان‌های امروزی و میزهای خاص شبانه',
    ctaLabel: 'بررسی اوپال مشکی',
    targetProductId: 'arcopal-obsidian-black-19',
    image: blackOpalImg,
    gradientBg: 'from-[#181618] via-[#2b272a] to-[#3a1f29]',
  },
  {
    id: 'slide-bridal-floral',
    eyebrow: 'ویژه خریداران جهیزیه',
    title: 'سرویس‌های گل‌دار و ظریف رز آنتیک',
    subtitle:
      'هماهنگی چشم‌نواز طرح‌های کلاسیک با کیفیت ماندگار اوپال برای شروعی زیبا در خانه جدید',
    ctaLabel: 'مشاهده سرویس‌های جهیزیه',
    targetCategory: 'bridal',
    image: floralSetImg,
    gradientBg: 'from-[#2e1520] via-[#4d1b2c] to-[#282426]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-arcopal',
    tag: 'انتخاب کلاسیک',
    title: 'سرویس‌های آرکوپال',
    subtitle: 'مدل‌های ۱۸ تا ۵۲ پارچه',
    categoryId: 'arcopal-sets',
    image: burgundySetImg,
    surfaceGradient: 'from-[#34121d] via-[#561a2e] to-[#261f22]',
  },
  {
    id: 'quad-bridal',
    tag: 'ویژه عروس و داماد',
    title: 'سرویس‌های جهیزیه',
    subtitle: 'ست‌های هماهنگ و گل‌دار',
    categoryId: 'bridal',
    image: floralSetImg,
    surfaceGradient: 'from-[#3f1c29] via-[#6b263b] to-[#2d2528]',
  },
  {
    id: 'quad-platters',
    tag: 'تکمیل‌کننده میز',
    title: 'دیس و کاسه سرو',
    subtitle: 'ساده و حاشیه‌برجسته',
    categoryId: 'platters-bowls',
    image: ovalPlatterCropImg,
    surfaceGradient: 'from-[#262a2c] via-[#3a4042] to-[#3b1c26]',
  },
  {
    id: 'quad-serving',
    tag: 'میز پذیرایی',
    title: 'ظروف پذیرایی و دسر',
    subtitle: 'میوه‌خوری و پایه‌دار',
    categoryId: 'serving',
    image: teasetBowlsImg,
    surfaceGradient: 'from-[#2c1920] via-[#4a2632] to-[#2c2f30]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-arcopal', name: 'Arcopal', subtitle: 'اصالت ظروف اوپال فرانسه' },
  { id: 'b-luminarc', name: 'Luminarc', subtitle: 'سرویس‌های مدرن و بادوام' },
  { id: 'b-parsopal', name: 'Pars Opal', subtitle: 'طرح‌های متنوع ایرانی' },
  { id: 'b-bormioli', name: 'Bormioli', subtitle: 'ظروف پذیرایی و دسر' },
  { id: 'b-duralex', name: 'Duralex', subtitle: 'بلور و اوپال حرارت‌دیده' },
  { id: 'b-corelle', name: 'Corelle', subtitle: 'سبک، ظریف و مقاوم' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-golsorkh', name: 'Golsorkh', subtitle: 'ظروف طرح‌دار کلاسیک' },
  { id: 'b-porsline', name: 'Porsline', subtitle: 'سرویس‌های غذاخوری شیک' },
  { id: 'b-francia', name: 'Francino', subtitle: 'مدل‌های دالبری و مجلسی' },
  { id: 'b-kaveh', name: 'Kaveh Opal', subtitle: 'اوپال‌های روزمره و کاربردی' },
  { id: 'b-zarin', name: 'Zarin Table', subtitle: 'چیدمان مهمانی و جهیزیه' },
  { id: 'b-antik', name: 'ANTIQUE STORE', subtitle: 'انتخاب خاص آرکوپال آنتیک' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-dinnerware',
    title: 'سرویس‌های غذاخوری ۶ و ۱۲ نفره',
    subtitle: 'اوپال سفید، حاشیه‌زرشکی و مشکی براق',
    categoryId: 'dinnerware',
    image: blackOpalImg,
  },
  {
    id: 'spot-serving',
    title: 'دیس، کاسه و ظروف پذیرایی',
    subtitle: 'ترکیب زیبای فرم ساده و لبه برجسته',
    categoryId: 'serving',
    image: servingPlatterImg,
  },
];
