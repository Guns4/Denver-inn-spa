"use client";

import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
    const { locale, setLocale, t } = useI18n();

    return (
        <div className="flex items-center space-x-2 bg-surface-900 rounded-full p-1 border border-surface-700">
            <button
                onClick={() => setLocale('en')}
                className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                    locale === 'en'
                        ? "bg-primary-500 text-white"
                        : "text-surface-400 hover:text-surface-200"
                )}
            >
                EN
            </button>
            <button
                onClick={() => setLocale('id')}
                className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                    locale === 'id'
                        ? "bg-primary-500 text-white"
                        : "text-surface-400 hover:text-surface-200"
                )}
            >
                ID
            </button>
        </div>
    );
}
