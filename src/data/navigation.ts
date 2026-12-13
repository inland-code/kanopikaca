import type { UiKey } from '@/i18n/ui';

/** Menu utama; item merujuk translationKey supaya URL otomatis sesuai bahasa. Beranda lewat logo. */
export type NavItem = {
  key: string;
  /** Nama ikon dari src/components/icons/Icon.astro */
  icon: string;
  label: UiKey | { id: string; en: string };
  children?: {
    group: { id: string; en: string };
    groupKey: string;
    icon: string;
    items: { key: string; icon: string; label: { id: string; en: string } }[];
  }[];
};

export const mainNav: NavItem[] = [
  { key: 'service-home', icon: 'home', label: { id: 'Kanopi Rumah', en: 'Homes' } },
  { key: 'service-carport', icon: 'car', label: { id: 'Carport', en: 'Carports' } },
  { key: 'service-commercial', icon: 'store', label: { id: 'Ruko & Gedung', en: 'Shophouses' } },
  { key: 'service-balcony-mezzanine', icon: 'hammer', label: { id: 'Balkon & Mezzanine', en: 'Balcony & Mezzanine' } },
  { key: 'articles', icon: 'news', label: 'nav.articles' },
  { key: 'about', icon: 'info', label: { id: 'Tentang', en: 'About' } },
  { key: 'contact', icon: 'phone', label: 'nav.contact' },
];
