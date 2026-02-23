'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSound } from '@/context/SoundContext';
import { Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';

export function AudioToggle() {
    const { soundEnabled, toggleSound } = useSound();
    const [showLabel, setShowLabel] = useState(false);

    return (
        <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-2 md:bottom-8">
            {/* Tooltip label */}
            <AnimatePresence>
                {showLabel && (
                    <motion.div
                        initial={{ opacity: 0, x: 8, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 8, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        className="text-[9px] uppercase tracking-[0.25em] text-amber-500/70 font-mono pr-1 pointer-events-none"
                    >
                        {soundEnabled ? 'Sound On' : 'Sound Off'}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                onClick={toggleSound}
                onMouseEnter={() => setShowLabel(true)}
                onMouseLeave={() => setShowLabel(false)}
                onFocus={() => setShowLabel(true)}
                onBlur={() => setShowLabel(false)}
                whileTap={{ scale: 0.88 }}
                aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 border"
                style={{
                    background: soundEnabled
                        ? 'rgba(212,175,55,0.08)'
                        : 'rgba(255,255,255,0.04)',
                    borderColor: soundEnabled
                        ? 'rgba(212,175,55,0.35)'
                        : 'rgba(255,255,255,0.1)',
                }}
            >
                <AnimatePresence mode="wait" initial={false}>
                    {soundEnabled ? (
                        <motion.span
                            key="on"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                        >
                            <Volume2
                                size={13}
                                className="text-amber-500/80"
                                strokeWidth={1.5}
                            />
                        </motion.span>
                    ) : (
                        <motion.span
                            key="off"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                        >
                            <VolumeX
                                size={13}
                                className="text-zinc-500"
                                strokeWidth={1.5}
                            />
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
}
