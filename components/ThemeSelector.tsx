
import React, { useState, useRef, useEffect } from 'react';
import { THEMES } from '../constants';
import { PaletteIcon, CheckIcon } from './icons';

interface ThemeSelectorProps {
    currentThemeId: string;
    onThemeChange: (themeId: string) => void;
    texts: any;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ currentThemeId, onThemeChange, texts }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors text-highlight"
                aria-label="Select Theme"
                title={texts.meta_option?.label || "Select Theme"}
            >
                <PaletteIcon className="w-6 h-6" />
            </button>
            
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-card-bg border border-highlight/20 rounded-xl shadow-xl overflow-hidden z-50 p-2 grid grid-cols-1 gap-1">
                    {THEMES.map((theme) => (
                        <button
                            key={theme.id}
                            onClick={() => {
                                onThemeChange(theme.id);
                                setIsOpen(false);
                            }}
                            className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                                currentThemeId === theme.id ? 'bg-white/10' : 'hover:bg-white/5'
                            }`}
                        >
                            <div 
                                className="w-6 h-6 rounded-full border border-white/20 shadow-sm shrink-0"
                                style={{ backgroundColor: theme.colors['--color-primary'] }} 
                            />
                            <span className="text-sm text-accent font-medium flex-grow text-left">
                                {texts.theme_names?.[theme.id] || theme.name}
                            </span>
                            {currentThemeId === theme.id && <CheckIcon className="w-4 h-4 text-highlight shrink-0" />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ThemeSelector;
