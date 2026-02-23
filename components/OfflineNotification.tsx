"use client";

import { useState, useEffect } from "react";
import { WifiOff, Wifi } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function OfflineNotification() {
    const [isOffline, setIsOffline] = useState(false);
    const [showOnlineToast, setShowOnlineToast] = useState(false);

    useEffect(() => {
        function handleOffline() {
            setIsOffline(true);
            setShowOnlineToast(false);
        }

        function handleOnline() {
            setIsOffline(false);
            setShowOnlineToast(true);

            // Hide "Back Online" toast after 3 seconds
            const timer = setTimeout(() => {
                setShowOnlineToast(false);
            }, 3000);

            return () => clearTimeout(timer);
        }

        window.addEventListener("offline", handleOffline);
        window.addEventListener("online", handleOnline);

        return () => {
            window.removeEventListener("offline", handleOffline);
            window.removeEventListener("online", handleOnline);
        };
    }, []);

    return (
        <AnimatePresence>
            {isOffline && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3 px-6 py-3 bg-surface-950 border border-red-500/30 rounded-2xl shadow-[0_0_30px_rgba(239,68,68,0.2)]"
                >
                    <WifiOff size={18} className="text-red-500" />
                    <span className="text-sm font-medium text-white tracking-wide">
                        Connection Lost. Using Offline Mode.
                    </span>
                </motion.div>
            )}

            {showOnlineToast && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3 px-6 py-3 bg-surface-950 border border-primary-500/30 rounded-2xl shadow-[0_0_30px_rgba(34,197,94,0.2)]"
                >
                    <Wifi size={18} className="text-green-500" />
                    <span className="text-sm font-medium text-white tracking-wide">
                        Back Online. Reconnecting...
                    </span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
