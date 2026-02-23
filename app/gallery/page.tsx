import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
    title: "Gallery – DENVER INN SPA | Karaoke, Club & Spa",
    description: "Explore the beauty of DENVER INN SPA. Discover our premium Karaoke Suites, Exclusive Club, and Luxury Spa spaces in Bandung.",
    openGraph: {
        title: "Gallery – DENVER INN SPA",
        description: "Experience the elegance of our three premium services through stunning imagery.",
        images: ["/images/hero-bg.png"],
    },
};

export default function GalleryPage() {
    return (
        <main className="pt-28 pb-24">
            <GalleryClient />
        </main>
    );
}
