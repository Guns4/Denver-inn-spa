"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { i18n, type Locale } from './config';
import { getDictionary } from './dictionaries';

type Dictionary = ReturnType<typeof getDictionary>;

type I18nContextType = {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: Dictionary;
};

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children, initialLocale = i18n.defaultLocale }: { children: React.ReactNode; initialLocale?: Locale }) {
    const [locale, setLocale] = useState<Locale>(initialLocale);
    // Initialize dictionary based on initialLocale to prevent hydration mismatch
    const [dictionary, setDictionary] = useState<Dictionary>(getDictionary(initialLocale));

    useEffect(() => {
        setDictionary(getDictionary(locale));
        // Optional: Persist to cookie on change for future visits
        document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    }, [locale]);

    return (
        <I18nContext.Provider value={{ locale, setLocale, t: dictionary }}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error('useI18n must be used within an I18nProvider');
    }
    return context;
}
