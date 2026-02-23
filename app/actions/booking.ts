"use server";

export interface BookingPayload {
    roomId: string;
    roomName: string;
    name: string;
    email: string;
    phone: string;
    date: string;
    timeStart: string;
    guests: number;
    notes?: string;
}

export interface BookingResult {
    success: boolean;
    message: string;
}

export async function bookRoom(payload: BookingPayload): Promise<BookingResult> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // --- Validation (expand with Zod in production) ---
    if (!payload.name || !payload.email || !payload.date) {
        return { success: false, message: "Please fill in all required fields." };
    }

    // --- Insert into Supabase (uncomment when ready) ---
    // const { error } = await supabaseServer()
    //     .from("bookings")
    //     .insert({ ...payload, status: "pending", created_at: new Date().toISOString() });
    // if (error) return { success: false, message: error.message };

    console.log("📩 Booking Request:", payload);

    return {
        success: true,
        message: "Booking confirmed! We'll reach you shortly.",
    };
}
