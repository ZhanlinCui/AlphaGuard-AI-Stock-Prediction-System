import React from 'react';
import { Sun, Moon, Globe } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

export const ThemeLanguageToggle: React.FC = () => {
    const { theme, language, toggleTheme, toggleLanguage, t } = useApp();

    return (
        <div className="fixed top-4 right-4 z-50 flex gap-2">
            {/* Theme Toggle */}
            <button
                onClick={toggleTheme}
                className="p-3 bg-white/[0.05] dark:bg-white/[0.05] light:bg-gray-200 backdrop-blur-xl border border-white/[0.1] dark:border-white/[0.1] light:border-gray-300 rounded-xl hover:bg-white/[0.1] dark:hover:bg-white/[0.1] light:hover:bg-gray-300 transition-all shadow-lg group"
                title={theme === 'dark' ? t('theme.light') : t('theme.dark')}
            >
                {theme === 'dark' ? (
                    <Sun className="h-5 w-5 text-yellow-400 group-hover:rotate-90 transition-transform duration-300" />
                ) : (
                    <Moon className="h-5 w-5 text-indigo-600 group-hover:-rotate-12 transition-transform duration-300" />
                )}
            </button>

            {/* Language Toggle */}
            <button
                onClick={toggleLanguage}
                className="px-4 py-3 bg-white/[0.05] dark:bg-white/[0.05] light:bg-gray-200 backdrop-blur-xl border border-white/[0.1] dark:border-white/[0.1] light:border-gray-300 rounded-xl hover:bg-white/[0.1] dark:hover:bg-white/[0.1] light:hover:bg-gray-300 transition-all shadow-lg group"
                title="Switch Language"
            >
                <div className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-blue-400 dark:text-blue-400 light:text-blue-600 group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-white dark:text-white light:text-gray-900 font-semibold text-sm">
                        {language === 'zh' ? '中文' : 'EN'}
                    </span>
                </div>
            </button>
        </div>
    );
};
