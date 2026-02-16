import React from 'react';
import { BookOpen, Moon, Sun, MessageCircle, Users, Compass, Menu } from 'lucide-react';

interface LayoutProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ darkMode, toggleDarkMode, currentPage, setCurrentPage, children }) => {
  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'dark' : ''}`}>
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex justify-between items-center transition-colors duration-300">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold font-arabic text-xl">
            ۞
          </div>
          <h1 className="font-bold text-lg tracking-tight text-emerald-800 dark:text-emerald-400">
            Smart Quran
          </h1>
        </div>
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 pb-20 md:pb-8 container mx-auto px-4 py-6 max-w-3xl">
        {children}
      </main>

      {/* Bottom Navigation (Mobile First) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-2 py-1 md:hidden z-50 pb-safe">
        <div className="flex justify-around items-center">
          <NavItem page="quran" icon={<BookOpen size={20} />} label="Quran" currentPage={currentPage} setPage={setCurrentPage} />
          <NavItem page="prayer" icon={<Compass size={20} />} label="Prayer" currentPage={currentPage} setPage={setCurrentPage} />
          <NavItem page="azkar" icon={<Menu size={20} />} label="Azkar" currentPage={currentPage} setPage={setCurrentPage} />
          <NavItem page="community" icon={<Users size={20} />} label="Community" currentPage={currentPage} setPage={setCurrentPage} />
          <NavItem page="assistant" icon={<MessageCircle size={20} />} label="AI Noor" currentPage={currentPage} setPage={setCurrentPage} />
        </div>
      </nav>

      {/* Desktop Navigation (Visible only on md+) */}
      <nav className="hidden md:block fixed left-0 top-0 bottom-0 w-20 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-40 pt-20">
        <div className="flex flex-col items-center gap-8 mt-8">
           <NavItem page="quran" icon={<BookOpen size={24} />} label="Quran" desktop currentPage={currentPage} setPage={setCurrentPage} />
           <NavItem page="prayer" icon={<Compass size={24} />} label="Prayer" desktop currentPage={currentPage} setPage={setCurrentPage} />
           <NavItem page="azkar" icon={<Menu size={24} />} label="Azkar" desktop currentPage={currentPage} setPage={setCurrentPage} />
           <NavItem page="community" icon={<Users size={24} />} label="Social" desktop currentPage={currentPage} setPage={setCurrentPage} />
           <NavItem page="assistant" icon={<MessageCircle size={24} />} label="AI" desktop currentPage={currentPage} setPage={setCurrentPage} />
        </div>
      </nav>
    </div>
  );
};

const NavItem = ({ page, icon, label, desktop = false, currentPage, setPage }: { page: string; icon: React.ReactNode; label: string; desktop?: boolean; currentPage: string; setPage: (p: string) => void }) => {
  const isActive = currentPage === page;
  return (
  <button
    onClick={() => setPage(page)}
    className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl transition-all duration-200 ${
      isActive
        ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20'
        : 'text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400'
    } ${desktop ? 'w-14 h-14' : 'flex-1'}`}
  >
    {icon}
    <span className="text-[10px] font-medium">{label}</span>
  </button>
)};

export default Layout;