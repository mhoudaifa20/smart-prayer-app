import React, { useState } from 'react';
import { RotateCcw, CheckCircle2 } from 'lucide-react';
import { DEFAULT_DHIKR } from '../constants';
import { DhikrItem } from '../types';

const Azkar = () => {
  const [items, setItems] = useState<DhikrItem[]>(DEFAULT_DHIKR);
  const [activeTab, setActiveTab] = useState<'morning' | 'evening' | 'counter'>('counter');

  const handleIncrement = (id: string) => {
    setItems(items.map(item => {
      if (item.id === id) {
        // Vibrate on mobile if supported
        if (navigator.vibrate) navigator.vibrate(50);
        return { ...item, count: item.count + 1 };
      }
      return item;
    }));
  };

  const handleReset = (id: string) => {
    setItems(items.map(item => item.id === id ? { ...item, count: 0 } : item));
  };

  return (
    <div className="space-y-6">
      <div className="flex p-1 bg-slate-200 dark:bg-slate-800 rounded-xl">
        {['counter', 'morning', 'evening'].map(tab => (
           <button
             key={tab}
             onClick={() => setActiveTab(tab as any)}
             className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
               activeTab === tab
               ? 'bg-white dark:bg-slate-700 text-emerald-600 shadow-sm'
               : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
             }`}
           >
             {tab}
           </button>
        ))}
      </div>

      <div className="grid gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 relative overflow-hidden">
            {/* Progress Bar Background */}
            <div 
              className="absolute bottom-0 left-0 h-1.5 bg-emerald-500 transition-all duration-300" 
              style={{ width: `${Math.min((item.count / item.target) * 100, 100)}%` }}
            />
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.translation}</p>
              </div>
              <div className="text-right">
                <span className="block text-2xl font-bold font-arabic text-emerald-800 dark:text-emerald-400">
                  {item.arabic}
                </span>
              </div>
            </div>

            <div className="flex items-end justify-between mt-6">
               <div className="flex gap-2">
                 <button 
                   onClick={() => handleReset(item.id)}
                   className="p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 hover:text-red-500 transition-colors"
                 >
                   <RotateCcw size={18} />
                 </button>
               </div>

               <div className="flex flex-col items-center">
                 <span className="text-xs text-slate-400 uppercase tracking-wider mb-1">Count</span>
                 <button 
                    onClick={() => handleIncrement(item.id)}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30 flex items-center justify-center text-3xl font-bold text-white active:scale-95 transition-transform select-none"
                 >
                    {item.count}
                 </button>
                 <span className="text-xs text-slate-400 mt-2">Target: {item.target}</span>
               </div>
               
               <div className="w-10">
                 {item.count >= item.target && <CheckCircle2 className="text-emerald-500" />}
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Azkar;
