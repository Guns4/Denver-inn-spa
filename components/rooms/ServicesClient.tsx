'use client';

import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/context';
import { ROOMS_DATA } from '@/constants/rooms';
import { RoomCard } from './RoomCard';

const copy = {
    en: {
        eyebrow: 'Our Suites',
        heading: 'Choose Your Stage',
        sub: 'From intimate sessions to grand celebrations — we have the perfect room for every occasion.',
    },
    id: {
        eyebrow: 'Pilihan Ruangan',
        heading: 'Pilih Panggung Anda',
        sub: 'Dari sesi intim hingga perayaan meriah — kami punya ruangan yang sempurna untuk setiap momen.',
    },
} as const;

export function ServicesClient() {
    const { locale } = useI18n();
    const t = copy[locale];

    return (
        <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                className="text-center mb-14"
            >
                <p className="text-xs uppercase tracking-[0.3em] text-amber-500 font-bold mb-4">
                    {t.eyebrow}
                </p>
                <h2 className="font-serif text-4xl md:text-5xl text-white mb-4 leading-tight">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-amber-100">
                        {t.heading}
                    </span>
                </h2>
                <p className="text-zinc-400 max-w-xl mx-auto">{t.sub}</p>
            </motion.div>

            {/* Room Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                {ROOMS_DATA.map((room, index) => (
                    <RoomCard key={room.id} room={room} index={index} />
                ))}
            </div>
        </section>
    );
}
