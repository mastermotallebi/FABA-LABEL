import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'vest'
  | 'bomber'
  | 'set'
  | 'tshirt'
  | 'jogger'
  | 'dors'
  | 'price'
  | 'ruler';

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
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-vest',
    title: 'وست پافر',
    icon: 'vest',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'وست پافر کراپ مدل Oat Quilted',
        caption: 'دوخت لوزی ظریف و یقه ایستاده؛ مناسب ست کردن روی دورس و تیشرت باکسی.',
        accentLabel: 'لایه‌پوشی ترند',
        targetProductId: 'faba-puffer-vest',
        gradientClass: 'from-[#141416] via-[#2b1f23] to-[#141416]',
      },
      {
        id: 'st-1-2',
        headline: 'عرضه به قیمت تولیدی با تنوع سایز',
        caption: 'بررسی رنگ‌بندی و موجودی نمونه در صفحه محصول پیش از افزودن به سبد خرید.',
        accentLabel: 'قیمت تولیدی',
        targetProductId: 'faba-puffer-vest',
        gradientClass: 'from-[#141416] via-[#3a222b] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-bomber',
    title: 'بامبر جکت',
    icon: 'bomber',
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'بامبر اورسایز Street Slate',
        caption: 'برش آزاد خیابانی با جیب آستین و مچ کشباف برای استایل اسپرت روزمره.',
        accentLabel: 'استریت استایل',
        targetProductId: 'faba-nylon-bomber',
        gradientClass: 'from-[#18181b] via-[#27272a] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-set',
    title: 'ست لباس',
    icon: 'set',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ست دو تکه Studio Cream',
        caption: 'دورس یقه گرد همراه با شلوار بگ کمرکش؛ استایل آماده برای هر روز.',
        accentLabel: 'ست کامل',
        targetProductId: 'faba-coord-set',
        gradientClass: 'from-[#1f1b18] via-[#332924] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-tshirt',
    title: 'تیشرت باکسی',
    icon: 'tshirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'تیشرت نخی Heavy Cotton',
        caption: 'قواره باکسی استاندارد و رنگ‌های کاربردی برای کمد لباس کژوال.',
        accentLabel: 'بیسیک کژوال',
        targetProductId: 'faba-boxy-tee',
        gradientClass: 'from-[#2a1a1f] via-[#4a2531] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-jogger',
    title: 'شلوار جاگر',
    icon: 'jogger',
    slides: [
      {
        id: 'st-5-1',
        headline: 'جاگر فاق‌بلند Ink Relaxed',
        caption: 'راحتی کامل در حرکت با مچ کشباف و جیب‌های کناری کاربردی.',
        accentLabel: 'اسپرت و راحت',
        targetProductId: 'faba-fleece-jogger',
        gradientClass: 'from-[#141416] via-[#242429] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-dors',
    title: 'دورس نخ‌پنبه',
    icon: 'dors',
    slides: [
      {
        id: 'st-6-1',
        headline: 'دورس Essential Crew فابا',
        caption: 'گزینه‌ای گرم و سبک برای پاییز و بهار با دوخت تمیز تولیدی.',
        accentLabel: 'کالکشن روزمره',
        targetProductId: 'faba-dors-crew',
        gradientClass: 'from-[#2c151d] via-[#4c1d2d] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-cargo',
    title: 'جاگر کارگو',
    icon: 'price',
    slides: [
      {
        id: 'st-7-1',
        headline: 'استایل خیابانی با جاگر کارگو',
        caption: 'شلوار جیب‌دار زیتونی سنگی با امکان افزودن سریع به سبد خرید.',
        accentLabel: 'قیمت تولیدی',
        targetProductId: 'faba-cargo-jogger',
        gradientClass: 'from-[#19201a] via-[#2c352d] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-ribbed',
    title: 'بیسیک کژوال',
    icon: 'ruler',
    slides: [
      {
        id: 'st-8-1',
        headline: 'لایه پایه برای هر استایل',
        caption: 'تیشرت Everyday Rib شیری برای پوشیدن زیر بامبر جکت و وست پافر.',
        accentLabel: 'ست‌سازی آسان',
        targetProductId: 'faba-everyday-rib-tee',
        gradientClass: 'from-[#1f1f23] via-[#34343b] to-[#141416]',
      },
    ],
  },
];
