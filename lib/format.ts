// lib/format.ts
// Utility functions for formatting

/**
 * Format a number as IDR currency with proper Indonesian formatting.
 * e.g., 2500000 → "Rp 2.500.000"
 */
export function formatIDR(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

/**
 * Format IDR per hour label
 * e.g., 2500000 → "Rp 2.500.000 / jam"
 */
export function formatIDRPerHour(amount: number, locale: "id" | "en" = "id"): string {
    const formatted = formatIDR(amount);
    return locale === "id" ? `${formatted} / jam` : `${formatted} / hr`;
}

/**
 * Format capacity range nicely
 * e.g., { min: 2, max: 8 } → "2–8 orang" or "2–8 guests"
 */
export function formatCapacity(
    capacity: [number, number] | { min: number; max: number },
    locale: "id" | "en" = "id"
): string {
    const unit = locale === "id" ? "orang" : "guests";
    const [min, max] = Array.isArray(capacity)
        ? capacity
        : [capacity.min, capacity.max];
    return `${min}–${max} ${unit}`;
}
