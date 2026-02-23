// lib/whatsapp.ts
// Direct-to-WhatsApp booking link generator with bilingual messages

export type Locale = "en" | "id";

const WA_NUMBER = "628112251337"; // +62 811-2251-337

interface WALinkOptions {
    roomName: string;
    priceFormatted: string;
    locale: Locale;
}

const messageTemplate = {
    en: (roomName: string, price: string) =>
        `Hello Denver Inn Spa 👋\n\nI would like to book the *${roomName}* suite for tonight.\n\n💰 Price: *${price}/hr*\n\nI am aware you are located at *Jl. ABC No.112, Braga*. Thank you! 🙏`,

    id: (roomName: string, price: string) =>
        `Halo Denver Inn Spa 👋\n\nSaya ingin reservasi suite *${roomName}* untuk malam ini.\n\n💰 Harga: *${price}/jam*\n\nSaya tahu lokasi di *Jl. ABC No.112, Braga*. Terima kasih! 🙏`,
};

/**
 * Generates a WhatsApp click-to-chat deep link with a pre-filled, bilingual message.
 *
 * @param roomName  Localized room name (e.g. "Royal Suite")
 * @param price     Formatted price string (e.g. "Rp 3.500.000")
 * @param locale    "en" | "id"
 * @returns         Fully-encoded WhatsApp web API URL
 *
 * @example
 * const url = generateWhatsAppLink("Royal Suite", "Rp 3.500.000", "en");
 * // → "https://wa.me/628112251337?text=Hi%20Papih..."
 */
export function generateWhatsAppLink(
    roomName: string,
    price: string,
    locale: Locale
): string {
    const message = messageTemplate[locale](roomName, price);
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${WA_NUMBER}?text=${encoded}`;
}
