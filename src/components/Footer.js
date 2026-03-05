import Link from "next/link";

export default function Footer() {
    return (
        <footer className="footer" id="footer">
            <div className="mx-auto max-w-7xl px-6 py-16">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600">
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
                            <span className="text-xl font-bold text-white">
                                LUXE<span className="text-indigo-400">store</span>
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed text-slate-400">
                            A headless Shopify storefront built with Next.js,
                            GraphQL, and the Shopify Storefront API. Demonstrating
                            modern e-commerce architecture.
                        </p>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                            Shop
                        </h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                                    All Products
                                </Link>
                            </li>
                            <li>
                                <Link href="/search?q=jacket" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                                    Outerwear
                                </Link>
                            </li>
                            <li>
                                <Link href="/search?q=shoes" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                                    Footwear
                                </Link>
                            </li>
                            <li>
                                <Link href="/search?q=accessories" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                                    Accessories
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Tech Stack */}
                    <div>
                        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                            Built With
                        </h4>
                        <ul className="space-y-3">
                            <li className="text-sm text-slate-400">Next.js (App Router)</li>
                            <li className="text-sm text-slate-400">Shopify Storefront API</li>
                            <li className="text-sm text-slate-400">GraphQL</li>
                            <li className="text-sm text-slate-400">Tailwind CSS</li>
                        </ul>
                    </div>

                    {/* Features */}
                    <div>
                        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                            Features
                        </h4>
                        <ul className="space-y-3">
                            <li className="text-sm text-slate-400">Server-Side Rendering</li>
                            <li className="text-sm text-slate-400">Dynamic Product Pages</li>
                            <li className="text-sm text-slate-400">Product Search</li>
                            <li className="text-sm text-slate-400">Shopify Checkout</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 md:flex-row">
                    <p className="text-sm text-slate-500">
                        © 2026 LUXEstore — Headless Shopify Demo.
                    </p>
                    <div className="flex items-center gap-3">
                        <span className="flex items-center gap-2 rounded-full bg-slate-800/60 px-3 py-1.5 text-xs text-slate-400">
                            <span className="inline-block h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                            Powered by Shopify
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
