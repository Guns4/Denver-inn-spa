// constants/rooms.ts
// Canonical room data for Denver Inn Spa Wellness, Braga Bandung.
// One source of truth — used by RoomCard, SEO schema, and WhatsApp engine.

export interface RoomData {
    id: string;
    name: string;
    capacity: string;
    mc: string; // Minimum charge label
    whatsappMsg: string;
    images: string[];
}

export const ROOMS_DATA: RoomData[] = [
    {
        id: 'small',
        name: 'Room Small',
        capacity: '6-10 Pax',
        mc: 'Rp 5.000.000 ++',
        whatsappMsg: 'Halo Papi Baim Denver Inn Spa, saya ingin reservasi Room Small (6-10 Pax).',
        images: [
            '/images/rooms/small-1.jpg',
            '/images/rooms/small-2.jpg',
            '/images/rooms/small-3.jpg',
        ],
    },
    {
        id: 'medium',
        name: 'Room Medium',
        capacity: '6-12 Pax',
        mc: 'Rp 7.500.000 ++',
        whatsappMsg: 'Halo Papi Baim Denver Inn Spa, saya ingin reservasi Room Medium (6-12 Pax).',
        images: [
            '/images/rooms/medium-1.jpg',
            '/images/rooms/medium-2.jpg',
            '/images/rooms/medium-3.jpg',
        ],
    },
    {
        id: 'large',
        name: 'Room Large',
        capacity: '8-16 Pax',
        mc: 'Rp 10.000.000 ++',
        whatsappMsg: 'Halo Papi Baim Denver Inn Spa, saya ingin reservasi Room Large (8-16 Pax).',
        images: [
            '/images/rooms/large-1.jpg',
            '/images/rooms/large-2.jpg',
            '/images/rooms/large-3.jpg',
        ],
    },
    {
        id: 'vip-1',
        name: 'Room VIP 1',
        capacity: '15-40 Pax',
        mc: 'Rp 15.000.000',
        whatsappMsg: 'Halo Papi Baim Denver Inn Spa, saya ingin reservasi Room VIP 1 (15-40 Pax).',
        images: [
            '/images/rooms/vip1-1.jpg',
            '/images/rooms/vip1-2.jpg',
            '/images/rooms/vip1-3.jpg',
        ],
    },
    {
        id: 'vip-2',
        name: 'Room VIP 2',
        capacity: '20-50 Pax',
        mc: 'Rp 15.000.000',
        whatsappMsg: 'Halo Papi Baim Denver Inn Spa, saya ingin reservasi Room VIP 2 (20-50 Pax).',
        images: [
            '/images/rooms/vip2-1.jpg',
            '/images/rooms/vip2-2.jpg',
            '/images/rooms/vip2-3.jpg',
        ],
    },
];

export const WA_NUMBER = '628112251337';
