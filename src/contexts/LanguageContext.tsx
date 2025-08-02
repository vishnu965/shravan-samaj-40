import React, { createContext, useContext, useState, useEffect } from 'react';

interface LanguageContextType {
  selectedLanguages: string[];
  setSelectedLanguages: (languages: string[]) => void;
  currentLanguage: string;
  setCurrentLanguage: (language: string) => void;
  addLanguage: (language: string) => void;
  removeLanguage: (language: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(() => {
    const saved = localStorage.getItem('selectedLanguages');
    return saved ? JSON.parse(saved) : ['en'];
  });
  
  const [currentLanguage, setCurrentLanguage] = useState<string>(() => {
    const saved = localStorage.getItem('currentLanguage');
    return saved || selectedLanguages[0] || 'en';
  });

  useEffect(() => {
    localStorage.setItem('selectedLanguages', JSON.stringify(selectedLanguages));
  }, [selectedLanguages]);

  useEffect(() => {
    localStorage.setItem('currentLanguage', currentLanguage);
  }, [currentLanguage]);

  const addLanguage = (language: string) => {
    if (!selectedLanguages.includes(language)) {
      setSelectedLanguages(prev => [...prev, language]);
    }
  };

  const removeLanguage = (language: string) => {
    if (selectedLanguages.length > 1) {
      const newLanguages = selectedLanguages.filter(l => l !== language);
      setSelectedLanguages(newLanguages);
      
      // If current language was removed, switch to first available
      if (currentLanguage === language) {
        setCurrentLanguage(newLanguages[0]);
      }
    }
  };

  return (
    <LanguageContext.Provider value={{
      selectedLanguages,
      setSelectedLanguages,
      currentLanguage,
      setCurrentLanguage,
      addLanguage,
      removeLanguage
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}