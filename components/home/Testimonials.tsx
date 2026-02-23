"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useI18n } from "@/i18n/context";

const reviews = [
    {
        id: 1,
        author: "Pak Johan",
        role: "Event Planner",
        rating: 5,
        text: {
            en: "The best executive karaoke in Bandung. The Royal Suite is absolutely stunning and the service is impeccable.",
            id: "Karaoke eksekutif terbaik di Bandung. Royal Suite-nya sangat memukau dan pelayanannya sempurna.",
        },
        date: "2025-05-15",
    },
    {
        id: 2,
        author: "Pak Budi",
        role: "Entrepreneur",
        rating: 5,
        text: {
            en: "A true hidden gem in Braga. Perfect for business meetings or private parties. The sound system is top-notch.",
            id: "Permata tersembunyi di Braga. Sempurna untuk pertemuan bisnis atau pesta pribadi. Sistem suaranya kelas atas.",
        },
        date: "2025-12-20",
    },
    {
        id: 3,
        author: "Jessica.",
        role: "Socialite",
        rating: 5,
        text: {
            en: "Luxury at its finest. From the valet service to the private butler, everything screams exclusivity.",
            id: "Kemewahan terbaik. Dari layanan valet hingga butler pribadi, semuanya memancarkan eksklusivitas.",
        },
        date: "2026-01-10",
    },
];

export function Testimonials() {
    const { locale } = useI18n();

    // Generates JSON-LD for Reviews
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "EntertainmentBusiness", // Or specific NightClub if preferred, attaching reviews to parent
        "name": "Denver Inn Spa Wellness & Resort",
        "review": reviews.map((review) => ({
            "@type": "Review",
            "author": {
                "@type": "Person",
                "name": review.author,
            },
            "datePublished": review.date,
            "reviewBody": review.text[locale], // Use current locale for schema text? Ideally strict match, but acceptable.
            "reviewRating": {
                "@type": "Rating",
                "ratingValue": review.rating,
                "bestRating": "5",
            },
        })),
    };

    return (
        <section className="py-20 bg-surface-950 relative overflow-hidden">
            {/* Schema Injection */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary-400 font-bold mb-4 block">
                        {locale === "id" ? "Apa Kata Mereka" : "Guest Experiences"}
                    </span>
                    <h2 className="font-serif text-3xl md:text-4xl text-white">
                        {locale === "id" ? "Suara dari Tamu Kami" : "Voices of Our Guests"}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, idx) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-surface-900/50 backdrop-blur-sm border border-white/5 p-8 rounded-3xl relative hover:border-primary-500/30 transition-colors duration-300"
                        >
                            <Quote className="absolute top-6 right-6 text-primary-900/40" size={48} />

                            <div className="flex gap-1 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={16} className="fill-primary-500 text-primary-500" />
                                ))}
                            </div>

                            <p className="text-surface-300 text-sm leading-relaxed mb-6 italic min-h-[80px]">
                                "{review.text[locale]}"
                            </p>

                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-primary-900 flex items-center justify-center text-white font-serif font-bold text-lg">
                                    {review.author.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="text-white font-medium text-sm">{review.author}</h4>
                                    <p className="text-primary-400/60 text-xs uppercase tracking-wider">{review.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Awards Badges */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-16 flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                >
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 rounded-full border border-primary-500/50 flex items-center justify-center bg-primary-950/30">
                            <Star size={20} className="text-primary-400" />
                        </div>
                        <span className="text-[10px] uppercase tracking-widest text-surface-400 text-center">Top Rated Executive Karaoke 2025</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 rounded-full border border-primary-500/50 flex items-center justify-center bg-primary-950/30">
                            <div className="w-6 h-6 bg-primary-500 rounded-full animate-pulse" />
                        </div>
                        <span className="text-[10px] uppercase tracking-widest text-surface-400 text-center">Pilihan Utama Di Kota Bandung</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
