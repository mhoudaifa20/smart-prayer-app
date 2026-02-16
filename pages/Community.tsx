import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Users, BookOpen, Heart } from 'lucide-react';

const data = [
  { name: 'USA', users: 4000 },
  { name: 'UK', users: 3000 },
  { name: 'UAE', users: 2000 },
  { name: 'Ind', users: 2780 },
  { name: 'Pak', users: 1890 },
  { name: 'Mal', users: 2390 },
];

const COLORS = ['#10b981', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899', '#6366f1'];

const Community = () => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Global Impact</h2>
        <p className="text-slate-500">Join millions in worship worldwide</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <StatCard 
            icon={<BookOpen size={20} className="text-blue-500" />}
            label="Quran Khatmas"
            value="14,203"
            sub="Completed Today"
        />
        <StatCard 
            icon={<Heart size={20} className="text-red-500" />}
            label="Total Salawat"
            value="1.2M"
            sub="Sent Globally"
        />
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <Users size={20} className="text-emerald-500" />
            Active Users by Region
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{ fill: 'transparent' }}
              />
              <Bar dataKey="users" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-6 text-white text-center">
        <h3 className="font-bold text-xl mb-2">Daily Dhikr Challenge</h3>
        <p className="opacity-90 mb-4">"SubhanAllah" 100 times</p>
        <div className="w-full bg-black/20 rounded-full h-3 mb-2">
            <div className="bg-amber-400 h-3 rounded-full" style={{ width: '75%' }}></div>
        </div>
        <p className="text-sm opacity-80">75% of goal reached globally</p>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, sub }: any) => (
  <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
    <div className="flex items-center gap-2 mb-3">
        <div className="p-2 rounded-full bg-slate-50 dark:bg-slate-700">
            {icon}
        </div>
        <span className="text-xs font-medium text-slate-500 uppercase">{label}</span>
    </div>
    <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
    <div className="text-xs text-slate-400 mt-1">{sub}</div>
  </div>
);

export default Community;
