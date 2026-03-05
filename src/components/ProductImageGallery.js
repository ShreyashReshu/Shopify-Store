"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * 📝 INTERVIEW NOTE:
 * This is a Client Component because the image gallery needs
 * useState for tracking the selected image. We keep this separate
 * from the server-rendered product detail page (page.js) to
 * minimize the client-side JavaScript bundle.
 */
export default function ProductImageGallery({ images, title }) {
    const [selectedIndex, setSelectedIndex] = useState(0);

    if (!images || images.length === 0) {
        return (
            <div className="flex aspect-square items-center justify-center rounded-2xl bg-surface">
                <svg
                    width="64"
                    height="64"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-muted"
                >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                </svg>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
                <Image
                    src={images[selectedIndex].node.url}
                    alt={images[selectedIndex].node.altText || title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-opacity duration-300"
                    priority
                />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="flex gap-3">
                    {images.map((img, idx) => (
                        <button
                            key={idx}
                            onClick={() => setSelectedIndex(idx)}
                            className={`gallery-thumb relative h-20 w-20 flex-shrink-0 ${idx === selectedIndex ? "active" : ""
                                }`}
                        >
                            <Image
                                src={img.node.url}
                                alt={img.node.altText || `${title} thumbnail ${idx + 1}`}
                                fill
                                sizes="80px"
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
