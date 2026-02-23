'use client';

import { useRef, useState, useCallback, type ReactNode } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface MagneticButtonProps {
    children: ReactNode;
    radius?: number;       // px distance to activate magnetism (default 60)
    strength?: number;     // how far the button moves (default 0.35 of delta)
    className?: string;
}

/**
 * MagneticButton — wraps any element and gives it a smooth magnetic
 * attraction towards the cursor when within `radius` pixels.
 * Desktop only (no hover on touch). Uses Framer Motion springs.
 * Includes enhanced micro-interactions with haptic feedback.
 */
export function MagneticButton({
    children,
    radius = 60,
    strength = 0.35,
    className = '',
}: MagneticButtonProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isActive, setIsActive] = useState(false);

    const springConfig = { stiffness: 200, damping: 18, mass: 0.5 };
    const x = useSpring(0, springConfig);
    const y = useSpring(0, springConfig);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        const distance = Math.hypot(deltaX, deltaY);

        if (distance < radius) {
            if (!isActive) {
                setIsActive(true);
                // Subtle haptic on magnetic zone entry
                if (typeof navigator !== 'undefined' && navigator.vibrate) {
                    navigator.vibrate(10);
                }
            }
            x.set(deltaX * strength);
            y.set(deltaY * strength);
        } else {
            setIsActive(false);
            x.set(0);
            y.set(0);
        }
    }, [radius, strength, x, y, isActive]);

    const handleMouseLeave = useCallback(() => {
        setIsActive(false);
        x.set(0);
        y.set(0);
    }, [x, y]);

    // Scale up when in magnetic zone
    const scale = useTransform(
        x,
        [-radius * strength, 0, radius * strength],
        [1.02, 1, 1.02]
    );

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x, y, scale }}
            className={`relative inline-block ${className}`}
            data-magnetic={isActive ? 'active' : 'idle'}
        >
            {children}
        </motion.div>
    );
}
