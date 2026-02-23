export function JsonLd() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "HealthAndBeautyBusiness",
                "@id": "https://denver-club.vercel.app/#spa",
                "name": "Denver Inn Spa Luxury Wellness & Resort",
                "image": "https://denver-club.vercel.app/images/hero-bg.png",
                "url": "https://denver-inn.vercel.app",
                "telephone": "+628112251337",
                "priceRange": "$$$",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Komp. Banceuy Permai, Jl. ABC No.112, Braga",
                    "addressLocality": "Bandung",
                    "postalCode": "40111",
                    "addressCountry": "ID"
                },
                "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": -6.919841,
                    "longitude": 107.6074543
                },
                "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                        "Sunday"
                    ],
                    "opens": "16:00",
                    "closes": "03:00"
                },
                "sameAs": [
                    "https://www.instagram.com/denverclubbandung",
                    "https://g.page/denver-club-bandung"
                ]
            },
            {
                "@type": "LocalBusiness",
                "@id": "https://denver-club.vercel.app/#spa-service",
                "name": "Denver Inn Spa Wellness Center",
                "parentOrganization": { "@id": "https://denver-club.vercel.app/#spa" },
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Komp. Banceuy Permai, Jl. ABC No.112, Braga",
                    "addressLocality": "Bandung",
                    "postalCode": "40111",
                    "addressCountry": "ID"
                },
                "priceRange": "$$$",
                "image": "https://denver-club.vercel.app/images/rooms/signature-1.jpg"
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
