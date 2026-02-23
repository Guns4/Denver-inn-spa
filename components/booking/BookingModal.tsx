"use client";

import { useState, useTransition, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Mail, Phone, Calendar, Users2, FileText, CheckCircle } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { useI18n } from "@/i18n/context";
import { bookRoom } from "@/app/actions/booking";
import { formatIDR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { rooms } from "@/data/rooms";

// ── i18n ──
const copy = {
    en: {
        title: "Reserve Your Suite",
        subtitle: "Complete your booking in under 2 minutes.",
        labels: {
            room: "Room", name: "Full Name", email: "Email", phone: "Phone",
            date: "Date", time: "Preferred Time", guests: "Number of Guests",
            notes: "Special Requests (optional)",
        },
        placeholders: {
            name: "John Doe", email: "john@example.com", phone: "+62 812 3456 7890",
            notes: "e.g., birthday setup, dietary requirements...",
        },
        submit: "Confirm Booking",
        submitting: "Sending...",
        successTitle: "Booking Confirmed!",
        successMsg: "We'll reach out within 1 hour to confirm your suite.",
        successBtn: "Close",
        times: ["19:00", "20:00", "21:00", "22:00", "23:00", "00:00"],
        guestRange: "guests",
    },
    id: {
        title: "Reservasi Suite Anda",
        subtitle: "Selesaikan pemesanan dalam waktu kurang dari 2 menit.",
        labels: {
            room: "Ruangan", name: "Nama Lengkap", email: "Email", phone: "Telepon",
            date: "Tanggal", time: "Waktu Mulai", guests: "Jumlah Tamu",
            notes: "Permintaan Khusus (opsional)",
        },
        placeholders: {
            name: "Budi Santoso", email: "budi@contoh.com", phone: "+62 812 3456 7890",
            notes: "mis: dekorasi ulang tahun, alergi makanan...",
        },
        submit: "Konfirmasi Reservasi",
        submitting: "Mengirim...",
        successTitle: "Reservasi Terkonfirmasi!",
        successMsg: "Kami akan menghubungi Anda dalam 1 jam untuk konfirmasi suite.",
        successBtn: "Tutup",
        times: ["19:00", "20:00", "21:00", "22:00", "23:00", "00:00"],
        guestRange: "tamu",
    },
} as const;

// ── Success Animation ──
function SuccessView({ onClose, t }: { onClose: () => void; t: (typeof copy)[keyof typeof copy] }) {
    return (
        <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center text-center py-12 px-6"
        >
            {/* Animated checkmark ring */}
            <div className="relative mb-8">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 180, damping: 14 }}
                    className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.5)]"
                >
                    <CheckCircle size={48} className="text-white" strokeWidth={1.5} />
                </motion.div>
                {/* Pulse ring */}
                <motion.div
                    animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full border-2 border-primary-400"
                />
            </div>

            <motion.h3
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-serif text-3xl text-white mb-3"
            >
                {t.successTitle}
            </motion.h3>
            <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-surface-300 mb-10 max-w-xs"
            >
                {t.successMsg}
            </motion.p>

            <motion.button
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={onClose}
                className="px-10 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300"
            >
                {t.successBtn}
            </motion.button>
        </motion.div>
    );
}

// ── Booking Form ──
function InputField({ label, icon: Icon, children }: {
    label: string;
    icon: React.ElementType;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary-400">
                <Icon size={12} />
                {label}
            </label>
            {children}
        </div>
    );
}

const inputClass = "w-full bg-surface-800/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-surface-500 focus:outline-none focus:border-primary-500/60 focus:ring-1 focus:ring-primary-500/30 transition-all duration-200";

