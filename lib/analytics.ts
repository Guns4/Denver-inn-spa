// lib/analytics.ts
// Conversion tracking utilities for Denver Inn Spa
// Supports Google Analytics 4 (gtag) + Plausible as a fallback

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
        plausible?: (event: string, options?: { props?: Record<string, string | number> }) => void;
    }
}

// GA4 Measurement ID — set real ID in .env.local as NEXT_PUBLIC_GA_ID
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

interface BookingEventProps {
    roomId: string;
    roomName: string;
    pricePerHour: number;
    locale: string;
    channel: "whatsapp" | "form";
}

/**
 * Fires a conversion event BEFORE navigating to WhatsApp or submitting the form.
 * Safe to call in any client component — silently skips if no analytics loaded.
 */
export function trackBookingAttempt({
    roomId,
    roomName,
    pricePerHour,
    locale,
    channel,
}: BookingEventProps): void {
    if (typeof window === "undefined") return;

    // ── Google Analytics 4 ──────────────────────────────────────────────────
    if (window.gtag) {
        window.gtag("event", "booking_attempt", {
            event_category: "Booking",
            event_label: roomName,
            room_id: roomId,
            room_name: roomName,
            price_idr: pricePerHour,
            channel,
            locale,
            currency: "IDR",
            value: pricePerHour,
        });
    }

    // ── Plausible ────────────────────────────────────────────────────────────
    if (window.plausible) {
        window.plausible("Booking Attempt", {
            props: {
                room: roomName,
                channel,
                locale,
                price: pricePerHour,
            },
        });
    }

    // ── Dev Logging ──────────────────────────────────────────────────────────
    if (process.env.NODE_ENV !== "production") {
        console.info(`[Analytics] booking_attempt`, { roomId, roomName, pricePerHour, channel, locale });
    }
}
