import type { CategoryId } from './categories';

import heroLookbookImg from '../assets/images/hero_faba_streetwear_1796886177883.jpg';
import vestImg from '../assets/images/product_faba_vest_1796886177763.jpg';
import bomberImg from '../assets/images/product_faba_bomber_1796886176973.jpg';
import tshirtImg from '../assets/images/product_faba_tshirt_1796886176012.jpg';
import setImg from '../assets/images/product_faba_set_1796886177739.jpg';
import joggerImg from '../assets/images/product_faba_jogger_1796886178517.jpg';
import dorsSvg from '../assets/images/product_faba_dors.svg';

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

export interface StylePillar {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-lookbook',
    eyebrow: 'کالکشن اسپرت و کژوال فابا',
    title: 'استایل روز، به قیمت تولیدی',
    subtitle:
      'انواع وست، بامبر، تیشرت باکسی، ست لباس، شلوار جاگر و دورس زنانه و دخترانه با برش‌های ترند روز',
    ctaLabel: 'مشاهده بامبر و وست',
    targetProductId: 'faba-nylon-bomber',
    image: heroLookbookImg,
    gradientBg: 'from-[#141416] via-[#22191d] to-[#141416]',
  },
  {
    id: 'slide-vest',
    eyebrow: 'لایه‌پوشی سبک و شیک',
    title: 'وست‌های پافر کراپ فابا',
    subtitle: 'دوخت لوزی تمیز و رنگ‌های خنثی برای ساخت استایل‌های روزمره و دانشگاهی با هزینه مناسب',
    ctaLabel: 'بررسی وست پافر',
    targetProductId: 'faba-puffer-vest',
    image: vestImg,
    gradientBg: 'from-[#141416] via-[#2b1f23] to-[#1f1f24]',
  },
  {
    id: 'slide-sets',
    eyebrow: 'راحتی در کنار فرم مرتب',
    title: 'ست‌های دورس و جاگر فابا',
    subtitle: 'ست‌های آماده دو تکه و شلوارهای جاگر فاق‌بلند مناسب استایل اسپرت، سفر و روزمره',
    ctaLabel: 'مشاهده ست‌های لباس',
    targetCategory: 'sets',
    image: setImg,
    gradientBg: 'from-[#141416] via-[#361b23] to-[#141416]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-vest-bomber',
    tag: 'لایه‌پوشی ترند',
    title: 'وست پافر و بامبر جکت',
    subtitle: 'برش آزاد و استایل شهری',
    categoryId: 'vest-bomber',
    image: bomberImg,
    surfaceGradient: 'from-[#141416] via-[#252529] to-[#3a1f28]',
  },
  {
    id: 'quad-sets',
    tag: 'پرفروش‌ترین ست‌ها',
    title: 'ست لباس دو تکه',
    subtitle: 'هماهنگ، شیک و راحت',
    categoryId: 'sets',
    image: setImg,
    surfaceGradient: 'from-[#1c1917] via-[#292524] to-[#4a202d]',
  },
  {
    id: 'quad-tshirts',
    tag: 'استایل روزمره',
    title: 'تیشرت‌های باکسی نخی',
    subtitle: 'تن‌خور آزاد و خوش‌فرم',
    categoryId: 'tshirts',
    image: tshirtImg,
    surfaceGradient: 'from-[#18181b] via-[#2e1e24] to-[#1f1f23]',
  },
  {
    id: 'quad-joggers',
    tag: 'اسپرت و کژوال',
    title: 'شلوار جاگر و دورس',
    subtitle: 'آزادی حرکت با قیمت تولیدی',
    categoryId: 'joggers',
    image: joggerImg,
    surfaceGradient: 'from-[#141416] via-[#202024] to-[#2e2428]',
  },
];

export const FABA_STYLE_PILLARS_ROW_1: StylePillar[] = [
  { id: 'p-street', name: 'Street Casual', subtitle: 'استایل خیابانی روزمره' },
  { id: 'p-factory', name: 'Direct Price', subtitle: 'عرضه مستقیم به قیمت تولیدی' },
  { id: 'p-boxy', name: 'Boxy & Oversize', subtitle: 'قواره‌های آزاد و ترند روز' },
  { id: 'p-coord', name: 'Co-ord Sets', subtitle: 'ست‌های آماده دو تکه' },
  { id: 'p-cotton', name: 'Soft Cotton', subtitle: 'پارچه‌های نخی و دورس باکیفیت' },
  { id: 'p-layer', name: 'Layering Edit', subtitle: 'ترکیب وست، بامبر و تیشرت' },
];

export const FABA_STYLE_PILLARS_ROW_2: StylePillar[] = [
  { id: 'p-sporty', name: 'Sporty Chic', subtitle: 'پوشاک اسپرت زنانه و دخترانه' },
  { id: 'p-jogger', name: 'Relaxed Fit', subtitle: 'شلوارهای جاگر فاق‌بلند' },
  { id: 'p-daily', name: 'Everyday Wear', subtitle: 'مناسب دانشگاه، سفر و کافه' },
  { id: 'p-palette', name: 'Neutral Palette', subtitle: 'رنگ‌بندی مینیمال و ست‌پذیر' },
  { id: 'p-faba', name: 'FABA LABEL', subtitle: 'استایل روز با هزینه مناسب' },
  { id: 'p-dors', name: 'Fleece Dors', subtitle: 'دورس‌های پاییزی خوش‌دوخت' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-outerwear',
    title: 'وست پافر و بامبر جکت‌های ترند',
    subtitle: 'لایه رویی جذاب برای تکمیل استایل اسپرت و کژوال',
    categoryId: 'vest-bomber',
    image: vestImg,
  },
  {
    id: 'spot-dors-jogger',
    title: 'دورس‌های نخ‌پنبه و ست‌های راحت',
    subtitle: 'انتخابی کاربردی برای استایل روزمره به قیمت تولیدی',
    categoryId: 'sweatshirts',
    image: dorsSvg,
  },
];
