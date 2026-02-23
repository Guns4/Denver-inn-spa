export type Tier = "executive" | "signature" | "royal" | "vvip";
export type Locale = "en" | "id";

export interface RoomCategory {
    id: string;
    tier: Tier;
    name: Record<Locale, string>;
    description: Record<Locale, string>;
    capacity: [number, number]; // [min, max]
    features: Record<Locale, string[]>;
    pricePerHour: number;
    images: string[];
}

export const rooms: RoomCategory[] = [
    {
        id: "executive",
        tier: "executive",
        name: {
            en: "Executive Room",
            id: "Executive Room",
        },
        description: {
            en: "An intimate sanctuary for private affairs. Pristine acoustics in a secluded setting.",
            id: "Tempat perlindungan intim untuk urusan pribadi. Akustik murni dalam suasana Mewah.",
        },
        capacity: [4, 6],
        features: {
            en: ["Bose L1 Compact System", "En-suite Powder Room", "Butler Service", "High-Speed Wi-Fi"],
            id: ["Sistem Bose L1 Compact", "Kamar Rias Dalam", "Layanan Butler", "Wi-Fi Kecepatan Tinggi"],
        },
        pricePerHour: 750000,
        images: ["/images/rooms/executive-1.jpg", "/images/rooms/executive-2.jpg"],
    },
    {
        id: "signature",
        tier: "signature",
        name: {
            en: "Signature Suite",
            id: "Signature Suite",
        },
        description: {
            en: "The quintessential Denver experience. Curated ambiance for the discerning elite of Bandung.",
            id: "Pengalaman Denver yang hakiki. Suasana pilihan untuk elit yang bijaksana di Kota Bandung.",
        },
        capacity: [8, 12],
        features: {
            en: ["Bose L1 Model II System", "Private Mini Bar", "Dedicated Butler", "Smart Room Control"],
            id: ["Sistem Bose L1 Model II", "Mini Bar Pribadi", "Butler Dedikasi", "Kontrol Ruangan Pintar"],
        },
        pricePerHour: 1500000,
        images: ["/images/rooms/signature-1.jpg", "/images/rooms/signature-2.jpg"],
    },
    {
        id: "royal",
        tier: "royal",
        name: {
            en: "Royal Suite",
            id: "Royal Suite",
        },
        description: {
            en: "A majestic setting designed for grand celebrations and VIP indulgences in Bandung City.",
            id: "Pengaturan megah yang dirancang untuk perayaan besar dan kesenangan VIP di Kota Bandung.",
        },
        capacity: [15, 20],
        features: {
            en: ["Double Bose F1 Flex Array", "Dining Area", "Private Restroom", "Performance Stage"],
            id: ["Ganda Bose F1 Flex Array", "Area Makan", "Toilet Pribadi", "Panggung Pertunjukan"],
        },
        pricePerHour: 2800000,
        images: ["/images/rooms/royal-1.jpg", "/images/rooms/royal-2.jpg"],
    },
    {
        id: "vvip",
        tier: "vvip",
        name: {
            en: "The VVIP Grand Ballroom",
            id: "The VVIP Grand Ballroom",
        },
        description: {
            en: "The zenith of nightlife luxury. A private ballroom for legendary events in Bandung City.",
            id: "Puncak kemewahan kehidupan malam. Ballroom pribadi untuk acara legendaris di Kota Bandung.",
        },
        capacity: [30, 50],
        features: {
            en: ["Concert-Grade Audio (L-Acoustics)", "Private DJ Booth", "Full Bar & Lounge", "Secret Entrance"],
            id: ["Audio Kelas Konser (L-Acoustics)", "Booth DJ Pribadi", "Bar Lengkap & Lounge", "Pintu Masuk Rahasia"],
        },
        pricePerHour: 5000000,
        images: ["/images/rooms/vvip-1.jpg", "/images/rooms/vvip-2.jpg"],
    },
];

// NOTE for SEO: 
// Images in this file should be rendered with alt texts like:
// "Interior [Room Name] Denver Inn Spa Wellness Bandung"
