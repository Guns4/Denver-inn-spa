"use client";

import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function LocationToast() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleShow = () => {
            setIsVisible(true);
            setTimeout(() => setIsVisible(false), 4000);
        };

        window.addEventListener("show-location-toast", handleShow);
        return () => window.removeEventListener("show-location-toast", handleShow);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    className="fixed top-6 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-3 px-6 py-3 bg-surface-950 border border-primary-500/30 rounded-full shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                >
                    <div className="p-1.5 bg-primary-900/50 rounded-full text-primary-400">
                        <MapPin size={14} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-white uppercase tracking-wider">
                            Denver Inn Spa Bandung
                        </p>
                        <p className="text-[10px] text-surface-400">
                            Jl. ABC No.112, Komp. Banceuy Permai
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
