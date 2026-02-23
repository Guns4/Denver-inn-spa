import type { Metadata } from "next";
import { ServicesClient } from "@/components/rooms/ServicesClient";

export const metadata: Metadata = {
    title: "Our Services – DENVER INN SPA | Executive Karaoke Bandung",
    description:
        "Explore our curated room categories — from Executive to VVIP Grand Ballroom. Premium acoustics, bespoke service, and unforgettable experiences.",
    openGraph: {
        title: "Our Services – DENVER INN SPA",
        description: "Four tiers of luxury. Choose your experience.",
        images: ["/images/hero-bg.png"],
    },
};

export default function ServicesPage() {
    return (
        <main className="pt-28 pb-24">
            <ServicesClient />
        </main>
    );
}
