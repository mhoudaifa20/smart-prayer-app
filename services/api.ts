import { API_BASE_QURAN, API_BASE_PRAYER } from '../constants';
import { Surah, PrayerData } from '../types';

export const fetchSurahList = async (): Promise<Surah[]> => {
  try {
    const response = await fetch(`${API_BASE_QURAN}/surah`);
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Failed to fetch surah list", error);
    return [];
  }
};

export const fetchSurahDetails = async (number: number) => {
  try {
    // Fetching Arabic text and English translation in parallel usually, 
    // but for simplicity we fetch Arabic first then English edition 'en.asad'
    const arabicRes = await fetch(`${API_BASE_QURAN}/surah/${number}`);
    const translationRes = await fetch(`${API_BASE_QURAN}/surah/${number}/en.sahih`);
    
    const arabicData = await arabicRes.json();
    const transData = await translationRes.json();

    return {
      arabic: arabicData.data,
      translation: transData.data
    };
  } catch (error) {
    console.error("Failed to fetch surah details", error);
    return null;
  }
};

export const fetchPrayerTimes = async (lat: number, lng: number): Promise<PrayerData | null> => {
  try {
    // Get current timestamp
    const date = Math.floor(Date.now() / 1000);
    const response = await fetch(`${API_BASE_PRAYER}/timings/${date}?latitude=${lat}&longitude=${lng}&method=2`);
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Failed to fetch prayer times", error);
    return null;
  }
};
