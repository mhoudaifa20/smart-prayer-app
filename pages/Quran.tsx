import React, { useState, useEffect } from 'react';
import { Search, ChevronRight, PlayCircle, Book } from 'lucide-react';
import { fetchSurahList, fetchSurahDetails } from '../services/api';
import { Surah, Ayah } from '../types';

const Quran = () => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSurah, setSelectedSurah] = useState<number | null>(null);

  useEffect(() => {
    fetchSurahList().then(data => {
      setSurahs(data);
      setLoading(false);
    });
  }, []);

  const filteredSurahs = surahs.filter(s =>
    s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.name.includes(searchQuery)
  );

  if (selectedSurah) {
    return <SurahReader surahNumber={selectedSurah} onBack={() => setSelectedSurah(null)} />;
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="Search Surah..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
        </div>
      ) : (
        <div className="grid gap-3">
          {filteredSurahs.map((surah) => (
            <button
              key={surah.number}
              onClick={() => setSelectedSurah(surah.number)}
              className="flex items-center p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all text-left group"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                {surah.number}
              </div>
              <div className="ml-4 flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 transition-colors">
                    {surah.englishName}
                  </h3>
                  <span className="font-arabic text-xl text-emerald-800 dark:text-emerald-400">{surah.name}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {surah.englishNameTranslation} • {surah.numberOfAyahs} Ayahs
                </p>
              </div>
              <ChevronRight className="ml-2 text-slate-300 group-hover:text-emerald-500" size={20} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const SurahReader = ({ surahNumber, onBack }: { surahNumber: number; onBack: () => void }) => {
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [info, setInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSurahDetails(surahNumber).then(data => {
      if (data) {
        setInfo(data.arabic);
        const merged = data.arabic.ayahs.map((ayah: any, idx: number) => ({
          ...ayah,
          translation: data.translation.ayahs[idx].text
        }));
        setAyahs(merged);
      }
      setLoading(false);
    });
  }, [surahNumber]);

  return (
    <div className="animate-in slide-in-from-right duration-300">
      <button onClick={onBack} className="mb-4 flex items-center text-slate-500 hover:text-emerald-600">
        <ChevronRight className="rotate-180 mr-1" size={20} /> Back to Surahs
      </button>

      {loading ? (
        <div className="space-y-4">
            {[1,2,3].map(i => <div key={i} className="h-32 bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse"/>)}
        </div>
      ) : (
        <>
          <div className="text-center mb-8 p-6 bg-gradient-to-br from-emerald-600 to-teal-800 rounded-3xl text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10 font-arabic text-9xl">۞</div>
            <h2 className="text-3xl font-bold mb-2">{info?.englishName}</h2>
            <h1 className="text-4xl font-arabic mb-4">{info?.name}</h1>
            <div className="flex justify-center gap-4 text-sm opacity-90">
              <span className="bg-white/20 px-3 py-1 rounded-full">{info?.revelationType}</span>
              <span className="bg-white/20 px-3 py-1 rounded-full">{info?.numberOfAyahs} Ayahs</span>
            </div>
          </div>

          <div className="space-y-6">
             {/* Bismillah for all Surahs except Tawbah (9) */}
            {surahNumber !== 9 && (
               <div className="text-center py-6 font-arabic text-3xl text-emerald-800 dark:text-emerald-400">
                 بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
               </div>
            )}

            {ayahs.map((ayah) => (
              <div key={ayah.number} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border-b border-slate-100 dark:border-slate-800 last:border-0">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs text-slate-500">
                    {ayah.numberInSurah}
                  </div>
                  <div className="flex gap-2">
                    <button className="text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 p-2 rounded-full">
                       <PlayCircle size={20} />
                    </button>
                    <button className="text-slate-400 hover:text-amber-500 p-2 rounded-full">
                       <Book size={20} />
                    </button>
                  </div>
                </div>
                <p className="text-right font-arabic text-3xl leading-loose text-slate-800 dark:text-slate-200 mb-4 dir-rtl" dir="rtl">
                  {ayah.text}
                </p>
                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                  {ayah.translation}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Quran;
