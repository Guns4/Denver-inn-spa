import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy - DENVER INN SPA",
    description: "Kebijakan Privasi Denver Inn Spa Wellness Kota Bandung. Kami menjaga kerahasiaan data reservasi VVIP Anda.",
};

export default function PrivacyPage() {
    const lastUpdated = "Februari 2026"; // Berdasarkan tanggal saat ini

    return (
        <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen bg-black">
            <header className="mb-12">
                <h1 className="text-4xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F7E7CE] mb-4">
                    Privacy Policy
                </h1>
                <p className="text-zinc-500 italic">Terakhir diperbarui: {lastUpdated}</p>
            </header>

            <div className="prose prose-invert prose-gold max-w-none text-zinc-300 space-y-8">
                <section>
                    <h2 className="text-2xl font-serif text-white border-b border-zinc-800 pb-2">1. Komitmen Privasi Kami</h2>
                    <p>
                        Di <strong>DENVER INN SPA</strong>, kami memahami bahwa privasi adalah kemewahan tertinggi. Kami berkomitmen untuk melindungi informasi pribadi Anda dengan standar keamanan digital yang ketat, memastikan pengalaman wellness eksklusif Anda tetap bersifat pribadi dan aman.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-white border-b border-zinc-800 pb-2">2. Informasi yang Kami Kumpulkan</h2>
                    <p>Kami mengumpulkan informasi minimal yang diperlukan untuk memproses reservasi VVIP Anda, termasuk:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Identitas dasar (Nama).</li>
                        <li>Informasi kontak (Nomor WhatsApp) untuk koordinasi kedatangan.</li>
                        <li>Preferensi layanan (Tipe Room: Small, Medium, Large, atau VIP).</li>
                        <li>Data teknis otomatis (IP Address dan Cookies) untuk meningkatkan performa website kami di Vercel.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-white border-b border-zinc-800 pb-2">3. Penggunaan Data</h2>
                    <p>Data Anda digunakan secara eksklusif untuk:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Memvalidasi reservasi dan ketersediaan suite pilihan Anda.</li>
                        <li>Komunikasi langsung via asisten pribadi kami melalui WhatsApp.</li>
                        <li>Personalisasi pengalaman Anda selama berada di Denver Inn Spa Kota Bandung.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-white border-b border-zinc-800 pb-2">4. Keamanan & Penyimpanan</h2>
                    <p>
                        Seluruh data reservasi dikelola menggunakan infrastruktur <strong>Supabase</strong> yang terenkripsi dan aman. Kami tidak akan pernah menjual, menyewakan, atau membagikan informasi pribadi Anda kepada pihak ketiga untuk tujuan pemasaran tanpa persetujuan eksplisit Anda.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-white border-b border-zinc-800 pb-2">5. Hubungi Kami</h2>
                    <p>
                        Jika Anda memiliki pertanyaan mengenai kebijakan privasi ini atau ingin menghapus data Anda dari sistem kami, silakan hubungi manajemen Denver Inn Spa:
                    </p>
                    <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 mt-4">
                        <p className="font-bold text-white mb-1">DENVER INN SPA WELLNESS & RESORT</p>
                        <p>Komp. Banceuy Permai, Jl. ABC No.112, Braga</p>
                        <p>Kec. Sumur Bandung, Kota Bandung, Jawa Barat 40111</p>
                        <p className="mt-4">
                            <span className="text-gold-500 font-bold">WhatsApp:</span> +62 878-1866-1959
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}