'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

/**
 * CustomCursor — replaces the OS cursor on desktop with:
 *   - A small gold dot that tracks exactly
 *   - A larger gold ring that follows with spring lag
 *   - Both expand when hovering over clickable elements
 *
 * Hides automatically on touch devices (pointer: coarse).
 */
export function CustomCursor() {
    const [visible, setVisible] = useState(false);
    const [isPointer, setIsPointer] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    const isTouchDevice = useRef(false);

    const springConfig = { stiffness: 500, damping: 32, mass: 0.3 };
    const ringConfig = { stiffness: 160, damping: 20, mass: 0.6 };

    const dotX = useSpring(0, springConfig);
    const dotY = useSpring(0, springConfig);
    const ringX = useSpring(0, ringConfig);
    const ringY = useSpring(0, ringConfig);

    useEffect(() => {
        // Detect touch devices — bail out entirely
        if (window.matchMedia('(pointer: coarse)').matches) {
            isTouchDevice.current = true;
            return;
        }

        // Hide native cursor via CSS on desktop
        document.documentElement.style.cursor = 'none';

        const onMove = (e: MouseEvent) => {
            dotX.set(e.clientX);
            dotY.set(e.clientY);
            ringX.set(e.clientX);
            ringY.set(e.clientY);

            if (!visible) setVisible(true);

            // Check if hovering a clickable element
            const target = e.target as Element;
            const clickable = target.closest(
                'a, button, [role="button"], input, label, select, textarea, [data-magnetic]'
            );
            setIsPointer(!!clickable);
        };

        const onLeave = () => setVisible(false);
        const onEnter = () => setVisible(true);
        const onDown = () => setIsClicking(true);
        const onUp = () => setIsClicking(false);

        window.addEventListener('mousemove', onMove);
        document.addEventListener('mouseleave', onLeave);
        document.addEventListener('mouseenter', onEnter);
        window.addEventListener('mousedown', onDown);
        window.addEventListener('mouseup', onUp);

        return () => {
            document.documentElement.style.cursor = '';
            window.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseleave', onLeave);
            document.removeEventListener('mouseenter', onEnter);
            window.removeEventListener('mousedown', onDown);
            window.removeEventListener('mouseup', onUp);
        };
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    if (isTouchDevice.current) return null;

    return (
        <>
            {/* ── Gold dot — snappy, follows instantly ── */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-[99999] mix-blend-difference"
                style={{
                    x: dotX,
                    y: dotY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    opacity: visible ? 1 : 0,
                    scale: isClicking ? 0.6 : 1,
                }}
                transition={{ duration: 0.15 }}
            >
                <div
                    className="rounded-full bg-[#D4AF37]"
                    style={{ width: 6, height: 6 }}
                />
            </motion.div>

            {/* ── Gold ring — springs behind cursor, expands on hover ── */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-[99998]"
                style={{
                    x: ringX,
                    y: ringY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    opacity: visible ? 1 : 0,
                    width: isPointer ? 44 : isClicking ? 28 : 32,
                    height: isPointer ? 44 : isClicking ? 28 : 32,
                }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
            >
                <div
                    className="w-full h-full rounded-full border"
                    style={{
                        borderColor: isPointer
                            ? 'rgba(212,175,55,0.85)'
                            : 'rgba(212,175,55,0.4)',
                        boxShadow: isPointer
                            ? '0 0 12px rgba(212,175,55,0.4)'
                            : 'none',
                        transition: 'border-color 0.2s, box-shadow 0.2s',
                    }}
                />
            </motion.div>
        </>
    );
}
