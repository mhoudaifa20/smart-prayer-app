import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Quran from './pages/Quran';
import Prayer from './pages/Prayer';
import Azkar from './pages/Azkar';
import Community from './pages/Community';
import Assistant from './pages/Assistant';

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    // Check local storage or system preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      return true;
    }
    return false;
  });

  const [currentPage, setCurrentPage] = useState('quran');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const renderPage = () => {
    switch (currentPage) {
      case 'quran': return <Quran />;
      case 'prayer': return <Prayer />;
      case 'azkar': return <Azkar />;
      case 'community': return <Community />;
      case 'assistant': return <Assistant />;
      default: return <Quran />;
    }
  };

  return (
    <Layout 
      darkMode={darkMode} 
      toggleDarkMode={toggleDarkMode} 
      currentPage={currentPage} 
      setCurrentPage={setCurrentPage}
    >
      {renderPage()}
    </Layout>
  );
};

export default App;