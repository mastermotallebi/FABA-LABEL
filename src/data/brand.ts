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

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'faba-label',
  persianName: 'فابا',
  latinName: 'FABA LABEL',
  domainTitle: 'پوشاک زنانه و دخترانه به قیمت تولیدی',
  slogan: 'استایل روز، مستقیم از تولیدی',
  description:
    'پیش‌نمایش فروشگاه اینترنتی فابا (FABA LABEL) برای عرضه آنلاین پوشاک زنانه و دخترانه شامل وست، بامبر، تیشرت، ست لباس، شلوار جاگر و دورس با تمرکز بر استایل اسپرت، کژوال و روزمره به قیمت تولیدی.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه فابا؛ محصولات، قیمت‌ها، موجودی و شرایط خرید نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/713324890_18100838509866738_3741277110637820891_n_8c3cf1e0.jpg`,
  palette: {
    primary: '#b83b58',
    primaryHover: '#9b2d47',
    primarySoft: 'rgba(184, 59, 88, 0.1)',
    secondary: '#2d6a4f',
    background: '#f7f7f8',
    surface: '#ffffff',
    surfaceAlt: '#efeff2',
    text: '#141416',
    muted: '#636369',
    border: '#e4e4e7',
    dark: '#141416',
    darkElevated: '#202024',
  },
  searchKeywords: [
    'وست پافر',
    'بامبر جکت',
    'تیشرت باکسی',
    'ست لباس اسپرت',
    'شلوار جاگر',
    'دورس نخ‌پنبه',
  ],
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
