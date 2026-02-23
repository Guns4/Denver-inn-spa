"use client";

import { useI18n } from "@/i18n/context";
import { Skeleton } from "@/components/ui/Skeleton";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSound } from "@/context/SoundContext";
import { hapticPulse } from "@/lib/sound";
import { MagneticButton } from "@/components/MagneticButton";

export function Hero() {
    const { t } = useI18n();
    const { triggerChime } = useSound();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const handleCtaClick = () => {
        triggerChime();
        hapticPulse(10);
        // Additional micro-interaction feedback
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate([30, 20, 30]);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center px-6 md:px-12 relative overflow-hidden">

            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#D4AF37]/8 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] bg-primary-900/20 rounded-full blur-[100px] pointer-events-none" />

            <div className="z-10 w-full text-center flex flex-col items-center space-y-8">
                {loading ? (
                    <div className="space-y-6 w-full max-w-3xl mx-auto flex flex-col items-center">
                        <Skeleton className="h-16 md:h-24 w-3/4 rounded-2xl" />
                        <Skeleton className="h-16 md:h-24 w-1/2 rounded-2xl" />
                        <Skeleton className="h-5 w-2/3 mt-6" />
                        <Skeleton className="h-5 w-1/2" />
                        <Skeleton className="h-14 w-64 rounded-full mt-8" />
                    </div>
                ) : (
                    <>
                        {/* ── Headline ── */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-wide leading-[1.1] drop-shadow-sm max-w-5xl"
                        >
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#D4AF37] via-[#F7E7CE] to-[#B8860B] drop-shadow-sm">
                                {t.hero.title.split('\n')[0]}
                            </span>
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7CE] via-[#D4AF37] to-[#B8860B] drop-shadow-sm">
                                {t.hero.title.split('\n')[1]}
                            </span>
                        </motion.h1>

                        {/* ── Sub-headline ── */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="text-zinc-300 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed tracking-wider"
                        >
                            {t.hero.subtitle}
                        </motion.p>

                        {/* ── CTA Button ── */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <MagneticButton radius={70} strength={0.4}>
                                <button
                                    onClick={handleCtaClick}
                                    className="group relative px-10 py-5 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B] text-black font-bold rounded-2xl transition-all duration-300 shadow-[0_0_40px_rgba(212,175,55,0.3)] hover:shadow-[0_0_60px_rgba(212,175,55,0.55)] hover:scale-105 active:scale-95 active:duration-100 overflow-hidden tracking-[0.2em] text-sm uppercase"
                                    aria-label={t.hero.cta}
                                >
                                    <span className="relative z-10">
                                        {t.hero.cta}
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                                </button>
                            </MagneticButton>
                        </motion.div>
                    </>
                )}
            </div>
        </div>
    );
}
