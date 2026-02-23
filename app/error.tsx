"use client";

import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-surface-950 px-4 text-center">
            <h1 className="font-serif text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-primary-600 mb-6 drop-shadow-2xl">
                500
            </h1>
            <h2 className="font-serif text-2xl md:text-3xl text-white mb-4">
                Something Went Wrong
            </h2>
            <p className="text-surface-300 max-w-md mx-auto mb-8 leading-relaxed">
                An unexpected error occurred within our digital sanctuary. Our concierge has been notified.
            </p>
            <button
                onClick={
                    // Attempt to recover by trying to re-render the segment
                    () => reset()
                }
                className="px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300 transform hover:scale-105"
            >
                Try Again
            </button>
        </div>
    );
}
