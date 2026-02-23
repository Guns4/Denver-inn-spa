"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useI18n } from "@/i18n/context";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { trackBookingAttempt } from "@/lib/analytics";

const label = { en: "Reserve Private Suite", id: "Reservasi Suite Privat" };

// Elegant monochrome/gold WhatsApp icon
function WAIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

export function MobileStickyBar() {
    const { locale } = useI18n();
    const { scrollY } = useScroll();
    const [isVisible, setIsVisible] = useState(true);
    const lastScrollY = useRef(0);

    // Smart Scroll Logic: Hide on scroll down, Show on scroll up
    useMotionValueEvent(scrollY, "change", (latest) => {
        const direction = latest > lastScrollY.current ? "down" : "up";

        // Always show at the very top (optional, but good UX)
        if (latest < 100) {
            setIsVisible(true);
        } else if (direction === "down" && latest > 100) {
            setIsVisible(false);
        } else if (direction === "up") {
            setIsVisible(true);
        }

        lastScrollY.current = latest;
    });

    const waLink = generateWhatsAppLink(
        locale === "id" ? "Suite Denver Inn Spa" : "Denver Inn Spa Suite",
        "",
        locale
    );

    function handleClick() {
        // Haptic Feedback
        if (typeof navigator !== "undefined" && navigator.vibrate) {
            navigator.vibrate(15); // Light tap
        }

        trackBookingAttempt({
            roomId: "sticky_bar",
            roomName: "Sticky Bar Inquiry",
            pricePerHour: 0,
            locale,
            channel: "whatsapp",
        });

        window.open(waLink, "_blank", "noopener,noreferrer");
    }

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed bottom-0 left-0 right-0 z-50 md:hidden pb-safe px-4 pt-3 pb-4 bg-gradient-to-t from-surface-950 via-surface-950/95 to-transparent pointer-events-none"
                >
                    <button
                        onClick={handleClick}
                        className="pointer-events-auto w-full flex items-center justify-center gap-3 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-surface-950 font-bold uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(212,175,55,0.3)] active:scale-[0.98] transition-transform"
                    >
                        <WAIcon />
                        {label[locale]}
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
