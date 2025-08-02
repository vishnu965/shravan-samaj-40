import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Language {
  code: string;
  name: string;
  english: string;
}

export const languages: Language[] = [
  { code: "hi", name: "हिंदी", english: "Hindi" },
  { code: "en", name: "English", english: "English" },
  { code: "mr", name: "मराठी", english: "Marathi" },
  { code: "ta", name: "தமிழ்", english: "Tamil" },
  { code: "te", name: "తెలుగు", english: "Telugu" },
  { code: "bn", name: "বাংলা", english: "Bengali" },
  { code: "gu", name: "ગુજરાતી", english: "Gujarati" },
  { code: "kn", name: "ಕನ್ನಡ", english: "Kannada" },
  { code: "pa", name: "ਪੰਜਾਬੀ", english: "Punjabi" },
  { code: "ml", name: "മലയാളം", english: "Malayalam" },
];

interface LanguageContextType {
  selectedLanguages: string[];
  currentLanguage: string;
  setSelectedLanguages: (languages: string[]) => void;
  setCurrentLanguage: (language: string) => void;
  toggleLanguage: (languageCode: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(() => {
    const saved = localStorage.getItem('selectedLanguages');
    return saved ? JSON.parse(saved) : ['en'];
  });
  
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    const saved = localStorage.getItem('currentLanguage');
    return saved || 'en';
  });

  useEffect(() => {
    localStorage.setItem('selectedLanguages', JSON.stringify(selectedLanguages));
  }, [selectedLanguages]);

  useEffect(() => {
    localStorage.setItem('currentLanguage', currentLanguage);
  }, [currentLanguage]);

  const toggleLanguage = (languageCode: string) => {
    setSelectedLanguages(prev => {
      if (prev.includes(languageCode)) {
        const newLanguages = prev.filter(l => l !== languageCode);
        // If removing current language, switch to another selected language
        if (languageCode === currentLanguage && newLanguages.length > 0) {
          setCurrentLanguage(newLanguages[0]);
        }
        return newLanguages;
      } else {
        return [...prev, languageCode];
      }
    });
  };

  return (
    <LanguageContext.Provider value={{
      selectedLanguages,
      currentLanguage,
      setSelectedLanguages,
      setCurrentLanguage,
      toggleLanguage
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}