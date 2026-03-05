export default function HeroSection() {
    return (
        <section className="hero-gradient relative overflow-hidden" id="hero-section">
            {/* Decorative background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
                <div className="absolute top-1/2 -left-20 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
                <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-violet-500/8 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-36 md:pb-32 md:pt-44">
                <div className="mx-auto max-w-3xl text-center">
                    {/* Feature pills */}
                    <div className="mb-8 flex flex-wrap items-center justify-center gap-3 animate-fadeInUp">
                        <span className="feature-pill">
                            <span className="inline-block h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                            Free Shipping
                        </span>
                        <span className="feature-pill">✨ New Collection</span>
                        <span className="feature-pill">🔒 Secure Checkout</span>
                    </div>

                    {/* Heading */}
                    <h1
                        className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl animate-fadeInUp"
                        style={{ animationDelay: "0.1s" }}
                    >
                        Curated Style,{" "}
                        <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                            Delivered
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p
                        className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-indigo-200/80 md:text-xl animate-fadeInUp"
                        style={{ animationDelay: "0.2s" }}
                    >
                        Discover premium, handpicked essentials crafted for modern living.
                        Powered by headless Shopify + Next.js.
                    </p>

                    {/* CTA Buttons */}
                    <div
                        className="flex flex-col items-center justify-center gap-4 sm:flex-row animate-fadeInUp"
                        style={{ animationDelay: "0.3s" }}
                    >
                        <a href="#products" className="btn-primary text-base px-8 py-3.5">
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 01-8 0" />
                            </svg>
                            Shop Now
                        </a>
                        <a href="#products" className="btn-secondary text-white border-white/20 hover:border-white/50 hover:text-white hover:bg-white/10">
                            Browse Catalog
                        </a>
                    </div>

                    {/* Stats row */}
                    <div
                        className="mt-16 grid grid-cols-3 gap-8 animate-fadeInUp"
                        style={{ animationDelay: "0.4s" }}
                    >
                        <div>
                            <div className="text-2xl font-bold text-white md:text-3xl">500+</div>
                            <div className="mt-1 text-sm text-indigo-300/70">Products</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-white md:text-3xl">50K+</div>
                            <div className="mt-1 text-sm text-indigo-300/70">Happy Customers</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-white md:text-3xl">4.9★</div>
                            <div className="mt-1 text-sm text-indigo-300/70">Rating</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0 60V30C360 0 720 0 1080 30C1260 45 1380 55 1440 60V60H0Z"
                        fill="var(--background)"
                    />
                </svg>
            </div>
        </section>
    );
}
