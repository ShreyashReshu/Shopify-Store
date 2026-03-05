"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/**
 * 📝 INTERVIEW NOTE — "use client" Directive:
 * This component needs the "use client" directive because it uses:
 * - useState (React state)
 * - useRouter (client-side navigation)
 * - Event handlers (onChange, onSubmit)
 *
 * In Next.js App Router, components are Server Components by default.
 * You must opt-in to client-side interactivity with "use client".
 */
export default function SearchBar() {
    const [query, setQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const router = useRouter();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query.trim())}`);
            setQuery("");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative" id="search-form">
            {/* Search Icon */}
            <svg
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none transition-colors"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: isFocused ? "#6366f1" : undefined }}
            >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>

            <input
                type="text"
                placeholder="Search products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="search-input w-48 md:w-64 lg:w-72"
                id="search-input"
            />
        </form>
    );
}
