import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { cookies } from "next/headers";
import "./globals.css";
import { cn } from "@/lib/utils";
import { GA_ID } from "@/lib/analytics";
import { Providers } from "./providers";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/booking/MobileStickyBar";
import { OfflineNotification } from "@/components/OfflineNotification";
import { LocationToast } from "@/components/LocationToast";
import { JsonLd } from "@/components/JsonLd";
import { Preloader } from "@/components/Preloader";
import { AudioToggle } from "@/components/AudioToggle";
import { CustomCursor } from "@/components/CustomCursor";
import Image from "next/image";
import { type Locale } from "@/i18n/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
    metadataBase: new URL("https://denver-club.vercel.app"),
    title: {
        template: "%s | Denver Inn Spa",
        default: "Denver Inn Spa | Luxury Spa & Resort Kota Bandung",
    },
    description: "Denver Inn Spa — Luxury Wellness Spa & Resort di Komp. Banceuy Permai, Jl. ABC No.112, Braga, Kota Bandung 40111. Pengalaman spa eksklusif dengan treatment premium, private spa suites, dan layanan butler profesional. Tempat sempurna untuk relaksasi dan rejuvenasi di pusat Kota Bandung.",
    keywords: ["Spa Bandung Premium", "Luxury Spa Braga", "Wellness Resort Kota Bandung", "Spa VIP Bandung", "Private Spa Suite Braga", "Spa Treatment Bandung", "Denver Inn Spa Bandung"],
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const cookieStore = await cookies();
    const locale = cookieStore.get("NEXT_LOCALE")?.value as Locale | undefined;

    return (
        <html lang="en">
            <body className={cn(inter.variable, playfair.variable, "font-sans bg-surface-950 text-surface-50 antialiased selection:bg-primary-500/30 selection:text-primary-200")}>
                {/* ── Google Analytics 4 ── Set NEXT_PUBLIC_GA_ID in .env.local */}
                {GA_ID && (
                    <>
                        <Script
                            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                            strategy="afterInteractive"
                        />
                        <Script id="ga4-init" strategy="afterInteractive">
                            {`
                                window.dataLayer = window.dataLayer || [];
                                function gtag(){dataLayer.push(arguments);}
                                gtag('js', new Date());
                                gtag('config', '${GA_ID}', { page_path: window.location.pathname });
                            `}
                        </Script>
                    </>
                )}

                <JsonLd />

                {/* Pre-loader — renders above all content, exits via slide-up */}
                <Preloader />

                <Providers initialLocale={locale}>
                    <SmoothScroll>
                        {/* Global Background */}
                        <div className="fixed inset-0 z-[-1]">
                            <Image
                                src="/images/hero-bg.png"
                                alt="Background"
                                fill
                                className="object-cover"
                                priority
                                quality={90}
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-surface-950/70" />
                        </div>

                        <Navbar />

                        {/* Main Content */}
                        <div className="relative z-10 min-h-screen">
                            {children}
                        </div>

                        <Footer />
                        <MobileStickyBar />
                        <OfflineNotification />
                        <LocationToast />
                        <AudioToggle />
                        <CustomCursor />
                    </SmoothScroll>
                </Providers>
            </body>
        </html>
    );
}
