import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslations } from "@/hooks/useTranslations";

const languages = [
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

interface LanguageSelectorProps {
  multiSelect?: boolean;
}

export function LanguageSelector({ 
  multiSelect = true 
}: LanguageSelectorProps) {
  const { selectedLanguages, setSelectedLanguages, setCurrentLanguage } = useLanguage();
  const { t } = useTranslations();

  const handleLanguageToggle = (languageCode: string) => {
    if (multiSelect) {
      const newLanguages = selectedLanguages.includes(languageCode)
        ? selectedLanguages.filter(l => l !== languageCode)
        : [...selectedLanguages, languageCode];
      setSelectedLanguages(newLanguages);
      // Set the first selected language as current language
      if (newLanguages.length > 0 && !selectedLanguages.includes(languageCode)) {
        setCurrentLanguage(languageCode);
      }
    } else {
      setSelectedLanguages([languageCode]);
      setCurrentLanguage(languageCode);
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">
          {t('chooseLanguages')}
        </h2>
        <p className="text-muted-foreground">
          {multiSelect 
            ? "Select the languages you'd like to explore" 
            : "Select your preferred language"
          }
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
        {languages.map((language) => {
          const isSelected = selectedLanguages.includes(language.code);
          
          return (
            <Card
              key={language.code}
              className={`
                relative cursor-pointer transition-all duration-200 hover:scale-105
                ${isSelected 
                  ? 'bg-gradient-to-br from-primary to-primary-glow border-primary shadow-primary text-primary-foreground' 
                  : 'bg-card border-border hover:border-primary/50'
                }
              `}
              onClick={() => handleLanguageToggle(language.code)}
            >
              <div className="p-4 text-center space-y-2">
                {/* Native Script */}
                <div className={`
                  text-lg font-medium
                  ${isSelected ? 'text-primary-foreground' : 'text-foreground'}
                `}>
                  {language.name}
                </div>
                
                {/* English Name */}
                <div className={`
                  text-sm
                  ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'}
                `}>
                  {language.english}
                </div>

                {/* Selected Indicator */}
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-primary-foreground rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {selectedLanguages.length > 0 && (
        <div className="text-center pt-4">
          <p className="text-sm text-muted-foreground">
            {selectedLanguages.length} language{selectedLanguages.length > 1 ? 's' : ''} selected
          </p>
        </div>
      )}
    </div>
  );
}