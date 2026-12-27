import type { CategoryId } from './categories';

import heroBannerImg from '../assets/images/hero_arcopal_banner_1798355889086.jpg';
import burgundySetImg from '../assets/images/product_arcopal_burgundy_set_1798355889085.jpg';
import blackOpalImg from '../assets/images/product_arcopal_black_opal_1798355888672.jpg';
import floralSetImg from '../assets/images/product_arcopal_floral_set_1798355890754.jpg';
import servingPlatterImg from '../assets/images/product_arcopal_serving_platter_1798355889929.jpg';
import teasetBowlsImg from '../assets/images/product_arcopal_teaset_bowls_1798355891407.jpg';

import ovalPlatterCropImg from '../assets/images/crop_oval_platter_burgundy.jpg';
import blackCupSaucerCropImg from '../assets/images/crop_black_cup_saucer.jpg';
import floralPlatesCropImg from '../assets/images/crop_floral_plates.jpg';
import saladBowlSilverCropImg from '../assets/images/crop_salad_bowl_silver.jpg';
import footedPastryStandCropImg from '../assets/images/crop_footed_pastry_stand.jpg';
import tableSettingCropImg from '../assets/images/crop_table_setting_detail.jpg';
import blackDinnerPlatesCropImg from '../assets/images/crop_black_dinner_plates.jpg';
import burgundySoupBowlsCropImg from '../assets/images/crop_burgundy_soup_bowls.jpg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  pieceCountLabel: string;
  patternName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'arcopal-burgundy-26',
    title: 'سرویس آرکوپال ۲۶ پارچه حاشیه‌زرشکی لبه دالبری',
    englishModel: 'Burgundy Line · 26 PCS',
    brandName: 'Arcopal',
    pieceCountLabel: '۲۶ پارچه (۶ نفره)',
    patternName: 'خط زرین زرشکی کلاسیک',
    categoryId: 'arcopal-sets',
    categoryLabel: 'سرویس آرکوپال',
    image: burgundySetImg,
    gallery: [burgundySetImg, ovalPlatterCropImg, burgundySoupBowlsCropImg, heroBannerImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'سرویس اوپال سفید با لبه دالبری ظریف و خط باریک زرشکی؛ مناسب میز غذاخوری کلاسیک و مهمانی‌های خانوادگی.',
    fullDescription:
      'این محصول نمونه برای نمایش جزئیات کامل سرویس‌های آرکوپال ۲۶ پارچه طراحی شده است. ترکیب بدنه سفید اوپال براق، لبه موج‌دار ظریف و نوار باریک زرشکی، جلوه‌ای اصیل و هماهنگ با چیدمان‌های مدرن و کلاسیک می‌سازد. اقلام و قیمت درج‌شده نمایشی هستند.',
    variants: [
      {
        id: 'burg-26-white',
        label: 'سفید حاشیه‌زرشکی · ۲۶ پارچه',
        colorName: 'سفید / زرشکی',
        colorHex: '#6f1f38',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۲۶ پارچه (۶ نفره)',
        price: 5450000,
        originalPrice: 6150000,
        stock: 8,
        image: burgundySetImg,
      },
      {
        id: 'burg-26-silver',
        label: 'سفید حاشیه‌نقره‌ای · ۲۶ پارچه',
        colorName: 'سفید / نقره‌ای',
        colorHex: '#94a3b8',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۲۶ پارچه (۶ نفره)',
        price: 5650000,
        originalPrice: 6300000,
        stock: 5,
        image: servingPlatterImg,
      },
      {
        id: 'burg-52-white',
        label: 'سفید حاشیه‌زرشکی · ۵۲ پارچه',
        colorName: 'سفید / زرشکی',
        colorHex: '#6f1f38',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۵۲ پارچه (۱۲ نفره)',
        price: 10600000,
        stock: 3,
        image: burgundySetImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'اوپال نشکن حرارت‌دیده (نمونه)' },
      { label: 'تعداد پارچه', value: '۲۶ پارچه (۶ پلوخوری، ۶ خورشت‌خوری، ۶ پیش‌دستی، ۶ کاسه، ۱ دیس، ۱ کاسه سالاد)' },
      { label: 'رنگ و طرح', value: 'سفید شیری با خط باریک زرشکی لبه دالبری' },
      { label: 'شستشو در ماشین ظرفشویی', value: 'بله (برنامه شستشوی ملایم توصیه می‌شود)' },
      { label: 'استفاده در مایکروویو', value: 'بله (در مدل‌های بدون دور فلزی)' },
      { label: 'وضعیت اطلاعات', value: 'مشخصات و قیمت نمونه جهت پیش‌نمایش' },
    ],
    faqs: [
      {
        question: 'سرویس ۲۶ پارچه برای چند نفر مناسب است؟',
        answer: 'چیدمان استاندارد ۲۶ پارچه شامل ظروف کامل سرو برای ۶ نفر به همراه یک دیس بیضی و یک کاسه سالاد بزرگ است.',
      },
      {
        question: 'آیا امکان خرید تکی بشقاب یا دیس هماهنگ با این طرح وجود دارد؟',
        answer: 'در فروشگاه آرکوپال آنتیک می‌توانید اقلام مکمل را به‌صورت جداگانه استعلام کنید؛ موجودی نمایشی این صفحه صرفاً جهت پیش‌نمایش است.',
      },
    ],
  },
  {
    id: 'arcopal-obsidian-black-19',
    title: 'سرویس غذاخوری اوپال مشکی براق ۱۹ پارچه',
    englishModel: 'Obsidian Opal · 19 PCS',
    brandName: 'Luminarc',
    pieceCountLabel: '۱۹ پارچه (۶ نفره)',
    patternName: 'مشکی ساده مدرن',
    categoryId: 'dinnerware',
    categoryLabel: 'سرویس غذاخوری',
    image: blackOpalImg,
    gallery: [blackOpalImg, blackDinnerPlatesCropImg, blackCupSaucerCropImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'طرح خاص',
    bestSellerRank: 2,
    shortDescription:
      'سرویس مدرن اوپال مشکی یکدست با لعاب براق ضدلک؛ انتخابی متفاوت برای میزهای مینیمال و پذیرایی شبانه.',
    fullDescription:
      'طراحی مشکی خالص با انعکاس ظریف نور، جلوه‌ای لوکس و امروزی به میز غذاخوری می‌دهد. این ست با طراحی مدرن گرد و کاسه‌های عمیق برای سرو انواع غذا، سالاد و نوشیدنی گرم ایده‌آل است.',
    variants: [
      {
        id: 'obs-19-black',
        label: 'مشکی براق · ۱۹ پارچه',
        colorName: 'مشکی براق',
        colorHex: '#18181b',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۹ پارچه (۶ نفره)',
        price: 4950000,
        originalPrice: 5450000,
        stock: 6,
        image: blackOpalImg,
      },
      {
        id: 'obs-26-black',
        label: 'مشکی براق · ۲۶ پارچه',
        colorName: 'مشکی براق',
        colorHex: '#18181b',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۲۶ پارچه (۶ نفره کامل)',
        price: 6200000,
        stock: 4,
        image: blackDinnerPlatesCropImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'اوپال مشکی تمپرشده (نمونه)' },
      { label: 'تعداد پارچه', value: '۱۹ پارچه (۶ پلوخوری، ۶ خورشت‌خوری، ۶ پیش‌دستی، ۱ کاسه بزرگ)' },
      { label: 'فرم ظروف', value: 'گرد کلاسیک مدرن بدون لبه‌ی اضافه' },
      { label: 'مقاومت حرارتی', value: 'مناسب سرو غذای گرم و سرد' },
      { label: 'وضعیت اطلاعات', value: 'مشخصات و قیمت نمونه جهت پیش‌نمایش' },
    ],
    faqs: [
      {
        question: 'آیا روی سطح مشکی براق خط و خش دیده می‌شود؟',
        answer: 'برای حفظ درخشش لعاب اوپال مشکی، استفاده از اسکاج نرم و چیدمان با دستمال جداکننده بین بشقاب‌ها توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'arcopal-bridal-floral-26',
    title: 'سرویس آرکوپال جهیزیه طرح رز آنتیک ۲۶ پارچه',
    englishModel: 'Antique Rose · 26 PCS',
    brandName: 'Arcopal',
    pieceCountLabel: '۲۶ پارچه (۶ نفره)',
    patternName: 'گل رز آنتیک و برگ مریم',
    categoryId: 'bridal',
    categoryLabel: 'سرویس‌های جهیزیه',
    image: floralSetImg,
    gallery: [floralSetImg, floralPlatesCropImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب جهیزیه',
    bestSellerRank: 3,
    shortDescription:
      'نقش‌های ظریف رز زرشکی، صورتی ملایم و برگ‌های سبز روی زمینه سفید دالبری؛ گزینه‌ای ماندگار برای جهیزیه.',
    fullDescription:
      'سرویس طرح رز آنتیک با الهام از طراحی‌های اروپایی، لطافت گل‌های آبرنگی را با استحکام ظروف اوپال ترکیب کرده است. هماهنگی رنگ‌های رز و زرشکی در این ست، آن را به یکی از محبوب‌ترین انتخاب‌های خریداران جهیزیه تبدیل می‌کند.',
    variants: [
      {
        id: 'rose-26-ivory',
        label: 'رز زرشکی · ۲۶ پارچه (۶ نفره)',
        colorName: 'سفید / گل‌رز زرشکی',
        colorHex: '#9d4a60',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۲۶ پارچه (۶ نفره)',
        price: 5890000,
        originalPrice: 6500000,
        stock: 10,
        image: floralSetImg,
      },
      {
        id: 'rose-38-ivory',
        label: 'رز زرشکی · ۳۸ پارچه (پذیرایی کامل)',
        colorName: 'سفید / گل‌رز زرشکی',
        colorHex: '#9d4a60',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۳۸ پارچه (همراه ست کاسه و پیش‌دستی اضافه)',
        price: 8350000,
        stock: 2,
        image: floralPlatesCropImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'آرکوپال اوپال سفید با چاپ مقاوم حرارتی (نمونه)' },
      { label: 'تعداد پارچه', value: '۲۶ پارچه استاندارد (یا نسخه ۳۸ پارچه)' },
      { label: 'پالت رنگی طرح', value: 'رز زرشکی، صورتی پودری و سبز مریم‌گلی' },
      { label: 'کاربرد پیشنهادی', value: 'سرویس جهیزیه و مهمانی‌های رسمی' },
      { label: 'وضعیت اطلاعات', value: 'مشخصات و قیمت نمونه جهت پیش‌نمایش' },
    ],
    faqs: [
      {
        question: 'آیا طرح گل‌دار سرویس در شستشوی مداوم کمرنگ می‌شود؟',
        answer: 'در نمونه ظروف با لعاب پخته‌شده، شستشو با شوینده ملایم و دمای متوسط دوام طرح و رنگ را طولانی‌تر می‌کند.',
      },
    ],
  },
  {
    id: 'arcopal-serving-platter-set',
    title: 'ست دیس بیضی و دو کاسه سرو حاشیه‌برجسته نقره‌ای',
    englishModel: 'Embossed Silver · 3 PCS',
    brandName: 'Pars Opal',
    pieceCountLabel: '۳ پارچه (۱ دیس + ۲ کاسه)',
    patternName: 'نقش برجسته با حاشیه پلاتینی',
    categoryId: 'platters-bowls',
    categoryLabel: 'دیس و کاسه',
    image: servingPlatterImg,
    gallery: [servingPlatterImg, saladBowlSilverCropImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'دیس بیضی سرو غذا همراه با دو کاسه عمیق سالاد و پیش‌غذا، تزئین‌شده با حاشیه برجسته و خط نقره‌ای ظریف.',
    fullDescription:
      'این مجموعه ۳ پارچه تکمیل‌کننده سرویس‌های غذاخوری سفید است و برای سرو سالاد، برنج، خورشت یا اردور روی میز مهمانی بسیار کاربردی خواهد بود.',
    variants: [
      {
        id: 'platter-3-silver',
        label: 'دور نقره‌ای · ست ۳ پارچه',
        colorName: 'سفید / نقره‌ای',
        colorHex: '#a1a1aa',
        optionGroupLabel: 'سایز دیس',
        optionValue: 'دیس ۳۶ سانت + ۲ کاسه ۱۸ و ۱۴ سانت',
        price: 2350000,
        originalPrice: 2700000,
        stock: 9,
        image: servingPlatterImg,
      },
      {
        id: 'platter-3-burgundy',
        label: 'خط زرشکی · ست ۳ پارچه',
        colorName: 'سفید / زرشکی',
        colorHex: '#6f1f38',
        optionGroupLabel: 'سایز دیس',
        optionValue: 'دیس ۳۶ سانت + ۲ کاسه ۱۸ و ۱۴ سانت',
        price: 2290000,
        stock: 6,
        image: ovalPlatterCropImg,
      },
    ],
    specs: [
      { label: 'اقلام مجموعه', value: '۱ عدد دیس بیضی + ۲ عدد کاسه سرو عمیق' },
      { label: 'جنس', value: 'اوپال سفید با نقش برجسته لبه‌دار (نمونه)' },
      { label: 'ابعاد تقریبی دیس', value: '۳۶ × ۲۶ سانتی‌متر' },
      { label: 'نگهداری', value: 'شستشوی دستی برای حفظ درخشش نوار نقره‌ای توصیه می‌شود' },
    ],
    faqs: [
      {
        question: 'آیا این دیس برای سرو غذاهای داغ فر مناسب است؟',
        answer: 'برای سرو غذای گرم کاملاً مناسب است؛ از قرار دادن مستقیم ظروف دارای نوار فلزی داخل مایکروویو خودداری شود.',
      },
    ],
  },
  {
    id: 'arcopal-dessert-hospitality-set',
    title: 'سرویس پذیرایی شیرینی، میوه و دسر طرح هندسی شامپاینی',
    englishModel: 'Champagne Lattice · 10 PCS',
    brandName: 'Bormioli',
    pieceCountLabel: '۱۰ پارچه',
    patternName: 'بافت هندسی شامپاینی',
    categoryId: 'serving',
    categoryLabel: 'ظروف پذیرایی',
    image: teasetBowlsImg,
    gallery: [teasetBowlsImg, footedPastryStandCropImg],
    hasVariants: false,
    isSpecialOffer: true,
    specialBadge: 'ست پذیرایی',
    bestSellerRank: 5,
    shortDescription:
      'مجموعه شیک شامل شیرینی‌خوری پایه‌دار، کاسه میوه، پیش‌دستی‌های لبه‌دار و پیاله‌های کوچک پذیرایی.',
    fullDescription:
      'برای پذیرایی عصرانه و میز دسر، ترکیب یک ظرف پایه‌دار سفید با بافت هندسی بسیار ظریف به رنگ شامپاینی، زیبایی شیرینی، میوه و دسر را دوچندان می‌کند.',
    variants: [
      {
        id: 'hosp-champagne-10',
        label: 'شامپاینی · ۱۰ پارچه',
        colorName: 'سفید / شامپاینی',
        colorHex: '#c8bca9',
        optionGroupLabel: 'ترکیب ست',
        optionValue: '۱ پایه‌دار + ۱ کاسه + ۶ پیش‌دستی + ۲ پیاله',
        price: 3980000,
        originalPrice: 4450000,
        stock: 7,
        image: teasetBowlsImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'اوپال لطیف با لعاب براق (نمونه)' },
      { label: 'تعداد پارچه', value: '۱۰ پارچه پذیرایی' },
      { label: 'طرح و رنگ', value: 'زمینه سفید مرواریدی با حاشیه هندسی شامپاینی' },
      { label: 'مناسب برای', value: 'سرو میوه، کیک، شیرینی و دسر' },
    ],
    faqs: [],
  },
  {
    id: 'arcopal-floral-plates-6',
    title: 'ست ۶ عددی بشقاب و پیش‌دستی طرح رز آنتیک',
    englishModel: 'Antique Rose Plates · 6 PCS',
    brandName: 'Arcopal',
    pieceCountLabel: '۶ عدد',
    patternName: 'گل رز آنتیک',
    categoryId: 'plates',
    categoryLabel: 'بشقاب و پیش‌دستی',
    image: floralPlatesCropImg,
    gallery: [floralPlatesCropImg, floralSetImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'بشقاب‌های دالبری طرح رز مناسب سرو میوه، شیرینی یا تکمیل سرویس غذاخوری ۶ نفره.',
    fullDescription:
      'در صورتی که قصد افزایش تعداد مهمان‌ها یا تکمیل سرویس رز آنتیک خود را دارید، این بسته ۶ عددی انتخابی دقیق و هماهنگ خواهد بود.',
    variants: [
      {
        id: 'fp-6-dessert',
        label: 'پیش‌دستی میوه‌خوری · قطر ۲۰ سانت',
        colorName: 'سفید / گل‌رز زرشکی',
        colorHex: '#9d4a60',
        optionGroupLabel: 'نوع بشقاب',
        optionValue: '۶ عدد پیش‌دستی (۲۰ سانت)',
        price: 1280000,
        stock: 12,
        image: floralPlatesCropImg,
      },
      {
        id: 'fp-6-dinner',
        label: 'بشقاب پلوخوری · قطر ۲۵ سانت',
        colorName: 'سفید / گل‌رز زرشکی',
        colorHex: '#9d4a60',
        optionGroupLabel: 'نوع بشقاب',
        optionValue: '۶ عدد پلوخوری (۲۵ سانت)',
        price: 1650000,
        stock: 8,
        image: floralSetImg,
      },
    ],
    specs: [
      { label: 'تعداد در بسته', value: '۶ عدد هم‌طرح' },
      { label: 'فرم لبه', value: 'دالبری کلاسیک' },
      { label: 'طرح', value: 'گل رز زرشکی و برگ‌های سبز ملایم' },
    ],
    faqs: [],
  },
  {
    id: 'arcopal-oval-platter-burgundy',
    title: 'دیس بیضی سرو حاشیه‌زرشکی لبه موج‌دار',
    englishModel: 'Burgundy Oval Platter',
    brandName: 'Arcopal',
    pieceCountLabel: '۱ عدد (تک)',
    patternName: 'خط زرین زرشکی',
    categoryId: 'platters-bowls',
    categoryLabel: 'دیس و کاسه',
    image: ovalPlatterCropImg,
    gallery: [ovalPlatterCropImg, burgundySetImg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'دیس بیضی سفید با لبه موج‌دار و خط زرشکی هماهنگ با سرویس‌های غذاخوری کلاسیک.',
    fullDescription:
      'ابعاد استاندارد این دیس امکان سرو برنج، کباب یا اردور را با کمترین فضا روی میز فراهم می‌کند و وزن سبک اوپال جابه‌جایی آن را بسیار آسان می‌سازد.',
    variants: [
      {
        id: 'oval-burg-35',
        label: 'سایز بزرگ ۳۵ سانت',
        colorName: 'سفید / زرشکی',
        colorHex: '#6f1f38',
        optionGroupLabel: 'ابعاد',
        optionValue: '۳۵ سانتی‌متر',
        price: 780000,
        originalPrice: 920000,
        stock: 15,
        image: ovalPlatterCropImg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'آرکوپال اوپال سفید (نمونه)' },
      { label: 'ابعاد تقریبی', value: '۳۵ × ۲۵ سانتی‌متر' },
      { label: 'وزن سبک و مقاوم', value: 'بله' },
    ],
    faqs: [],
  },
  {
    id: 'arcopal-black-cup-saucer',
    title: 'ست فنجان، نعلبکی و کاسه اوپال مشکی براق',
    englishModel: 'Noir Cafe & Bowl Set',
    brandName: 'Luminarc',
    pieceCountLabel: '۱۴ پارچه (۶ فنجان + ۶ نعلبکی + ۲ کاسه)',
    patternName: 'مشکی خالص',
    categoryId: 'serving',
    categoryLabel: 'ظروف پذیرایی',
    image: blackCupSaucerCropImg,
    gallery: [blackCupSaucerCropImg, blackOpalImg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ست مدرن سرو چای، قهوه و دسر با لعاب مشکی براق، هماهنگ با سرویس غذاخوری اوپال مشکی.',
    fullDescription:
      'برای تکمیل چیدمان مدرن و یکدست روی میز پذیرایی، این مجموعه فنجان و نعلبکی همراه با دو کاسه عمیق انتخابی خاص و چشمگیر است.',
    variants: [
      {
        id: 'noir-cup-14',
        label: 'مشکی براق · ۱۴ پارچه',
        colorName: 'مشکی براق',
        colorHex: '#18181b',
        optionGroupLabel: 'اقلام',
        optionValue: '۶ فنجان + ۶ نعلبکی + ۲ کاسه',
        price: 2680000,
        stock: 5,
        image: blackCupSaucerCropImg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'اوپال مشکی حرارت‌دیده (نمونه)' },
      { label: 'تعداد پارچه', value: '۱۴ پارچه پذیرایی' },
      { label: 'کاربرد', value: 'سرو قهوه، چای و آجیل یا دسر' },
    ],
    faqs: [],
  },
  {
    id: 'arcopal-footed-cake-stand',
    title: 'شیرینی‌خوری پایه‌دار طرح هندسی شامپاینی',
    englishModel: 'Champagne Cake Stand',
    brandName: 'Bormioli',
    pieceCountLabel: '۱ عدد (تک)',
    patternName: 'بافت هندسی شامپاینی',
    categoryId: 'floral',
    categoryLabel: 'ظروف طرح‌دار و فانتزی',
    image: footedPastryStandCropImg,
    gallery: [footedPastryStandCropImg, teasetBowlsImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ظرف شیرینی و کیک پایه‌دار با حاشیه بافت هندسی لطیف؛ نقطه کانونی میز عصرانه.',
    fullDescription:
      'طراحی متوازن پایه و لبه کمی برگشته باعث می‌شود شیرینی‌ها، ماکارون و کیک‌های خانگی به‌زیبایی روی میز نمایش داده شوند.',
    variants: [
      {
        id: 'cake-stand-champ',
        label: 'سفید / شامپاینی · قطر ۲۴ سانت',
        colorName: 'سفید / شامپاینی',
        colorHex: '#c8bca9',
        optionGroupLabel: 'سایز',
        optionValue: 'قطر ۲۴ سانت · پایه کوتاه',
        price: 1150000,
        originalPrice: 1320000,
        stock: 6,
        image: footedPastryStandCropImg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'اوپال براق (نمونه)' },
      { label: 'قطر صفحه', value: '۲۴ سانتی‌متر' },
      { label: 'طرح لبه', value: 'نقش هندسی شامپاینی ظریف' },
    ],
    faqs: [],
  },
  {
    id: 'arcopal-burgundy-soup-bowls',
    title: 'ست ۶ عددی بشقاب خورشت‌خوری و کاسه حاشیه‌زرشکی',
    englishModel: 'Burgundy Deep Plates · 6 PCS',
    brandName: 'Arcopal',
    pieceCountLabel: '۶ عدد',
    patternName: 'خط زرین زرشکی',
    categoryId: 'plates',
    categoryLabel: 'بشقاب و پیش‌دستی',
    image: burgundySoupBowlsCropImg,
    gallery: [burgundySoupBowlsCropImg, burgundySetImg],
    hasVariants: false,
    shortDescription:
      '۶ عدد بشقاب گود و کاسه مناسب سوپ، خورشت و آش با لبه دالبری و خط زرشکی ظریف.',
    fullDescription:
      'عمق مناسب و وزن متعادل این بشقاب‌ها، آن‌ها را برای مصرف روزمره خانواده و همچنین پذیرایی رسمی بسیار خوش‌دست می‌کند.',
    variants: [
      {
        id: 'burg-deep-6',
        label: 'بشقاب گود خورشت‌خوری · ۶ عدد',
        colorName: 'سفید / زرشکی',
        colorHex: '#6f1f38',
        optionGroupLabel: 'ابعاد',
        optionValue: 'قطر ۲۱ سانتی‌متر',
        price: 1350000,
        stock: 11,
        image: burgundySoupBowlsCropImg,
      },
    ],
    specs: [
      { label: 'تعداد در بسته', value: '۶ عدد' },
      { label: 'قطر تقریبی', value: '۲۱ سانتی‌متر' },
      { label: 'قابلیت روی‌هم‌چینی', value: 'بله (اشغال فضای کم در کابینت)' },
    ],
    faqs: [],
  },
  {
    id: 'arcopal-salad-bowl-silver',
    title: 'کاسه سالاد و سرو عمیق حاشیه‌نقره‌ای',
    englishModel: 'Silver Rim Bowl',
    brandName: 'Pars Opal',
    pieceCountLabel: '۱ عدد (تک)',
    patternName: 'نقش برجسته نقره‌ای',
    categoryId: 'floral',
    categoryLabel: 'ظروف طرح‌دار و فانتزی',
    image: saladBowlSilverCropImg,
    gallery: [saladBowlSilverCropImg, servingPlatterImg],
    hasVariants: false,
    shortDescription:
      'کاسه بزرگ سرو سالاد و پیش‌غذا با حاشیه نقره‌ای ظریف و بدنه اوپال سفید نیمه‌شفاف.',
    fullDescription:
      'ترکیب فرم ساده و نقش‌مایه‌های برجسته ظریف دور بدنه باعث می‌شود این کاسه به‌تنهایی روی میز جلوه ویژه‌ای داشته باشد.',
    variants: [
      {
        id: 'salad-silver-22',
        label: 'قطر ۲۲ سانت · حاشیه‌نقره‌ای',
        colorName: 'سفید / نقره‌ای',
        colorHex: '#a1a1aa',
        optionGroupLabel: 'سایز',
        optionValue: 'قطر ۲۲ سانتی‌متر',
        price: 690000,
        stock: 14,
        image: saladBowlSilverCropImg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'اوپال سفید برجسته (نمونه)' },
      { label: 'قطر تقریبی', value: '۲۲ سانتی‌متر' },
      { label: 'کاربرد', value: 'سالاد، سوپ، میوه یا سرو پیش‌غذا' },
    ],
    faqs: [],
  },
  {
    id: 'arcopal-table-bridal-combo',
    title: 'پک پیشنهادی چیدمان جهیزیه کلاسیک ۳۶ پارچه',
    englishModel: 'Bridal Dining Edit · 36 PCS',
    brandName: 'Arcopal',
    pieceCountLabel: '۳۶ پارچه (سرویس + پذیرایی)',
    patternName: 'خط زرین زرشکی با مکمل نقره‌ای',
    categoryId: 'bridal',
    categoryLabel: 'سرویس‌های جهیزیه',
    image: tableSettingCropImg,
    gallery: [tableSettingCropImg, heroBannerImg, burgundySetImg],
    hasVariants: true,
    shortDescription:
      'ست کامل و هماهنگ مخصوص میز ناهارخوری عروس و داماد شامل سرویس غذاخوری و ظروف سرو مکمل.',
    fullDescription:
      'اگر به دنبال یک چیدمان آماده و هماهنگ از ابتدا هستید، این ترکیب پیشنهادی (نمونه) سرویس حاشیه‌زرشکی را در کنار ظروف پذیرایی هماهنگ گرد هم آورده است.',
    variants: [
      {
        id: 'bridal-36-classic',
        label: 'ترکیب سفید / زرشکی · ۳۶ پارچه',
        colorName: 'سفید / زرشکی',
        colorHex: '#6f1f38',
        optionGroupLabel: 'پک جهیزیه',
        optionValue: '۳۶ پارچه (سرویس ۶ نفره + ظروف سرو)',
        price: 8950000,
        originalPrice: 9800000,
        stock: 4,
        image: tableSettingCropImg,
      },
      {
        id: 'bridal-36-black',
        label: 'ترکیب اوپال مشکی مدرن · ۳۶ پارچه',
        colorName: 'مشکی براق',
        colorHex: '#18181b',
        optionGroupLabel: 'پک جهیزیه',
        optionValue: '۳۶ پارچه (سرویس ۶ نفره + فنجان و نعلبکی)',
        price: 9400000,
        stock: 2,
        image: blackOpalImg,
      },
    ],
    specs: [
      { label: 'مناسب برای', value: 'چیدمان کامل میز ۶ نفره جهیزیه' },
      { label: 'تعداد پارچه', value: '۳۶ پارچه هماهنگ (نمونه)' },
      { label: 'تنوع رنگ', value: 'سفید حاشیه‌زرشکی یا مشکی براق' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
