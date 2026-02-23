"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/context";
import Link from "next/link";
import { Music, Martini, Flower2 } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
    {
        id: "karaoke",
        icon: Music,
        titleEn: "Karaoke Suites",
        titleId: "Suite Karaoke",
        descEn: "Ultimate private karaoke experience with premium acoustic rooms and professional sound systems.",
        descId: "Pengalaman karaoke pribadi dengan ruang akustik premium dan sistem suara profesional.",
        href: "/gallery#karaoke",
        gradient: "from-blue-500 to-cyan-400",
    },
    {
        id: "club",
        icon: Martini,
        titleEn: "Exclusive Club",
        titleId: "Klub Eksklusif",
        descEn: "Premium nightclub lounge for entertainment and exclusive gatherings in the heart of Bandung.",
        descId: "Nikmati koleksi minuman premium dan suasana eksklusif untuk gathering istimewa Anda.",
        href: "/gallery#club",
        gradient: "from-purple-500 to-pink-400",
    },
    {
        id: "spa",
        icon: Flower2,
        titleEn: "Luxury Spa",
        titleId: "Spa Mewah",
        descEn: "Ultimate wellness sanctuary with premium treatments and rejuvenation therapies.",
        descId: "Tempat wellness premium dengan terapi relaksasi dan perawatan rejuvenasi kelas dunia.",
        href: "/gallery#spa",
        gradient: "from-green-500 to-emerald-400",
    },
];

export function ServicesShowcase() {
    const { locale } = useI18n();

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-32">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-20"
            >
                <p className="text-sm font-bold text-primary-400 uppercase tracking-widest mb-4">
                    {locale === "id" ? "Tiga Layanan Premium" : "Three Premium Services"}
                </p>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6">
                    {locale === "id" ? "Pilihan Pengalaman Anda" : "Choose Your Experience"}
                </h2>
                <p className="text-surface-300 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
                    {locale === "id"
                        ? "Dari suite karaoke eksklusif hingga spa wellness mewah, Denver menawarkan pengalaman premium untuk setiap momen spesial Anda."
                        : "From exclusive karaoke suites to luxury wellness spas, Denver offers premium experiences for every special moment."}
                </p>
            </motion.div>

            {/* Service Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                {services.map((service, idx) => {
                    const Icon = service.icon;
                    return (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Link href={service.href}>
                                <div className="group relative bg-surface-900/40 border border-white/10 rounded-3xl p-8 md:p-10 hover:border-primary-500/40 transition-all duration-500 cursor-pointer overflow-hidden h-full hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] hover:bg-surface-900/60 hover:-translate-y-2">
                                    {/* Background Gradient */}
                                    <div
                                        className={cn(
                                            "absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-500",
                                            `bg-gradient-to-br ${service.gradient}`
                                        )}
                                    />

                                    {/* Icon Container */}
                                    <div className={cn(
                                        "relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br",
                                        service.gradient,
                                        "flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg"
                                    )}>
                                        <Icon size={32} className="text-white" />
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-10 space-y-4">
                                        <h3 className="font-serif text-2xl md:text-3xl text-white group-hover:text-primary-200 transition-colors">
                                            {locale === "id" ? service.titleId : service.titleEn}
                                        </h3>
                                        <p className="text-surface-300 leading-relaxed md:text-lg">
                                            {locale === "id" ? service.descId : service.descEn}
                                        </p>

                                        {/* CTA Link */}
                                        <div className="flex items-center gap-3 text-primary-400 group-hover:text-primary-300 transition-colors pt-4">
                                            <span className="font-bold uppercase text-xs tracking-widest">
                                                {locale === "id" ? "Lihat Galeri" : "View Gallery"}
                                            </span>
                                            <svg
                                                className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 5l7 7-7 7"
                                                />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Border Glow */}
                                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{
                                        boxShadow: `inset 0 0 20px rgba(212,175,55,0.1)`,
                                    }} />
                                </div>
                            </Link>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
