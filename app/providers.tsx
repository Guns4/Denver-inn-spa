"use client";

import { I18nProvider } from "@/i18n/context";
import { BookingProvider } from "@/context/BookingContext";
import { BookingModal } from "@/components/booking/BookingModal";
import { SoundProvider } from "@/context/SoundContext";
import { Toaster } from "sonner";

import { type Locale } from "@/data/rooms";

export function Providers({ children, initialLocale }: { children: React.ReactNode; initialLocale?: Locale }) {
    return (
        <SoundProvider>
            {/* — Glassmorphism Toast System (Sonner) — */}
            <Toaster
                position="bottom-center"
                expand={false}
                richColors={false}
                gap={8}
                toastOptions={{
                    duration: 4000,
                    unstyled: true,
                    classNames: {
                        toast:
                            'flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-medium ' +
                            'text-white/90 backdrop-blur-xl ' +
                            'border border-[rgba(212,175,55,0.3)] ' +
                            'bg-[rgba(0,0,0,0.65)] ' +
                            'shadow-[0_8px_32px_rgba(0,0,0,0.5),0_0_0_0.5px_rgba(212,175,55,0.2)] ' +
                            'min-w-[260px] max-w-[90vw]',
                        icon: 'text-base shrink-0',
                        description: 'text-white/50 text-xs mt-0.5',
                    },
                }}
            />
            <I18nProvider initialLocale={initialLocale}>
                <BookingProvider>
                    {children}
                    <BookingModal />
                </BookingProvider>
            </I18nProvider>
        </SoundProvider>
    );
}

