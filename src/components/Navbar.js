import Link from "next/link";
import SearchBar from "./SearchBar";

/**
 * 📝 INTERVIEW NOTE — Server vs Client Components:
 * This Navbar is a Server Component by default (no "use client" directive).
 * It contains a Client Component (SearchBar) which handles user interactions.
 * This is the "Islands Architecture" pattern in Next.js App Router.
 */
export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-3 text-decoration-none group"
                    id="nav-logo"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg transition-transform group-hover:scale-110">
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 01-8 0" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold tracking-tight">
                        <span className="gradient-text">LUXE</span>
                        <span className="text-foreground">store</span>
                    </span>
                </Link>

                {/* Nav Links (hidden on mobile) */}
                <div className="hidden items-center gap-8 md:flex">
                    <Link
                        href="/"
                        className="text-sm font-medium text-muted hover:text-foreground transition-colors"
                        id="nav-shop"
                    >
                        Shop
                    </Link>
                    <Link
                        href="/search?q="
                        className="text-sm font-medium text-muted hover:text-foreground transition-colors"
                        id="nav-collections"
                    >
                        Collections
                    </Link>
                    <Link
                        href="/search?q=new"
                        className="text-sm font-medium text-muted hover:text-foreground transition-colors"
                        id="nav-new"
                    >
                        New Arrivals
                    </Link>
                </div>

                {/* Search + Cart */}
                <div className="flex items-center gap-4">
                    <SearchBar />
                </div>
            </div>
        </nav>
    );
}
