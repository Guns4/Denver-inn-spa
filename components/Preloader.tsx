'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export function Preloader() {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [isDone, setIsDone] = useState(false);

    useEffect(() => {
        // Prevent body scroll during preload
        document.body.style.overflow = 'hidden';

        let raf: number;
        let start: number | null = null;
        const DURATION = 1800; // ms to reach 100%

        // Smooth progress animation regardless of readyState
        function animateProgress(timestamp: number) {
            if (!start) start = timestamp;
            const elapsed = timestamp - start;
            const natural = Math.min((elapsed / DURATION) * 100, 95); // never auto-reach 100

            setProgress(natural);
            raf = requestAnimationFrame(animateProgress);
        }

        raf = requestAnimationFrame(animateProgress);

        // Complete when document is truly ready
        function finalize() {
            cancelAnimationFrame(raf);
            setProgress(100);

            // Brief pause at 100% then exit
            setTimeout(() => {
                setIsDone(true);
                setTimeout(() => {
                    setIsVisible(false);
                    document.body.style.overflow = '';
                }, 700); // duration of slide-up animation
            }, 300);
        }

        if (document.readyState === 'complete') {
            // Already loaded — finish with a minimum feel of progress
            setTimeout(finalize, DURATION * 0.6);
        } else {
            window.addEventListener('load', finalize, { once: true });
            // Fallback safety net
            const safety = setTimeout(finalize, DURATION * 1.4);
            return () => {
                cancelAnimationFrame(raf);
                clearTimeout(safety);
                window.removeEventListener('load', finalize);
                document.body.style.overflow = '';
            };
        }

        return () => {
            cancelAnimationFrame(raf);
            document.body.style.overflow = '';
        };
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    key="preloader"
                    initial={{ y: 0 }}
                    animate={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{
                        duration: 0.75,
                        ease: [0.76, 0, 0.24, 1], // custom cubic-bezier — elegant slide-up
                    }}
                    className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center"
                    aria-hidden="true"
                >
                    {/* ── Gold Pulse Logo ── */}
                    <motion.div
                        animate={isDone ? { scale: 1.1, opacity: 0 } : {
                            scale: [1, 1.07, 1],
                            filter: [
                                'drop-shadow(0 0 12px rgba(212,175,55,0.35))',
                                'drop-shadow(0 0 32px rgba(212,175,55,0.75))',
                                'drop-shadow(0 0 12px rgba(212,175,55,0.35))',
                            ],
                        }}
                        transition={isDone
                            ? { duration: 0.3 }
                            : {
                                duration: 2.2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }
                        }
                        className="relative w-28 h-28 md:w-36 md:h-36 mb-12"
                    >
                        <Image
                            src="/images/logo.png"
                            alt="Denver Inn Spa"
                            fill
                            className="object-contain"
                            priority
                        />
                    </motion.div>

                    {/* ── Progress Bar ── */}
                    <div className="w-48 md:w-64 h-[1px] bg-white/10 relative overflow-hidden rounded-full">
                        <motion.div
                            className="absolute left-0 top-0 h-full rounded-full"
                            style={{
                                width: `${progress}%`,
                                background: 'linear-gradient(90deg, #B8860B, #D4AF37, #F7E7CE, #D4AF37)',
                                boxShadow: '0 0 8px rgba(212,175,55,0.7)',
                            }}
                            transition={{ duration: 0.1, ease: 'linear' }}
                        />
                    </div>

                    {/* ── Progress Percentage ── */}
                    <motion.p
                        className="mt-4 text-[10px] font-mono tracking-[0.4em] text-[#D4AF37]/60 uppercase"
                        animate={{ opacity: isDone ? 0 : 1 }}
                    >
                        {Math.round(progress)}%
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
