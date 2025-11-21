
import React from 'react';
import { Language } from '../types';
import { GlobeIcon, SparklesIcon } from './icons';
import ThemeSelector from './ThemeSelector';

interface HeaderProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  texts: any;
  currentThemeId: string;
  onThemeChange: (themeId: string) => void;
}

const LANGUAGES: { code: Language; name: string }[] = [
  { code: 'VN', name: 'Tiếng Việt' },
  { code: 'EN', name: 'English' },
];

const Header: React.FC<HeaderProps> = ({ currentLang, onLangChange, texts, currentThemeId, onThemeChange }) => {
  return (
    <header className="bg-secondary/50 backdrop-blur-sm shadow-lg sticky top-0 z-10 border-b border-highlight/10 transition-colors duration-500">
      <div className="container mx-auto px-4 lg:px-8 py-4 flex justify-between items-center relative">
        <div className="flex items-center gap-3">
            <SparklesIcon className="text-highlight h-8 w-8"/>
            <h1 className="text-xl md:text-2xl font-headline text-transparent bg-clip-text bg-gradient-to-r from-highlight to-primary">
                {texts.title}
            </h1>
        </div>
        <div className="flex items-center gap-3 lg:gap-4">
           <ThemeSelector 
             currentThemeId={currentThemeId} 
             onThemeChange={onThemeChange} 
             texts={texts}
           />
          <div className="relative">
            <GlobeIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
            <select
              value={currentLang}
              onChange={(e) => onLangChange(e.target.value as Language)}
              className="pl-10 pr-4 py-2 bg-secondary/50 border border-accent/20 rounded-md text-accent focus:ring-highlight focus:border-highlight appearance-none"
              aria-label="Select language"
            >
              {LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
