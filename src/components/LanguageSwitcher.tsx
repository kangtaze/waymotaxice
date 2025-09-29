import { useState } from 'react';
import { useLanguage } from '../contexts/languageContext';

interface LanguageOption {
  code: string;
  name: string;
  flag: string;
}

const languageOptions: LanguageOption[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'es', name: 'Español (Spanish)', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' }
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang as any);
    setIsOpen(false);
  };

  return (
    <div className="relative z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
      >
        <span className="text-lg">{languageOptions.find(option => option.code === language)?.flag}</span>
        <span>{languageOptions.find(option => option.code === language)?.name}</span>
        <i className={`fa-solid fa-chevron-down ml-1 text-xs transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`}></i>
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-lg bg-white shadow-xl overflow-hidden border border-slate-200">
          {languageOptions.map((option) => (
            <button
              key={option.code}
              onClick={() => handleLanguageChange(option.code)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-200 ${
                language === option.code 
                  ? 'bg-purple-50 text-purple-700 font-medium' 
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="text-lg">{option.flag}</span>
              <span>{option.name}</span>
              {language === option.code && (
                <i className="fa-solid fa-check ml-auto text-purple-600"></i>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}