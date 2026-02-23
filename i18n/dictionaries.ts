interface Dictionary {
    common: {
        brand: string;
        whatsapp: string;
    };
    nav: {
        home: string;
        rooms: string;
        services: string;
        gallery: string;
        book: string;
    };
    hero: {
        title: string;
        subtitle: string;
        cta: string;
    };
}

const dictionaries: Record<string, Dictionary> = {
    en: {
        common: {
            brand: "DENVER INN SPA",
            whatsapp: "Contact via WhatsApp",
        },
        nav: {
            home: "Home",
            rooms: "Suites & Rooms",
            services: "Services",
            gallery: "The Denver Experience",
            book: "Reserve Suite",
        },
        hero: {
            title: "\nPremier Executive",
            subtitle: "Step into a world of unrivaled harmony and tailored luxury in Kota Bandung. A sanctuary of acoustic perfection designed to transcend the ordinary executive experience.",
            cta: "Reserve Your Private Suite",
        },
    },
    id: {
        common: {
            brand: "DENVER INN SPA",
            whatsapp: "Hubungi via WhatsApp",
        },
        nav: {
            home: "Beranda",
            rooms: "Suite & Room",
            services: "Layanan",
            gallery: "Pengalaman Denver",
            book: "Reservasi Suite",
        },
        hero: {
            title: "\nPremier Executive",
            subtitle: "Masuki dunia harmoni dan kemewahan tak tertandingi di Kota Bandung. Destinasi karaoke eksekutif dengan akustik sempurna dan layanan bespoke untuk pengalaman pribadi yang melampaui ekspektasi.",
            cta: "Reservasi Suite Privat Anda",
        },
    },
};

export const getDictionary = (locale: string): Dictionary => {
    return dictionaries[locale] ?? dictionaries.en;
};
