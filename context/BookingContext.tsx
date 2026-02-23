"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { RoomCategory } from "@/data/rooms";

interface BookingState {
    isOpen: boolean;
    selectedRoom: RoomCategory | null;
}

interface BookingContextValue extends BookingState {
    openBooking: (room?: RoomCategory) => void;
    closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<BookingState>({
        isOpen: false,
        selectedRoom: null,
    });

    const openBooking = useCallback((room?: RoomCategory) => {
        setState({ isOpen: true, selectedRoom: room ?? null });
    }, []);

    const closeBooking = useCallback(() => {
        setState({ isOpen: false, selectedRoom: null });
    }, []);

    return (
        <BookingContext.Provider value={{ ...state, openBooking, closeBooking }}>
            {children}
        </BookingContext.Provider>
    );
}

export function useBooking() {
    const ctx = useContext(BookingContext);
    if (!ctx) throw new Error("useBooking must be used within <BookingProvider>");
    return ctx;
}
