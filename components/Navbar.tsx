"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
    const { t } = useI18n();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const menuItems = [
        { label: t.nav.home, href: "/" },
        { label: t.nav.services, href: "/services" },
        { label: t.nav.gallery, href: "/gallery" },
    ];

    return (
        <>
            <nav
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 py-4",
                    isScrolled
                        ? "bg-white/5 backdrop-blur-lg border-b border-white/10 shadow-lg py-3"
                        : "bg-transparent py-5"
                )}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="relative z-50 flex items-center gap-2">
                        <div className="relative w-10 h-10 md:w-12 md:h-12">
                            <Image
                                src="/images/logo.png"
                                alt="Denver Inn Spa Logo"
                                fill
                                className="object-contain"
                                sizes="(max-width: 768px) 40px, 48px"
                            />
                        </div>
                        <span className={cn(
                            "font-serif text-lg tracking-widest text-white transition-opacity duration-300",
                            isScrolled ? "opacity-100" : "opacity-0 md:opacity-100" // Hide text initially on mobile if needed, or adjust
                        )}>
                            DENVER
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {menuItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm uppercase tracking-widest text-surface-300 hover:text-primary-300 transition-colors duration-300 font-medium relative group"
                            >
                                {item.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary-400 transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}
                    </div>

                    {/* Actions & Mobile Toggle */}
                    <div className="flex items-center gap-4">
                        <div className="hidden md:block">
                            <LanguageSwitcher />
                        </div>

                        <button 
                            className="hidden md:block px-6 py-2 bg-gradient-to-r from-primary-400 to-primary-600 text-white text-xs font-bold uppercase tracking-widest rounded-2xl hover:shadow-[0_0_20px_rgba(212,175,55,0.6)] transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-transparent"
                            onClick={() => {
                                if (typeof navigator !== 'undefined' && navigator.vibrate) {
                                    navigator.vibrate([15, 10, 15]);
                                }
                            }}
                        >
                            {t.nav.book}
                        </button>

                        {/* Mobile Menu Toggle (Optimized Touch Target 48px x 48px - WCAG AA) */}
                        <button
                            onClick={() => {
                                setIsMobileMenuOpen(!isMobileMenuOpen);
                                // Haptic feedback on toggle
                                if (typeof navigator !== 'undefined' && navigator.vibrate) {
                                    navigator.vibrate(15);
                                }
                            }}
                            className="md:hidden text-white w-12 h-12 flex items-center justify-center rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 z-50"
                            aria-label="Toggle navigation menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-surface-950/80 backdrop-blur-xl md:hidden flex flex-col items-center justify-center space-y-8"
                    >
                        <div className="absolute top-24">
                            <LanguageSwitcher />
                        </div>

                        <nav className="flex flex-col items-center gap-8">
                            {menuItems.map((item, index) => (
                                <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + index * 0.1 }}
                                >
                                    <Link
                                        href={item.href}
                                        onClick={() => {
                                            setIsMobileMenuOpen(false);
                                            if (typeof navigator !== 'undefined' && navigator.vibrate) {
                                                navigator.vibrate(10);
                                            }
                                        }}
                                        className="text-2xl font-serif text-white hover:text-primary-300 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-lg px-4 py-2"
                                    >
                                        {item.label}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + menuItems.length * 0.1 }}
                                className="mt-8"
                            >
                                <button 
                                    className="px-8 py-3 bg-gradient-to-r from-primary-400 to-primary-600 text-white text-sm font-bold uppercase tracking-widest rounded-2xl shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        if (typeof navigator !== 'undefined' && navigator.vibrate) {
                                            navigator.vibrate([15, 10, 15]);
                                        }
                                    }}
                                >
                                    {t.nav.book}
                                </button>
                            </motion.div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
