"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useI18n } from "@/i18n/context";
import { galleryImages, shimmerBase64, type GalleryCategory, type GalleryImage } from "@/data/gallery";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useGalleryHash } from "@/lib/useGalleryHash";

// ── i18n copy ──────────────────────────────────────────────────────────────
const copy = {
    en: {
        eyebrow: "Our Gallery",
        title: "Captured Moments",
        subtitle: "Explore the beauty of our three premium services - Karaoke Suites, Exclusive Club, and Luxury Spa.",
        filters: { all: "All Services", karaoke: "Karaoke", club: "Club", spa: "Spa" },
    },
    id: {
        eyebrow: "Galeri Kami",
        title: "Momen Tertangkap",
        subtitle: "Jelajahi keindahan tiga layanan premium kami - Suite Karaoke, Klub Eksklusif, dan Spa Mewah.",
        filters: { all: "Semua Layanan", karaoke: "Karaoke", club: "Klub", spa: "Spa" },
    },
} as const;

const filterKeys: GalleryCategory[] = ["all", "karaoke", "club", "spa"];

// ── Aspect ratio classes for masonry ──────────────────────────────────────
const aspectClass: Record<GalleryImage["aspect"], string> = {
    wide: "row-span-1",
    square: "row-span-1",
    tall: "row-span-2",
};

// ── Single Gallery Item ────────────────────────────────────────────────────
function GalleryItem({
    image,
    index,
    priority = false,
    onClick
}: {
    image: GalleryImage;
    index: number;
    priority?: boolean;
    onClick?: () => void;
}) {
    const [loaded, setLoaded] = useState(false);

    return (
        <motion.div
            layout
            layoutId={image.id}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClick}
            className={cn(
                "group relative overflow-hidden rounded-2xl cursor-pointer flex-shrink-0 w-[85vw] md:w-auto h-[300px] md:h-auto snap-center",
                "border border-white/5 hover:border-primary-500/30 transition-all duration-500",
                "hover:shadow-[0_0_30px_rgba(212,175,55,0.2)]",
                image.aspect === "tall" ? "md:row-span-2" : "md:row-span-1"
            )}
        >
            {/* Shimmer skeleton while loading (Dark/Gold Pulse) */}
            {!loaded && (
                <div className="absolute inset-0 bg-surface-800 overflow-hidden">
                    <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
                </div>
            )}

            <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={priority}
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                className={cn(
                    "object-cover transition-transform duration-700 ease-out group-hover:scale-105",
                    loaded ? "opacity-100" : "opacity-0"
                )}
                placeholder="blur"
                blurDataURL={shimmerBase64}
                onLoad={() => setLoaded(true)}
            />

            {/* Hover overlay with caption */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                <p className="text-white text-sm font-medium tracking-wide translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {image.alt}
                </p>
            </div>
        </motion.div>
    );
}

// ── Main Gallery Client ────────────────────────────────────────────────────
export function GalleryClient() {
    const { locale } = useI18n();
    const { activeFilter: hashFilter } = useGalleryHash();
    const t = copy[locale];
    const [activeFilter, setActiveFilter] = useState<GalleryCategory>("all");
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Update filter from hash
    useEffect(() => {
        setActiveFilter(hashFilter);
    }, [hashFilter]);

    const filtered = activeFilter === "all"
        ? galleryImages
        : galleryImages.filter((img) => img.category === activeFilter);

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* ── Section Header ── */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <p className="text-xs uppercase tracking-[0.3em] text-primary-400 font-bold mb-4">
                    {t.eyebrow}
                </p>
                <h2 className="font-serif text-4xl md:text-6xl text-white mb-4">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-300 to-primary-100">
                        {t.title}
                    </span>
                </h2>
                <p className="text-surface-300 max-w-lg mx-auto">{t.subtitle}</p>
            </motion.div>

            {/* ── Filter Pills ── */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex flex-wrap items-center justify-center gap-3 mb-10"
            >
                {filterKeys.map((key) => (
                    <button
                        key={key}
                        onClick={() => {
                            setActiveFilter(key);
                            if (typeof navigator !== 'undefined' && navigator.vibrate) {
                                navigator.vibrate(12);
                            }
                        }}
                        className={cn(
                            "relative px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300",
                            activeFilter === key
                                ? "text-surface-950"
                                : "text-surface-300 border border-white/10 hover:border-primary-500/50 hover:text-primary-300"
                        )}
                    >
                        {activeFilter === key && (
                            <motion.span
                                layoutId="filter-pill"
                                className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-400 to-primary-500"
                                transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                            />
                        )}
                        <span className="relative z-10">{t.filters[key]}</span>
                    </button>
                ))}
            </motion.div>

            {/* ── Gallery Layout (Mobile: Swipe / Desktop: Grid) ── */}
            <motion.div
                layout
                className="flex md:grid md:grid-cols-2 lg:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none gap-4 md:auto-rows-[220px] pb-8 md:pb-0 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0"
            >
                <AnimatePresence mode="popLayout">
                    {filtered.map((image, i) => (
                        <GalleryItem
                            key={image.id}
                            image={image}
                            index={i}
                            priority={i < 2}
                            onClick={() => {
                                setSelectedId(image.id);
                                if (typeof navigator !== 'undefined' && navigator.vibrate) {
                                    navigator.vibrate(15);
                                }
                            }}
                        />
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* ── Lightbox Modal ── */}
            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
                        onClick={() => setSelectedId(null)}
                    >
                        {/* Selected Image */}
                        {filtered.find(img => img.id === selectedId) && (
                            <motion.div
                                layoutId={selectedId}
                                className="relative w-full h-full max-w-5xl max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                                onClick={(e) => e.stopPropagation()} // Prevent close on image click
                            >
                                <Image
                                    src={filtered.find(img => img.id === selectedId)!.src}
                                    alt="Gallery Preview"
                                    fill
                                    className="object-contain"
                                    quality={100}
                                />
                                <button
                                    onClick={() => setSelectedId(null)}
                                    className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-primary-600 transition-colors"
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="18" y1="6" x2="6" y2="18"></line>
                                        <line x1="6" y1="6" x2="18" y2="18"></line>
                                    </svg>
                                </button>

                                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                                    <h3 className="text-white text-xl font-serif">
                                        {filtered.find(img => img.id === selectedId)!.alt}
                                    </h3>
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
