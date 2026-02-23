'use client';

import { motion } from 'framer-motion';

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1], // "Out-Quart" elegance
            }}
            className="w-full"
        >
            {children}
        </motion.div>
    );
}
