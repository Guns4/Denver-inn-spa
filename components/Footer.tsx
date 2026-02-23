"use client";

import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/i18n/context";
import { MapPin, Phone, Copy, Check, Instagram, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { useState, useCallback } from "react";

// TikTok icon (not in lucide)
function TikTokIcon({ size = 18 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
    );
}

// WhatsApp icon
function WhatsAppIcon({ size = 18 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

const copy = {
    en: {
        tagline: "The Pinnacle of Executive Entertainment",
        nav: "Navigation",
        legal: "Compliance",
        contact: "Contact",
        links: [
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Gallery", href: "/gallery" },
        ],
        legalLinks: [
            { label: "Privacy Policy", href: "/legal/privacy" },
            { label: "Terms & Conditions", href: "/legal/terms" },
        ],
        address: "Komp. Banceuy Permai, Jl. ABC No.112, Braga, Kec. Sumur Bandung, Kota Bandung, Jawa Barat 40111",
        mapsUrl: "https://maps.google.com/?q=Komplek+Banceuy+Permai+Bandung",
        viewMap: "Open in Maps",
        rights: "All rights reserved.",
        area: "Local",
    },
    id: {
        tagline: "Puncak Hiburan Eksekutif",
        nav: "Navigasi",
        legal: "Legal",
        contact: "Kontak",
        links: [
            { label: "Beranda", href: "/" },
            { label: "Layanan", href: "/services" },
            { label: "Galeri", href: "/gallery" },
        ],
        legalLinks: [
            { label: "Kebijakan Privasi", href: "/legal/privacy" },
            { label: "Syarat & Ketentuan", href: "/legal/terms" },
        ],
        address: "Komp. Banceuy Permai, Jl. ABC No.112, Braga, Kec. Sumur Bandung, Kota Bandung, Jawa Barat 40111",
        mapsUrl: "https://maps.google.com/?q=Komplek+Banceuy+Permai+Bandung",
        viewMap: "Buka Peta",
        rights: "Hak cipta dilindungi undang-undang.",
        area: "Area",
    },
} as const;

const socials = [
    { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/iqbal_rmadhan_denver" },
    { icon: TikTokIcon, label: "TikTok", href: "https://www.tiktok.com/@iqbl_rmdhan" },
    { icon: WhatsAppIcon, label: "WhatsApp", href: "https://wa.me/628112251337" },
];

export function Footer() {
    const { locale } = useI18n();
    const t = copy[locale];
    const [copied, setCopied] = useState(false);

    const handleCopyAddress = useCallback(async () => {
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(12);
        }
        try {
            await navigator.clipboard.writeText(t.address);
            setCopied(true);
            toast.success('Address copied. See you at Denver Inn Spa.', {
                duration: 4000,
                position: 'bottom-center',
                icon: '📍',
            });
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Fallback for older browsers
            const el = document.createElement('textarea');
            el.value = t.address;
            document.body.appendChild(el);
            el.select();
            document.execCommand('copy');
            document.body.removeChild(el);
            toast.success('Address copied. See you at Denver Inn Spa.', {
                duration: 4000,
                position: 'bottom-center',
                icon: '📍',
            });
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        }
    }, [t.address]);

    return (
        <footer className="relative mt-32 border-t border-white/5 bg-surface-950">
            {/* Top Gradient Line */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

                    {/* 1. Brand (4 cols) */}
                    <div className="lg:col-span-4 space-y-6">
                        <Link href="/" className="inline-flex items-center gap-3 group">
                            <div className="relative w-12 h-12 opacity-80 group-hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                                <Image src="/images/logo.png" alt="Denver Inn Spa" fill className="object-contain" />
                            </div>
                            <span className="font-serif text-2xl text-white/90 tracking-widest group-hover:text-white transition-colors">
                                DENVER
                            </span>
                        </Link>
                        <p className="text-surface-400 text-sm leading-relaxed max-w-sm">
                            {t.tagline}. Experiences crafted for the elite.
                        </p>
                        <div className="flex gap-4 pt-2">
                            {socials.map(({ icon: Icon, label, href }) => (
                                <Link
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    onClick={() => {
                                        if (typeof navigator !== 'undefined' && navigator.vibrate) {
                                            navigator.vibrate(10);
                                        }
                                    }}
                                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-surface-400 hover:text-primary-400 transition-all duration-300 border border-white/5 hover:border-primary-500/30"
                                >
                                    <Icon size={18} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* 2. Links (2 cols) */}
                    <div className="lg:col-span-2">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-primary-500 mb-6">{t.nav}</h4>
                        <ul className="space-y-3">
                            {t.links.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm text-surface-300 hover:text-white transition-colors duration-200">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 3. Legal + Local (2 cols) */}
                    <div className="lg:col-span-2">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-primary-500 mb-6">{t.legal}</h4>
                        <ul className="space-y-3 mb-8">
                            {t.legalLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm text-surface-300 hover:text-white transition-colors duration-200">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <h4 className="text-xs font-bold uppercase tracking-widest text-primary-500 mb-6">{t.area}</h4>
                        <ul className="space-y-3">
                            <li><a href="https://maps.google.com/?q=Braga+Bandung" target="_blank" rel="noopener noreferrer" className="text-sm text-surface-300 hover:text-white transition-colors">Braga</a></li>
                            <li><a href="https://maps.google.com/?q=Banceuy+Bandung" target="_blank" rel="noopener noreferrer" className="text-sm text-surface-300 hover:text-white transition-colors">Banceuy</a></li>
                            <li><a href="https://maps.google.com/?q=Sumur+Bandung" target="_blank" rel="noopener noreferrer" className="text-sm text-surface-300 hover:text-white transition-colors">Sumur Bandung</a></li>
                        </ul>
                    </div>

                    {/* 4. Contact & Map (4 cols) */}
                    <div className="lg:col-span-4 space-y-6">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-primary-500 mb-2">{t.contact}</h4>

                        <a
                            href={t.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                                if (typeof navigator !== 'undefined' && navigator.vibrate) {
                                    navigator.vibrate(15);
                                }
                            }}
                            className="block group relative w-full h-32 rounded-2xl overflow-hidden border border-white/10 hover:border-primary-500/50 transition-colors"
                        >
                            {/* Map Placeholder Visual */}
                            <Image
                                src="/images/hero-bg.png"
                                alt="Location Map"
                                fill
                                className="object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-white text-xs font-medium">
                                    <MapPin size={14} className="text-primary-500" />
                                    Bandung, ID
                                </div>
                                <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0 duration-300">
                                    {t.viewMap} <ArrowUpRight size={10} />
                                </div>
                            </div>
                        </a>

                        <div className="space-y-3 text-sm text-surface-300">
                            {/* Clickable address — copies to clipboard */}
                            <button
                                onClick={handleCopyAddress}
                                title="Click to copy address"
                                className="group flex items-start gap-2 text-left leading-relaxed opacity-80 hover:opacity-100 transition-opacity w-full cursor-pointer"
                            >
                                <span className="mt-0.5 shrink-0">
                                    {copied
                                        ? <Check size={14} className="text-emerald-400" />
                                        : <Copy size={14} className="text-primary-500 group-hover:text-primary-400 transition-colors" />
                                    }
                                </span>
                                <span className="group-hover:text-white transition-colors duration-200">
                                    {t.address}
                                </span>
                            </button>
                            <div className="flex flex-col gap-2 pt-2">
                                <a
                                    href="tel:+628112251337"
                                    onClick={() => {
                                        if (typeof navigator !== 'undefined' && navigator.vibrate) {
                                            navigator.vibrate(12);
                                        }
                                    }}
                                    className="flex items-center gap-2 hover:text-white transition-colors"
                                >
                                    <Phone size={14} className="text-primary-500" /> +62 811-2251-337
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-surface-500">
                    <p>&copy; {new Date().getFullYear()} Denver Inn Spa. {t.rights}</p>
                    <div className="flex items-center gap-6">
                        <span className="opacity-50">By <a href="https://www.ligunsentertainment.agency/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Liguns Entertainment</a></span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
