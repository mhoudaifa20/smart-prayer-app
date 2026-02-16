import { DhikrItem } from './types';

export const API_BASE_QURAN = 'https://api.alquran.cloud/v1';
export const API_BASE_PRAYER = 'https://api.aladhan.com/v1';

export const DEFAULT_DHIKR: DhikrItem[] = [
  {
    id: 'subhanallah',
    title: 'SubhanAllah',
    arabic: 'سُبْحَانَ ٱللَّٰهِ',
    translation: 'Glory be to Allah',
    target: 33,
    count: 0,
  },
  {
    id: 'alhamdulillah',
    title: 'Alhamdulillah',
    arabic: 'ٱلْحَمْدُ لِلَّٰهِ',
    translation: 'Praise be to Allah',
    target: 33,
    count: 0,
  },
  {
    id: 'allahuakbar',
    title: 'Allahu Akbar',
    arabic: 'ٱللَّٰهُ أَكْبَرُ',
    translation: 'Allah is the Greatest',
    target: 34,
    count: 0,
  },
  {
    id: 'salawat',
    title: 'Salawat',
    arabic: 'ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ',
    translation: 'Peace be upon Muhammad',
    target: 100,
    count: 0,
  }
];

// Fallback location (Mecca)
export const DEFAULT_LAT = 21.4225;
export const DEFAULT_LNG = 39.8262;
