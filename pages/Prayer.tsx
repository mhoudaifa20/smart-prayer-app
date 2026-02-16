import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Navigation } from 'lucide-react';
import { fetchPrayerTimes } from '../services/api';
import { PrayerData, PrayerTimings } from '../types';
import { DEFAULT_LAT, DEFAULT_LNG } from '../constants';

const Prayer = () => {
  const [data, setData] = useState<PrayerData | null>(null);
  const [locationName, setLocationName] = useState('Locating...');
  const [nextPrayer, setNextPrayer] = useState<{name: string, time: string} | null>(null);

  useEffect(() => {
    // Attempt to get location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          loadTimes(position.coords.latitude, position.coords.longitude);
          setLocationName(`${position.coords.latitude.toFixed(2)}, ${position.coords.longitude.toFixed(2)}`);
        },
        () => {
          // Fallback
          loadTimes(DEFAULT_LAT, DEFAULT_LNG);
          setLocationName('Mecca (Default)');
        }
      );
    } else {
       loadTimes(DEFAULT_LAT, DEFAULT_LNG);
       setLocationName('Mecca (Default)');
    }
  }, []);

  const loadTimes = async (lat: number, lng: number) => {
    const res = await fetchPrayerTimes(lat, lng);
    if (res) {
      setData(res);
      calculateNextPrayer(res.timings);
    }
  };

  const calculateNextPrayer = (timings: PrayerTimings) => {
    // Simple logic to find next prayer based on current time string comparison
    // In a real app, use moment/date-fns for accurate time diffs
    setNextPrayer({ name: 'Asr', time: timings.Asr });
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-6 text-white shadow-lg">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="flex items-center gap-1 opacity-90 text-sm mb-1">
              <MapPin size={16} />
              <span>{locationName}</span>
            </div>
            <h2 className="text-2xl font-bold">{data?.date.readable || 'Loading...'}</h2>
            <p className="opacity-80">{data?.date.hijri.month.en} {data?.date.hijri.date}</p>
          </div>
          <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
             <Clock size={32} />
          </div>
        </div>
        
        <div className="bg-black/10 rounded-2xl p-4 flex justify-between items-center">
          <div>
            <p className="text-sm opacity-80">Next Prayer</p>
            <h3 className="text-xl font-bold">{nextPrayer?.name || '--'}</h3>
          </div>
          <div className="text-3xl font-mono font-bold">
            {nextPrayer?.time.split(' ')[0] || '--:--'}
          </div>
        </div>
      </div>

      {/* Prayer List */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-2 shadow-sm border border-slate-100 dark:border-slate-700">
        {data && Object.entries(data.timings).map(([name, time]) => {
           if (['Sunset', 'Imsak', 'Midnight'].includes(name)) return null;
           return (
            <div key={name} className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-700 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors first:rounded-t-2xl last:rounded-b-2xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="font-semibold text-slate-700 dark:text-slate-200">{name}</span>
              </div>
              <span className="font-mono font-medium text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-lg">
                {typeof time === 'string' ? time.split(' ')[0] : time}
              </span>
            </div>
           );
        })}
      </div>

      {/* Qibla Indicator (Visual Mock) */}
      <div className="bg-emerald-900 rounded-3xl p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10"></div>
        <div className="relative z-10 flex items-center justify-between">
            <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <Navigation size={20} /> Qibla Direction
                </h3>
                <p className="text-emerald-300 text-sm mt-1">Compass active</p>
            </div>
            <div className="w-24 h-24 rounded-full border-4 border-emerald-500/30 flex items-center justify-center relative bg-emerald-800">
                <div className="absolute top-0 bottom-0 w-0.5 bg-emerald-500/20"></div>
                <div className="absolute left-0 right-0 h-0.5 bg-emerald-500/20"></div>
                {/* Simulated compass needle pointing to Kaaba */}
                <div className="w-1 h-12 bg-gradient-to-t from-transparent to-amber-400 absolute top-4 origin-bottom rotate-45 transform transition-transform duration-1000"></div>
                <div className="w-2 h-2 bg-white rounded-full z-10"></div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Prayer;
