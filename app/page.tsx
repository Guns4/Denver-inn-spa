import { Hero } from '@/components/home/Hero';
import { LocationSection } from '@/components/home/LocationSection';
import { Testimonials } from '@/components/home/Testimonials';
import { ServicesClient } from '@/components/rooms/ServicesClient';
import { GalleryClient } from '@/components/gallery/GalleryClient';
import { ServicesShowcase } from '@/components/home/ServicesShowcase';

export default function Home() {
    return (
        <main className="space-y-20 md:space-y-32">
            <Hero />

            {/* Services Overview */}
            <div id="services-overview" className="pt-20">
                <ServicesShowcase />
            </div>

            {/* Services Section */}
            <div id="services-section" className="pt-20">
                <ServicesClient />
            </div>

            {/* Gallery Section */}
            <div id="gallery-section" className="pt-20">
                <GalleryClient />
            </div>

            <Testimonials />
            <LocationSection />
        </main>
    );
}
