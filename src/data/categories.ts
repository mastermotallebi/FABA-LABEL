export type CategoryId =
  | 'all'
  | 'vest-bomber'
  | 'sets'
  | 'sweatshirts'
  | 'tshirts'
  | 'joggers';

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
    description: 'نمایش تمام پوشاک زنانه و دخترانه فابا به قیمت تولیدی',
  },
  {
    id: 'vest-bomber',
    title: 'وست و بامبر',
    shortTitle: 'وست و بامبر',
    description: 'وست‌های پافر، بامبر جکت‌های اورسایز و لایه‌پوش‌های ترند روز',
  },
  {
    id: 'sets',
    title: 'ست لباس',
    shortTitle: 'ست لباس',
    description: 'ست‌های دو تکه اسپرت و کژوال برای استایل راحت روزمره',
  },
  {
    id: 'sweatshirts',
    title: 'دورس و هودی',
    shortTitle: 'دورس',
    description: 'دورس‌های نخ‌پنبه با دوخت تمیز و قواره آزاد',
  },
  {
    id: 'tshirts',
    title: 'تیشرت',
    shortTitle: 'تیشرت',
    description: 'تیشرت‌های باکسی، کژوال و روزمره با پارچه‌های تنفس‌پذیر',
  },
  {
    id: 'joggers',
    title: 'شلوار جاگر',
    shortTitle: 'جاگر',
    description: 'شلوارهای جاگر دورس و کارگو مناسب استایل اسپرت و خیابانی',
  },
];
