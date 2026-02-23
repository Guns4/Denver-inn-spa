"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { GalleryCategory } from "@/data/gallery";

export function useGalleryHash() {
    const searchParams = useSearchParams();
    const [activeFilter, setActiveFilter] = useState<GalleryCategory>("all");

    useEffect(() => {
        // Check URL hash
        const hash = window.location.hash.slice(1) as GalleryCategory;
        const validCategories: GalleryCategory[] = ["all", "karaoke", "club", "spa"];

        if (validCategories.includes(hash)) {
            setActiveFilter(hash);
        }
    }, [searchParams]);

    return { activeFilter, setActiveFilter };
}
