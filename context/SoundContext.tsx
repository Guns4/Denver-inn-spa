'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { playChime } from '@/lib/sound';

const STORAGE_KEY = 'denver-sound-enabled';

interface SoundContextType {
    soundEnabled: boolean;
    toggleSound: () => void;
    triggerChime: () => void;
}

const SoundContext = createContext<SoundContextType>({
    soundEnabled: true,
    toggleSound: () => { },
    triggerChime: () => { },
});

export function SoundProvider({ children }: { children: React.ReactNode }) {
    const [soundEnabled, setSoundEnabled] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored !== null) setSoundEnabled(stored === 'true');

        // Global Haptic Listener for Mobile
        const handleGlobalClick = (e: MouseEvent) => {
            // Only trigger if on a touch device (coarse pointer)
            if (window.matchMedia('(pointer: coarse)').matches) {
                const target = e.target as HTMLElement;
                const clickable = target.closest('button, a');
                if (clickable) {
                    playChime(0.05); // Ultra low volume click sound
                    if ('vibrate' in navigator) navigator.vibrate(8);
                }
            }
        };

        window.addEventListener('click', handleGlobalClick);
        return () => window.removeEventListener('click', handleGlobalClick);
    }, []);

    const toggleSound = useCallback(() => {
        setSoundEnabled((prev) => {
            const next = !prev;
            localStorage.setItem(STORAGE_KEY, String(next));
            return next;
        });
    }, []);

    const triggerChime = useCallback(() => {
        if (soundEnabled) playChime(0.12);
    }, [soundEnabled]);

    return (
        <SoundContext.Provider value={{ soundEnabled, toggleSound, triggerChime }}>
            {children}
        </SoundContext.Provider>
    );
}

export function useSound() {
    return useContext(SoundContext);
}
