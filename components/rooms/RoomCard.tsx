'use client';

import Image from 'next/image';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import { useState, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Users } from 'lucide-react';
import type { RoomData } from '@/constants/rooms';
import { WA_NUMBER } from '@/constants/rooms';
import { useSound } from '@/context/SoundContext';
import { MagneticButton } from '@/components/MagneticButton';

const WA_ICON = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
);

interface RoomCardProps {
    room: RoomData;
    index?: number;
}

export function RoomCard({ room, index = 0 }: RoomCardProps) {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [direction, setDirection] = useState<1 | -1>(1);
    const { triggerChime } = useSound();

    // ── 3D Tilt springs ──
    const tiltRef = useRef<HTMLDivElement>(null);
    const rotX = useSpring(0, { stiffness: 200, damping: 20 });
    const rotY = useSpring(0, { stiffness: 200, damping: 20 });
    const imgX = useTransform(rotY, [-12, 12], [6, -6]);
    const imgY = useTransform(rotX, [-12, 12], [6, -6]);

    const handleTiltMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const el = tiltRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        rotX.set(-relY * 12); // invert Y for natural feel
        rotY.set(relX * 12);
    }, [rotX, rotY]);

    const handleTiltLeave = useCallback(() => {
        rotX.set(0);
        rotY.set(0);
    }, [rotX, rotY]);

    const nextSlide = useCallback(() => {
        setDirection(1);
        setCurrentIdx((prev) => (prev === room.images.length - 1 ? 0 : prev + 1));
        // Haptic feedback
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(15);
        }
    }, [room.images.length]);

    const prevSlide = useCallback(() => {
        setDirection(-1);
        setCurrentIdx((prev) => (prev === 0 ? room.images.length - 1 : prev - 1));
        // Haptic feedback
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(15);
        }
    }, [room.images.length]);

    const handleBooking = () => {
        triggerChime();
        // Enhanced haptic pattern on booking
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate([20, 10, 20]);
        }
        const encodedMsg = encodeURIComponent(room.whatsappMsg);
        window.open(`https://wa.me/${WA_NUMBER}?text=${encodedMsg}`, '_blank', 'noopener,noreferrer');
    };

    return (
        <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: '-60px' }}
            className="group relative overflow-hidden rounded-3xl bg-zinc-900/80 border border-zinc-800/60 shadow-2xl backdrop-blur-sm hover:border-amber-500/30 transition-colors duration-500"
        >
            {/* ── Photo Slider — with 3D tilt ── */}
            <motion.div
                ref={tiltRef}
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltLeave}
                className="relative h-64 w-full overflow-hidden bg-zinc-800"
                style={{
                    rotateX: rotX,
                    rotateY: rotY,
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'center center',
                }}
            >
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <motion.div
                        key={currentIdx}
                        custom={direction}
                        variants={{
                            enter: (d: number) => ({ opacity: 0, x: d * 60 }),
                            center: { opacity: 1, x: 0 },
                            exit: (d: number) => ({ opacity: 0, x: d * -60 }),
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={room.images[currentIdx]}
                            alt={`${room.name} — Denver Inn Spa Wellness Braga Bandung`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            priority={index < 2}
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />

                {/* Prev / Next arrows — only show if more than 1 image */}
                {room.images.length > 1 && (
                    <>
                        <button
                            onClick={prevSlide}
                            aria-label="Previous photo"
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-amber-600/80"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={nextSlide}
                            aria-label="Next photo"
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-amber-600/80"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </>
                )}

                {/* Dot indicators */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {room.images.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => { 
                                setDirection(i > currentIdx ? 1 : -1); 
                                setCurrentIdx(i);
                                if (typeof navigator !== 'undefined' && navigator.vibrate) {
                                    navigator.vibrate(10);
                                }
                            }}
                            aria-label={`Photo ${i + 1}`}
                            className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIdx ? 'w-6 bg-amber-500' : 'w-2 bg-white/40 hover:bg-white/70'
                                }`}
                        />
                    ))}
                </div>
            </motion.div>

            {/* ── Content ── */}
            <div className="p-6">
                <div className="flex justify-between items-start mb-5">
                    <div>
                        <h3 className="font-serif text-2xl text-white tracking-wide leading-tight mb-1">
                            {room.name}
                        </h3>
                        <p className="text-zinc-400 text-sm flex items-center gap-1.5">
                            <Users size={13} className="text-amber-500" />
                            {room.capacity}
                        </p>
                    </div>
                    <div className="text-right flex-shrink-0 pl-4">
                        <p className="text-[9px] uppercase text-amber-500 font-bold tracking-widest mb-0.5">
                            Min. Charge
                        </p>
                        <p className="text-base font-bold text-white leading-tight">
                            {room.mc}
                        </p>
                    </div>
                </div>

                {/* Book Now Button */}
                <button
                    onClick={handleBooking}
                    className="w-full py-4 rounded-2xl flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-600 to-amber-400 text-black font-bold uppercase tracking-widest text-sm hover:scale-[1.02] active:scale-[0.97] transition-transform duration-150 shadow-[0_0_24px_rgba(217,119,6,0.35)]"
                >
                    {WA_ICON}
                    Book Now via WhatsApp
                </button>

                {/* Trust Micro-copy */}
                <div className="mt-3 flex items-center justify-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[9px] uppercase tracking-widest text-zinc-500">
                        Respon Cepat 24/7
                    </span>
                </div>
            </div>
        </motion.article>
    );
}
