"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/context";
import { MapPin, Navigation, Car } from "lucide-react";
import { cn } from "@/lib/utils";

// ── Copy ───────────────────────────────────────────────────────────────────
const copy = {
    en: {
        eyebrow: "Our Location",
        title: "Find Us in Historic Braga",
        subtitle: "Located in the heart of Bandung's heritage district, just 5 minutes from Gedung Merdeka. Easy access and ample parking available at Komp. Banceuy Permai.",
        address: "Komp. Banceuy Permai, Jl. ABC No.112, Braga, Bandung",
        cta: "Get Directions",
        context: "Premium Valet Available",
    },
    id: {
        eyebrow: "Lokasi Kami",
        title: "Temukan Kami di Braga",
        subtitle: "Terletak di jantung kawasan kuliner ABC Braga, hanya 5 menit dari Gedung Merdeka. Akses mudah dan parkir luas di Komp. Banceuy Permai.",
        address: "Komp. Banceuy Permai, Jl. ABC No.112, Braga, Bandung",
        cta: "Petunjuk Arah",
        context: "Tersedia Valet Premium",
    },
} as const;

export function LocationSection() {
    const { locale } = useI18n();
    const t = copy[locale];

    // Google Maps Embed URL (Place Mode)
    // Using a general search query or specific CID if known. Here using coordinates/query.
    // q=-6.919841,107.6074543
    const mapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.824244243689!2d107.60526561536768!3d-6.919841094999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e63996ba5397%3A0x62804369527f487!2sKomp.+Banceuy+Permai!5e0!3m2!1sen!2sid!4v1629876543210!5m2!1sen!2sid`;

    // Deep Link for Navigation
    const directionLink = `https://www.google.com/maps/dir/?api=1&destination=-6.919841,107.6074543&destination_place_id=DenverClub`;

    return (
        <section className="relative py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* ── Text Content ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-12 h-[1px] bg-primary-500/50" />
                            <span className="text-xs uppercase tracking-[0.3em] text-primary-400 font-bold">
                                {t.eyebrow}
                            </span>
                        </div>

                        <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
                            {t.title}
                        </h2>

                        <p className="text-surface-300 text-lg leading-relaxed mb-8 border-l-2 border-primary-500/30 pl-6">
                            {t.subtitle}
                        </p>

                        <div className="flex flex-col gap-6">
                            {/* Address Block */}
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-surface-900 rounded-full border border-white/10 text-primary-400 shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-white font-serif text-lg mb-1">{t.address}</h3>
                                    <p className="text-surface-400 text-sm">{t.context}</p>
                                </div>
                            </div>

                            {/* Navigation CTA */}
                            <a
                                href={directionLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-3 w-fit px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-2xl font-bold uppercase tracking-widest text-sm shadow-[0_0_30px_rgba(212,175,55,0.2)] hover:shadow-[0_0_50px_rgba(212,175,55,0.4)] transition-all duration-300 hover:scale-[1.02]"
                            >
                                <Navigation size={18} className="group-hover:animate-pulse" />
                                {t.cta}
                            </a>
                        </div>
                    </motion.div>

                    {/* ── Map Visual ── */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="relative h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-surface-900 group"
                    >
                        {/* 
                            Dark Mode Hack:
                            Invert standard map colors to create a 'night mode' aesthetic.
                            Filter: grayscale(100%) invert(92%) contrast(83%)
                            This turns white land -> dark grey, blue water -> dark orange/brown (adjusted with hue-rotate if needed)
                             Actually simple invert is often enough for a cool look.
                        */}
                        <iframe
                            src={mapSrc}
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: "grayscale(1) invert(1) contrast(0.8) opacity(0.8)" }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Denver Inn Spa Location"
                            className="absolute inset-0 w-full h-full transition-all duration-700 group-hover:filter-none group-hover:opacity-100"
                        />

                        {/* Overlay Gradient to ensure text readability if placed over map, or just aesthetic fade */}
                        <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-transparent to-transparent opacity-50 pointer-events-none" />

                        {/* Interactive Hint */}
                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs text-white pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            Tap to Interact
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
