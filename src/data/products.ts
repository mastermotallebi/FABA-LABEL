import type { CategoryId } from './categories';

import vestImg from '../assets/images/product_faba_vest_1796886177763.jpg';
import bomberImg from '../assets/images/product_faba_bomber_1796886176973.jpg';
import tshirtImg from '../assets/images/product_faba_tshirt_1796886176012.jpg';
import setImg from '../assets/images/product_faba_set_1796886177739.jpg';
import joggerImg from '../assets/images/product_faba_jogger_1796886178517.jpg';
import dorsSvg from '../assets/images/product_faba_dors.svg';
import cargoJoggerSvg from '../assets/images/product_faba_cargo_jogger.svg';
import ribbedTeeSvg from '../assets/images/product_faba_ribbed_tee.svg';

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
    id: 'faba-puffer-vest',
    title: 'وست پافر کراپ زنانه فابا مدل Oat Quilted',
    englishModel: 'FABA Oat Quilted Vest',
    brandName: 'FABA LABEL',
    categoryId: 'vest-bomber',
    categoryLabel: 'وست و بامبر',
    image: vestImg,
    gallery: [vestImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'قیمت تولیدی',
    bestSellerRank: 1,
    shortDescription:
      'وست پافر لوزی‌دوزی شده با یقه ایستاده، زیپ هم‌رنگ و قواره راحت مناسب لایه‌پوشی روی دورس و تیشرت.',
    fullDescription:
      'این وست نمونه برای نمایش چیدمان پوشاک لایه‌پوش فابا (FABA LABEL) آماده شده است. دوخت لوزی، جیب‌های کناری کاربردی و فرم کراپ استاندارد آن، ست‌کردن سریع با شلوار جاگر و دورس را ساده می‌کند. مشخصات و قیمت این صفحه نمایشی هستند و بر اساس تولیدی قابل ویرایش‌اند.',
    variants: [
      {
        id: 'vest-oat-s1',
        label: 'کرم جودون · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'کرم جودون',
        colorHex: '#d8c5a8',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 1180000,
        originalPrice: 1450000,
        stock: 14,
        image: vestImg,
      },
      {
        id: 'vest-oat-s2',
        label: 'کرم جودون · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'کرم جودون',
        colorHex: '#d8c5a8',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۶)',
        price: 1180000,
        originalPrice: 1450000,
        stock: 9,
        image: vestImg,
      },
      {
        id: 'vest-espresso-s1',
        label: 'مشکی مات · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'مشکی مات',
        colorHex: '#1c1c1e',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 1220000,
        stock: 0,
        image: vestImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'پارچه کتان-میکرو با دوخت لوزی منظم' },
      { label: 'فرم و قواره', value: 'کراپ آزاد با یقه ایستاده و جیب فیلتو' },
      { label: 'بسته شدن', value: 'زیپ کامل هم‌رنگ از یقه تا لبه پایین' },
      { label: 'مناسب برای', value: 'استایل کژوال پاییزی روی دورس و تیشرت' },
      { label: 'وضعیت داده', value: 'اطلاعات نمونه پیش‌نمایش' },
    ],
    faqs: [
      {
        question: 'این وست با چه لباس‌هایی راحت‌تر ست می‌شود؟',
        answer: 'برای استایل روزمره می‌توانید آن را روی دورس نخ‌پنبه یا تیشرت باکسی همراه با شلوار جاگر بپوشید.',
      },
      {
        question: 'آیا سایزهای نمایش‌داده‌شده قطعی هستند؟',
        answer: 'این ارقام و سایزبندی به‌صورت نمونه درج شده‌اند تا هنگام راه‌اندازی نهایی با جدول سایز کارگاه فابا جایگزین شوند.',
      },
    ],
  },
  {
    id: 'faba-nylon-bomber',
    title: 'بامبر جکت اورسایز زنانه فابا مدل Street Slate',
    englishModel: 'FABA Street Slate Bomber',
    brandName: 'FABA LABEL',
    categoryId: 'vest-bomber',
    categoryLabel: 'وست و بامبر',
    image: bomberImg,
    gallery: [bomberImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'بامبر جکت دخترانه و زنانه با برش آزاد، کشباف مچ و کمر، جیب پاکتی و زیپ فلزی مات.',
    fullDescription:
      'مدل Street Slate ترکیبی از برش خیابانی و جزئیات کلاسیک بامبر است؛ جیب زیپ‌دار روی آستین، یقه کشباف و سرشانه افتاده، استایلی مدرن و راحت برای استفاده روزانه می‌سازد.',
    variants: [
      {
        id: 'bomber-charcoal-free',
        label: 'ذغالی مات · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'ذغالی مات',
        colorHex: '#3f444a',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'فری‌سایز (۳۶ تا ۴۴)',
        price: 1690000,
        originalPrice: 1980000,
        stock: 11,
        image: bomberImg,
      },
      {
        id: 'bomber-olive-oversize',
        label: 'زیتونی دودی · اورسایز (۴۰ تا ۴۶)',
        colorName: 'زیتونی دودی',
        colorHex: '#4b5548',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'اورسایز (۴۰ تا ۴۶)',
        price: 1750000,
        stock: 6,
        image: bomberImg,
      },
    ],
    specs: [
      { label: 'مدل دوخت (نمونه)', value: 'بامبر سرشانه افتاده با مچ و لبه کشباف' },
      { label: 'جیب‌ها', value: '۲ جیب دکمه‌دار جلو + ۱ جیب زیپ‌دار آستین' },
      { label: 'سبک پوشش', value: 'اسپرت و استریت‌استایل روزمره' },
      { label: 'وضعیت داده', value: 'مشخصات نمایشی قابل ویرایش' },
    ],
    faqs: [
      {
        question: 'آیا زیر بامبر می‌توان دورس پوشید؟',
        answer: 'بله، قواره آزاد و سرشانه افتاده این مدل طوری در نظر گرفته شده که روی تیشرت یا دورس سبک به‌خوبی بنشیند.',
      },
    ],
  },
  {
    id: 'faba-coord-set',
    title: 'ست دورس و شلوار بگ زنانه فابا مدل Studio Cream',
    englishModel: 'FABA Studio Cream Set',
    brandName: 'FABA LABEL',
    categoryId: 'sets',
    categoryLabel: 'ست لباس',
    image: setImg,
    gallery: [setImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ست دو تکه',
    bestSellerRank: 3,
    shortDescription:
      'ست دو تکه شامل دورس یقه گرد و شلوار کمرکش بنددار در رنگ‌های مینیمال و قیمت تولیدی.',
    fullDescription:
      'ست Studio Cream برای طرفداران استایل یکدست و راحت طراحی شده است. بالاتنه با مچ کشباف و شلوار راسته کمرکش با بند هم‌رنگ، گزینه‌ای آماده برای پیاده‌روی، سفر و استایل روزمره است.',
    variants: [
      {
        id: 'set-cream-s1',
        label: 'کرم سنگی · سایز ۱ (M/L)',
        colorName: 'کرم سنگی',
        colorHex: '#e7decb',
        optionGroupLabel: 'سایزبندی ست',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۲)',
        price: 1580000,
        originalPrice: 1890000,
        stock: 15,
        image: setImg,
      },
      {
        id: 'set-cream-s2',
        label: 'کرم سنگی · سایز ۲ (XL)',
        colorName: 'کرم سنگی',
        colorHex: '#e7decb',
        optionGroupLabel: 'سایزبندی ست',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۶)',
        price: 1580000,
        originalPrice: 1890000,
        stock: 8,
        image: setImg,
      },
      {
        id: 'set-ink-s1',
        label: 'مشکی جوهر · سایز ۱ (M/L)',
        colorName: 'مشکی جوهر',
        colorHex: '#18181b',
        optionGroupLabel: 'سایزبندی ست',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۲)',
        price: 1620000,
        stock: 5,
        image: setImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'دورس یقه گرد + شلوار راسته کمرکش' },
      { label: 'جنس نمونه', value: 'پنبه دورس با لطافت بالا' },
      { label: 'کمر شلوار', value: 'کش‌پهن راحت همراه با بند تنظیم' },
      { label: 'نکته پیش‌نمایش', value: 'موجودی و ابعاد واقعی در نسخه فروشگاه نهایی تکمیل می‌شوند' },
    ],
    faqs: [
      {
        question: 'آیا قطعات ست به‌صورت تک هم قابل استفاده‌اند؟',
        answer: 'بله، دورس را می‌توان با شلوار جین یا جاگر مشکی و شلوار را با تیشرت باکسی ست کرد.',
      },
    ],
  },
  {
    id: 'faba-boxy-tee',
    title: 'تیشرت باکسی نخی زنانه فابا مدل Heavy Cotton',
    englishModel: 'FABA Heavy Boxy Tee',
    brandName: 'FABA LABEL',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت',
    image: tshirtImg,
    gallery: [tshirtImg, ribbedTeeSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'تیشرت قواره باکسی با یقه کشباف ضخیم، آستین آزاد و پارچه نخی خوش‌ایست.',
    fullDescription:
      'تیشرت Heavy Cotton پایه ثابت کمد لباس کژوال است. برش مربع‌شکل (Boxy) و آستین‌های کمی بلندتر، ایستایی مرتب و مدرنی به استایل روزمره یا لایه‌پوشی زیر وست و بامبر می‌دهد.',
    variants: [
      {
        id: 'tee-rose-m',
        label: 'رز چرک · سایز M',
        colorName: 'رز چرک',
        colorHex: '#a36f72',
        optionGroupLabel: 'سایز',
        optionValue: 'M (فری‌فیت ۳۶ تا ۴۰)',
        price: 490000,
        originalPrice: 590000,
        stock: 22,
        image: tshirtImg,
      },
      {
        id: 'tee-rose-l',
        label: 'رز چرک · سایز L',
        colorName: 'رز چرک',
        colorHex: '#a36f72',
        optionGroupLabel: 'سایز',
        optionValue: 'L (اورفیت ۴۲ تا ۴۶)',
        price: 490000,
        originalPrice: 590000,
        stock: 13,
        image: tshirtImg,
      },
      {
        id: 'tee-ivory-m',
        label: 'شیری · سایز M',
        colorName: 'شیری',
        colorHex: '#ece7de',
        optionGroupLabel: 'سایز',
        optionValue: 'M (فری‌فیت ۳۶ تا ۴۰)',
        price: 470000,
        stock: 16,
        image: ribbedTeeSvg,
      },
    ],
    specs: [
      { label: 'قواره', value: 'باکسی (Boxy Fit) با سرشانه آزاد' },
      { label: 'یقه', value: 'گرد با نوار کشباف پهن' },
      { label: 'پارچه (نمونه)', value: 'نخ‌پنبه خنک و تنفس‌پذیر' },
    ],
    faqs: [
      {
        question: 'دمای مناسب شست‌وشوی تیشرت‌های نخی چقدر است؟',
        answer: 'برای حفظ رنگ و فرم یقه، شست‌وشو با آب سرد (حداکثر ۳۰ درجه) و به‌صورت پشت‌ورو پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'faba-fleece-jogger',
    title: 'شلوار جاگر دورس زنانه فابا مدل Ink Relaxed',
    englishModel: 'FABA Ink Relaxed Jogger',
    brandName: 'FABA LABEL',
    categoryId: 'joggers',
    categoryLabel: 'شلوار جاگر',
    image: joggerImg,
    gallery: [joggerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'شلوار جاگر فاق‌بلند با مچ کشباف، جیب‌های کناری عمیق و کمرکش بنددار.',
    fullDescription:
      'جاگر Ink Relaxed با فرم راحت در ران و جمع‌شدن ظریف در مچ پا، برای ترکیب با کتانی روزمره، تیشرت باکسی و بامبر جکت طراحی شده است.',
    variants: [
      {
        id: 'jogger-black-m',
        label: 'مشکی جوهر · سایز M',
        colorName: 'مشکی جوهر',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'M (مناسب ۳۶ تا ۴۰)',
        price: 780000,
        originalPrice: 920000,
        stock: 18,
        image: joggerImg,
      },
      {
        id: 'jogger-black-l',
        label: 'مشکی جوهر · سایز L',
        colorName: 'مشکی جوهر',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'L (مناسب ۴۰ تا ۴۴)',
        price: 780000,
        originalPrice: 920000,
        stock: 10,
        image: joggerImg,
      },
      {
        id: 'jogger-slate-xl',
        label: 'طوسی دودی · سایز XL',
        colorName: 'طوسی دودی',
        colorHex: '#52525b',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'XL (مناسب ۴۴ تا ۴۸)',
        price: 820000,
        stock: 6,
        image: joggerImg,
      },
    ],
    specs: [
      { label: 'فاق', value: 'بلند و استاندارد' },
      { label: 'دمپا', value: 'کشباف جمع‌شونده روی مچ' },
      { label: 'جیب', value: 'دو جیب جانبی کاربردی' },
      { label: 'وضعیت داده', value: 'مشخصات نمایشی نمونه' },
    ],
    faqs: [
      {
        question: 'آیا کمر شلوار قابلیت تنظیم دارد؟',
        answer: 'بله، علاوه بر کش پهن کمر، بند تنظیم جلو برای فیکس شدن راحت در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'faba-dors-crew',
    title: 'دورس نخ‌پنبه دخترانه فابا مدل Essential Crew',
    englishModel: 'FABA Essential Dors',
    brandName: 'FABA LABEL',
    categoryId: 'sweatshirts',
    categoryLabel: 'دورس و هودی',
    image: dorsSvg,
    gallery: [dorsSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'دورس یقه گرد روزمره با رگالان‌دوزی تمیز، سرآستین کشباف و ایستایی نرم.',
    fullDescription:
      'مدل Essential Dors یکی از پرکاربردترین آیتم‌های پاییزی و بهاره فابا است که هم به‌تنهایی با جاگر و هم زیر وست پافر ظاهر آراسته و اسپرت ایجاد می‌کند.',
    variants: [
      {
        id: 'dors-berry-free',
        label: 'زرشکی تیره · فری‌سایز',
        colorName: 'زرشکی تیره',
        colorHex: '#8c2d46',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۴)',
        price: 840000,
        originalPrice: 990000,
        stock: 12,
        image: dorsSvg,
      },
      {
        id: 'dors-oat-free',
        label: 'کرم روشن · فری‌سایز',
        colorName: 'کرم روشن',
        colorHex: '#e7decb',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۴)',
        price: 840000,
        stock: 7,
        image: dorsSvg,
      },
    ],
    specs: [
      { label: 'نوع یقه', value: 'گرد کشباف' },
      { label: 'برش', value: 'کژوال آزاد مناسب استفاده روزانه' },
      { label: 'وضعیت داده', value: 'اطلاعات نمونه پیش‌نمایش' },
    ],
    faqs: [
      {
        question: 'آیا دورس داخل کرک دارد؟',
        answer: 'جزئیات ضخامت (دونخ یا سه‌نخ توکرک) بر اساس موجودی هر سری تولیدی در نسخه نهایی ثبت می‌شود.',
      },
    ],
  },
  {
    id: 'faba-cargo-jogger',
    title: 'شلوار جاگر کارگو جیب‌دار فابا مدل Urban Cargo',
    englishModel: 'FABA Urban Cargo Jogger',
    brandName: 'FABA LABEL',
    categoryId: 'joggers',
    categoryLabel: 'شلوار جاگر',
    image: cargoJoggerSvg,
    gallery: [cargoJoggerSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'جاگر کارگو زیتونی با جیب‌های بغل پاکتی، کمر کشی بنددار و مچ اسپرت.',
    fullDescription:
      'Urban Cargo برای علاقه‌مندان به استایل خیابانی و ماجراجویانه طراحی شده و با تیشرت سفید یا مشکی باکسی به‌سرعت ست می‌شود.',
    variants: [
      {
        id: 'cargo-olive-std',
        label: 'زیتونی سنگی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'زیتونی سنگی',
        colorHex: '#4a5248',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 890000,
        originalPrice: 1050000,
        stock: 15,
        image: cargoJoggerSvg,
      },
    ],
    specs: [
      { label: 'تعداد جیب', value: '۴ جیب (۲ جیب جلو + ۲ جیب بغل کارگو)' },
      { label: 'فرم دمپا', value: 'کشباف اسپرت' },
      { label: 'وضعیت داده', value: 'مشخصات نمایشی نمونه' },
    ],
    faqs: [],
  },
  {
    id: 'faba-everyday-rib-tee',
    title: 'تیشرت کژوال یقه گرد فابا مدل Everyday Rib',
    englishModel: 'FABA Everyday Rib Tee',
    brandName: 'FABA LABEL',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت',
    image: ribbedTeeSvg,
    gallery: [ribbedTeeSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'تیشرت روزمره با بافت راه‌راه ظریف کبریتی، مناسب لایه‌پوشی زیر بامبر و وست.',
    fullDescription:
      'مدل Everyday Rib با رنگ شیری خنثی و تن‌خور مرتب، گزینه‌ای ساده و مقرون‌به‌صرفه برای ست‌کردن با تمام شلوارهای جاگر و وست‌های فابا است.',
    variants: [
      {
        id: 'rib-tee-ivory',
        label: 'شیری طبیعی · فری‌سایز',
        colorName: 'شیری طبیعی',
        colorHex: '#efece6',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 420000,
        stock: 26,
        image: ribbedTeeSvg,
      },
    ],
    specs: [
      { label: 'بافت', value: 'راه‌راه ظریف روزمره (نمونه)' },
      { label: 'رنگ', value: 'شیری خنثی' },
      { label: 'مناسب برای', value: 'زیر وست، بامبر و استفاده چهارفصل' },
    ],
    faqs: [],
  },
  {
    id: 'faba-sport-set',
    title: 'ست ورزشی و روزمره دو تکه فابا مدل Motion Fit',
    englishModel: 'FABA Motion Fit Set',
    brandName: 'FABA LABEL',
    categoryId: 'sets',
    categoryLabel: 'ست لباس',
    image: setImg,
    gallery: [setImg, joggerImg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'ست دو تکه اسپرت برای باشگاه، پیاده‌روی و استفاده روزانه با قیمت تولیدی.',
    fullDescription:
      'ست Motion Fit ترکیبی از آزادی حرکت و فرم شیک را در دو رنگ کاربردی ارائه می‌دهد و امکان انتخاب سریع سایز را در صفحه کالا فراهم می‌کند.',
    variants: [
      {
        id: 'motion-oat-s1',
        label: 'کرم روشن · سایز ۱',
        colorName: 'کرم روشن',
        colorHex: '#e7decb',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 1490000,
        stock: 9,
        image: setImg,
      },
      {
        id: 'motion-black-s2',
        label: 'مشکی · سایز ۲',
        colorName: 'مشکی',
        colorHex: '#18181b',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'سایز ۲ (۴۲ تا ۴۶)',
        price: 1490000,
        stock: 5,
        image: joggerImg,
      },
    ],
    specs: [
      { label: 'نوع ست', value: 'دو تکه اسپرت و کژوال' },
      { label: 'وضعیت داده', value: 'اطلاعات نمونه پیش‌نمایش' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
