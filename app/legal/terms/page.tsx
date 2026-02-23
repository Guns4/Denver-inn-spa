import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms & Conditions - DENVER INN SPA",
    description: "Syarat dan Ketentuan layanan Denver Inn Spa Kota Bandung. Standar kenyamanan dan keamanan reservasi VVIP Anda.",
};

export default function TermsPage() {
    const lastUpdated = "Februari 2026";

    return (
        <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen bg-black">
            <header className="mb-12">
                <h1 className="text-4xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F7E7CE] mb-4">
                    Terms & Conditions
                </h1>
                <p className="text-zinc-500 italic">Terakhir diperbarui: {lastUpdated}</p>
            </header>

            <div className="prose prose-invert prose-gold max-w-none text-zinc-300 space-y-10">
                <section>
                    <h2 className="text-2xl font-serif text-white border-b border-zinc-800 pb-2">1. Ketentuan Umum</h2>
                    <p>
                        Dengan mengakses dan menggunakan layanan <strong>DENVER INN SPA</strong>, Anda menyetujui untuk terikat oleh syarat dan ketentuan ini. Kami berhak mengubah ketentuan ini sewaktu-waktu untuk memastikan standar pelayanan terbaik di Kota Bandung.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-white border-b border-zinc-800 pb-2">2. Reservasi & Minimum Charge (MC)</h2>
                    <p>Pemesanan suite bersifat eksklusif dan tunduk pada ketentuan Minimum Charge (MC) sebagai berikut:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                            <p className="text-gold-500 font-bold">Room Small</p>
                            <p className="text-sm">MC: Rp 5.000.000 ++</p>
                        </div>
                        <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                            <p className="text-gold-500 font-bold">Room Medium</p>
                            <p className="text-sm">MC: Rp 7.500.000 ++</p>
                        </div>
                        <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                            <p className="text-gold-500 font-bold">Room Large</p>
                            <p className="text-sm">MC: Rp 10.000.000 ++</p>
                        </div>
                        <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                            <p className="text-gold-500 font-bold">VIP 1 & 2</p>
                            <p className="text-sm">MC: Rp 15.000.000</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-white border-b border-zinc-800 pb-2">3. Kebijakan Pembatalan</h2>
                    <p>
                        Untuk menjaga kualitas layanan bagi seluruh tamu VVIP, pembatalan reservasi harus dilakukan minimal 6 jam sebelum waktu pemesanan. Kami berhak memberlakukan kebijakan khusus untuk reservasi grup besar atau acara khusus.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-white border-b border-zinc-800 pb-2">4. Etika & Keamanan</h2>
                    <p>
                        DENVER INN SPA menjunjung tinggi kenyamanan bersama. Manajemen berhak untuk menolak akses atau menghentikan layanan bagi tamu yang melanggar norma kesopanan, keamanan, atau membawa barang-barang terlarang ke dalam area spa.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-white border-b border-zinc-800 pb-2">5. Lokasi & Hubungi Kami</h2>
                    <p>Segala pertanyaan terkait operasional dan reservasi dapat diajukan secara langsung:</p>
                    <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 mt-4">
                        <p className="font-bold text-white mb-1 uppercase tracking-widest">Denver Inn Spa Executive</p>
                        <p>Komp. Banceuy Permai, Jl. ABC No.112, Braga</p>
                        <p>Kota Bandung, Jawa Barat 40111</p>
                        <p className="mt-4 flex items-center gap-2">
                            <span className="text-gold-500 font-bold">Concierge WhatsApp:</span>
                            <span className="text-white">+62 878-1866-1959</span>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}