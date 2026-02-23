import { cn } from "@/lib/utils"
import { useEffect } from "react"

function Skeleton({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    // Subtle haptic feedback on skeleton mount
    useEffect(() => {
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(5); // Very subtle 5ms pulse
        }
    }, []);

    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-md bg-surface-800/80",
                className
            )}
            {...props}
        >
            {/* Gold Shimmer Overlay - Enhanced smooth animation */}
            <div
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary-500/15 to-transparent"
                style={{
                    transform: 'skewX(-15deg) translateX(-150%)',
                    animation: 'shimmer 2.5s ease-in-out infinite',
                }}
            />
        </div>
    )
}

export { Skeleton }