export function BookingModal() {
    const { isOpen, selectedRoom, closeBooking } = useBooking();
    const { locale } = useI18n();
    const t = copy[locale];
    const [isPending, startTransition] = useTransition();
    const [success, setSuccess] = useState(false);
    const [selectedRoomId, setSelectedRoomId] = useState(selectedRoom?.id ?? "");

    // Sync room selection when modal opens
    useEffect(() => {
        setSelectedRoomId(selectedRoom?.id ?? "");
        setSuccess(false);
    }, [selectedRoom, isOpen]);

    // Lock scroll when open
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const room = rooms.find((r) => r.id === selectedRoomId);

        startTransition(async () => {
            const result = await bookRoom({
                roomId: selectedRoomId,
                roomName: room?.name[locale] ?? selectedRoomId,
                name: (form.elements.namedItem("name") as HTMLInputElement)?.value ?? "",
                email: (form.elements.namedItem("email") as HTMLInputElement)?.value ?? "",
                phone: (form.elements.namedItem("phone") as HTMLInputElement)?.value ?? "",
                date: (form.elements.namedItem("date") as HTMLInputElement)?.value ?? "",
                timeStart: (form.elements.namedItem("time") as HTMLSelectElement)?.value ?? "",
                guests: Number((form.elements.namedItem("guests") as HTMLInputElement)?.value ?? 2),
                notes: (form.elements.namedItem("notes") as HTMLTextAreaElement)?.value ?? "",
            });
            if (result.success) setSuccess(true);
        });
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        key="backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeBooking}
                        className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
                    />

                    {/* Modal panel */}
                    <motion.div
                        key="panel"
                        initial={{ opacity: 0, y: 40, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.97 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-x-4 bottom-0 top-[5vh] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:top-[5vh] md:bottom-[5vh] md:w-[560px] z-[70] flex flex-col"
                    >
                        <div className="flex flex-col h-full bg-surface-900/95 backdrop-blur-xl border border-white/10 rounded-t-3xl md:rounded-3xl overflow-hidden">
                            {/* Header */}
                            <div className="flex items-start justify-between p-6 pb-4 border-b border-white/10 shrink-0">
                                <div>
                                    <h2 className="font-serif text-2xl text-white">{t.title}</h2>
                                    <p className="text-xs text-surface-400 mt-1">{t.subtitle}</p>
                                </div>
                                <button
                                    onClick={closeBooking}
                                    className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-surface-300 hover:text-white"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Scrollable body */}
                            <div className="flex-1 overflow-y-auto">
                                <AnimatePresence mode="wait">
                                    {success ? (
                                        <SuccessView key="success" onClose={closeBooking} t={t} />
                                    ) : (
                                        <motion.form
                                            key="form"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            onSubmit={handleSubmit}
                                            className="p-6 space-y-5"
                                        >
                                            {/* Room selector */}
                                            <InputField label={t.labels.room} icon={FileText}>
                                                <select
                                                    value={selectedRoomId}
                                                    onChange={(e) => setSelectedRoomId(e.target.value)}
                                                    className={inputClass}
                                                    required
                                                >
                                                    <option value="" disabled>— Select a room —</option>
                                                    {rooms.map((r) => (
                                                        <option key={r.id} value={r.id}>
                                                            {r.name[locale]} — {formatIDR(r.pricePerHour)}/{locale === "id" ? "jam" : "hr"}
                                                        </option>
                                                    ))}
                                                </select>
                                            </InputField>

                                            {/* Name + Email in grid */}
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                                <InputField label={t.labels.name} icon={User}>
                                                    <input name="name" type="text" required placeholder={t.placeholders.name} className={inputClass} />
                                                </InputField>
                                                <InputField label={t.labels.email} icon={Mail}>
                                                    <input name="email" type="email" required placeholder={t.placeholders.email} className={inputClass} />
                                                </InputField>
                                            </div>

                                            {/* Phone */}
                                            <InputField label={t.labels.phone} icon={Phone}>
                                                <input name="phone" type="tel" required placeholder={t.placeholders.phone} className={inputClass} />
                                            </InputField>

                                            {/* Date + Time */}
                                            <div className="grid grid-cols-2 gap-5">
                                                <InputField label={t.labels.date} icon={Calendar}>
                                                    <input name="date" type="date" required className={cn(inputClass, "text-surface-300")}
                                                        min={new Date().toISOString().split("T")[0]} />
                                                </InputField>
                                                <InputField label={t.labels.time} icon={Calendar}>
                                                    <select name="time" required className={inputClass}>
                                                        {t.times.map((time) => (
                                                            <option key={time} value={time}>{time} WIB</option>
                                                        ))}
                                                    </select>
                                                </InputField>
                                            </div>

                                            {/* Guests */}
                                            <InputField label={t.labels.guests} icon={Users2}>
                                                <input name="guests" type="number" min={1} max={60} defaultValue={4} required className={inputClass} />
                                            </InputField>

                                            {/* Notes */}
                                            <InputField label={t.labels.notes} icon={FileText}>
                                                <textarea name="notes" rows={3} placeholder={t.placeholders.notes} className={cn(inputClass, "resize-none")} />
                                            </InputField>

                                            {/* Submit */}
                                            <button
                                                type="submit"
                                                disabled={isPending}
                                                className="w-full py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl font-bold uppercase tracking-widest text-sm transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 mt-2"
                                            >
                                                {isPending ? (
                                                    <span className="flex items-center justify-center gap-2">
                                                        <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                                        {t.submitting}
                                                    </span>
                                                ) : t.submit}
                                            </button>
                                        </motion.form>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
