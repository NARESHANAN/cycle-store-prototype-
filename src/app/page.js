"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bike,
  Check,
  ChevronDown,
  ChevronRight,
  MapPin,
  MessageCircle,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  UserRound,
  X,
} from "lucide-react";
import { shopConfig } from "../data/shopConfig";

function whatsappLink(message) {
  return `https://wa.me/${shopConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function ProductImage({ product }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-emerald-950 via-zinc-800 to-zinc-950">
      {!imageFailed ? (
        // Native img keeps external catalog images independent of Next image configuration.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-950 via-zinc-800 to-zinc-950">
          <Bike className="h-14 w-14 text-emerald-300/70" strokeWidth={1.2} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
      <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-zinc-950/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-200 backdrop-blur">
        {product.badge}
      </span>
      <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-medium text-white/80 backdrop-blur">
        {product.category}
      </span>
    </div>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [shortlistedIds, setShortlistedIds] = useState([]);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [accountMode, setAccountMode] = useState("signin");
  const [accountNotice, setAccountNotice] = useState("");
  const shortlistedProducts = useMemo(
    () => shopConfig.products.filter((product) => shortlistedIds.includes(product.id)),
    [shortlistedIds],
  );
  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return shopConfig.products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const productDetails = [
        product.specs,
        product.category,
        ...product.specifications.flatMap(({ label, value }) => [label, value]),
        ...product.features,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery =
        !normalizedQuery ||
        `${product.name} ${productDetails}`.includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  useEffect(() => {
    const revealTargets = document.querySelectorAll(
      ".scroll-reveal:not(.is-visible)",
    );

    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    revealTargets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [filteredProducts]);

  function toggleShortlist(productId) {
    setShortlistedIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  }

  function sendShortlistInquiry() {
    const itemLines = shortlistedProducts
      .map((product) => `• ${product.name} — ${product.price}`)
      .join("\n");
    const message = `Hi ${shopConfig.shopName}, I'm interested in:\n${itemLines}\n\nPlease let me know availability.`;
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  function showDemoNotice() {
    setAccountNotice(
      "This is a preview. Sign-in and account creation are not connected yet.",
    );
  }

  return (
    <main className="relative mx-auto min-h-screen max-w-md overflow-hidden bg-zinc-950 pb-32 shadow-2xl shadow-black/40 md:max-w-7xl md:shadow-none">
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-zinc-950/90 px-5 pb-4 pt-5 backdrop-blur-xl md:px-10 md:py-5 lg:px-16">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-1 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-400 text-zinc-950">
                <Bike size={18} strokeWidth={2.2} />
              </span>
              <p className="truncate text-base font-bold tracking-tight text-white">
                {shopConfig.shopName}
              </p>
            </div>
            <p className="pl-10 text-[11px] tracking-wide text-zinc-400">
              {shopConfig.tagline}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#4ade80]" />
              Open Now
            </span>
            <button
              type="button"
              onClick={() => {
                setAccountNotice("");
                setIsAccountOpen(true);
              }}
              className="mt-1 inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-zinc-900 px-2.5 text-[10px] font-semibold text-zinc-300 transition hover:border-white/20 hover:text-white sm:px-3 sm:text-xs"
            >
              <UserRound size={14} />
              <span className="hidden sm:inline">Account</span>
            </button>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500">
          <MapPin size={13} className="text-emerald-400" />
          <span>{shopConfig.location}</span>
          <span className="mx-1 text-zinc-700">•</span>
          <span>Visit our local store</span>
          <ChevronRight size={13} className="ml-auto text-zinc-600" />
        </div>
      </header>

      <section className="animate-fade-up px-5 pt-6 md:px-10 md:pt-10 lg:px-16">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
        <div className="mb-5 lg:mb-1">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Ride your way
          </p>
          <h1 className="text-[27px] font-bold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
            Find your next
            <br />
            <span className="text-zinc-400">great ride.</span>
          </h1>
        </div>

        <div className="lg:w-[min(100%,36rem)]">
        <label className="flex h-12 items-center gap-3 rounded-2xl border border-white/[0.07] bg-zinc-900 px-4 transition focus-within:border-emerald-400/50">
          <Search size={18} className="shrink-0 text-zinc-500" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search bikes, service..."
            aria-label="Search products"
            className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-600"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="text-zinc-500 hover:text-white"
            >
              <X size={16} />
            </button>
          )}
          {!query && <SlidersHorizontal size={17} className="text-zinc-600" />}
        </label>

        <div className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0">
          {shopConfig.categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition ${
                  isActive
                    ? "border-emerald-400 bg-emerald-400 text-zinc-950"
                    : "border-white/[0.08] bg-zinc-900 text-zinc-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        </div>
        </div>
      </section>

      <section className="scroll-reveal px-5 pt-7 md:px-10 md:pt-10 lg:px-16">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Explore the collection
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              {filteredProducts.length} items, picked for every ride
            </p>
          </div>
          <span className="mb-0.5 flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-500">
            <ShoppingBag size={13} />
            Catalog
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product, index) => {
            const isShortlisted = shortlistedIds.includes(product.id);
            const individualMessage = `Hi ${shopConfig.shopName}, I saw ${product.name} (${product.price}) on your digital catalog. Is it available?`;
            return (
              <article
                key={product.id}
                className="group scroll-reveal overflow-hidden rounded-[22px] border border-white/[0.06] bg-zinc-900 shadow-lg shadow-black/10 transition-transform duration-300 md:hover:-translate-y-1"
                style={{ transitionDelay: `${Math.min(index, 5) * 55}ms` }}
              >
                <ProductImage product={product} />
                <div className="p-4">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-[17px] font-semibold tracking-tight text-white">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                        {product.specs}
                      </p>
                    </div>
                    <p className="shrink-0 rounded-lg bg-zinc-800 px-2.5 py-1.5 text-sm font-bold tracking-tight text-white">
                      {product.price}
                    </p>
                  </div>
                  <details className="group/details mb-3 border-t border-white/[0.06] pt-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold text-zinc-300 marker:hidden hover:text-white [&::-webkit-details-marker]:hidden">
                      <span>Specifications &amp; features</span>
                      <ChevronDown
                        size={15}
                        className="shrink-0 text-zinc-500 transition-transform group-open/details:rotate-180"
                      />
                    </summary>
                    <div className="animate-fade-up pt-3">
                      <dl className="space-y-2">
                        {product.specifications.map(({ label, value }) => (
                          <div
                            key={label}
                            className="flex items-start justify-between gap-4 text-xs"
                          >
                            <dt className="text-zinc-500">{label}</dt>
                            <dd className="text-right font-medium text-zinc-200">
                              {value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-4 border-t border-white/[0.06] pt-3">
                        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-400">
                          Features
                        </h4>
                        <ul className="space-y-2">
                          {product.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400"
                            >
                              <Check
                                size={14}
                                className="mt-0.5 shrink-0 text-emerald-400"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </details>
                  <div className="grid grid-cols-[1fr_auto] gap-2">
                    <a
                      href={whatsappLink(individualMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-3 text-xs font-bold text-zinc-950 transition hover:bg-emerald-300 active:scale-[0.98]"
                    >
                      <MessageCircle size={16} />
                      Inquire on WhatsApp
                      <ArrowUpRight size={14} />
                    </a>
                    <button
                      type="button"
                      onClick={() => toggleShortlist(product.id)}
                      aria-pressed={isShortlisted}
                      className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition active:scale-[0.98] ${
                        isShortlisted
                          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                          : "border-white/[0.08] bg-zinc-800 text-zinc-300 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {isShortlisted ? <Check size={15} /> : null}
                      {isShortlisted ? "Added" : "+ Shortlist"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
          {filteredProducts.length === 0 && (
            <div className="rounded-2xl border border-dashed border-white/10 px-5 py-10 text-center">
              <Search size={22} className="mx-auto mb-3 text-zinc-600" />
              <p className="text-sm font-medium text-zinc-300">No matches found</p>
              <p className="mt-1 text-xs text-zinc-500">
                Try another search or choose a different category.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="scroll-reveal px-5 pt-6 md:px-10 lg:px-16">
        <div className="relative overflow-hidden rounded-[22px] border border-emerald-400/15 bg-gradient-to-br from-emerald-950/70 via-zinc-900 to-zinc-900 p-5">
          <div className="absolute -right-6 -top-8 h-32 w-32 rounded-full bg-emerald-400/10 blur-2xl" />
          <div className="relative">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
              Need a hand?
            </p>
            <h2 className="mt-2 max-w-[260px] text-lg font-semibold leading-snug text-white">
              Looking for a specific model or spare part?
            </h2>
            <p className="mt-1.5 text-xs text-zinc-400">
              Tell us what you need. We&apos;ll help you find it.
            </p>
            <a
              href={whatsappLink(
                `Hi ${shopConfig.shopName}, I'm looking for a specific model or spare part. Can you help me?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-zinc-950/50 px-4 text-xs font-semibold text-white transition hover:border-emerald-400/40 hover:bg-zinc-950"
            >
              <MessageCircle size={15} className="text-emerald-400" />
              Ask Owner on WhatsApp
              <ArrowUpRight size={14} className="text-zinc-500" />
            </a>
          </div>
        </div>
      </section>

      <footer className="px-5 pb-7 pt-7 text-center md:px-10 lg:px-16">
        <div className="mx-auto mb-3 h-px w-12 bg-zinc-800" />
        <p className="text-[10px] tracking-wide text-zinc-600">
          {shopConfig.shopName} <span className="px-1">•</span> {shopConfig.location}
        </p>
        <p className="mt-1 text-[10px] text-zinc-700">
          Good rides start close to home.
        </p>
      </footer>

      {shortlistedProducts.length > 0 && (
        <div className="animate-slide-up fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:max-w-2xl md:px-6">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900/95 p-3 shadow-[0_12px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
              <ShoppingBag size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                {shortlistedProducts.length}{" "}
                {shortlistedProducts.length === 1 ? "item" : "items"} selected
              </p>
              <p className="mt-0.5 truncate text-[10px] text-zinc-500">
                Send one combined inquiry
              </p>
            </div>
            <button
              type="button"
              onClick={sendShortlistInquiry}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-emerald-400 px-3 text-[11px] font-bold text-zinc-950 transition hover:bg-emerald-300 active:scale-[0.98]"
            >
              Send Inquiry
              <ArrowUpRight size={14} />
            </button>
            <button
              type="button"
              onClick={() => setShortlistedIds([])}
              aria-label="Clear shortlist"
              className="absolute -right-1 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-zinc-800 text-zinc-400 shadow hover:text-white"
            >
              <X size={12} />
            </button>
          </div>
        </div>
      )}

      {isAccountOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close account dialog"
            onClick={() => setIsAccountOpen(false)}
            className="animate-fade-in absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm"
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="account-dialog-title"
            className="animate-scale-in relative z-10 w-full max-w-sm rounded-3xl border border-white/10 bg-zinc-900 p-6 shadow-2xl shadow-black/60"
          >
            <button
              type="button"
              onClick={() => setIsAccountOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-lg p-2 text-zinc-500 transition hover:bg-white/5 hover:text-white"
            >
              <X size={18} />
            </button>
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
              <UserRound size={21} />
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
              Your ride, your account
            </p>
            <h2
              id="account-dialog-title"
              className="mt-1 text-xl font-bold tracking-tight text-white"
            >
              {accountMode === "signin" ? "Welcome back" : "Create your account"}
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              {accountMode === "signin"
                ? "Sign in to keep your favorites in one place."
                : "A quicker way to keep track of the bikes you love."}
            </p>

            <div className="mt-5 grid grid-cols-2 rounded-xl bg-zinc-950 p-1">
              {[
                ["signin", "Sign in"],
                ["create", "Create account"],
              ].map(([mode, label]) => (
                <button
                  type="button"
                  key={mode}
                  onClick={() => {
                    setAccountMode(mode);
                    setAccountNotice("");
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    accountMode === mode
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={showDemoNotice}
              className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-zinc-950 text-sm font-semibold text-white transition hover:border-white/20"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-zinc-900">
                G
              </span>
              Continue with Google
            </button>

            <div className="my-4 flex items-center gap-3">
              <span className="h-px flex-1 bg-white/[0.08]" />
              <span className="text-[10px] uppercase tracking-wider text-zinc-600">
                or use email
              </span>
              <span className="h-px flex-1 bg-white/[0.08]" />
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                showDemoNotice();
              }}
              className="space-y-3"
            >
              {accountMode === "create" && (
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Your name
                  </span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="e.g. Arjun Kumar"
                    className="h-11 w-full rounded-xl border border-white/[0.08] bg-zinc-950 px-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-emerald-400/50"
                  />
                </label>
              )}
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Email address
                </span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-xl border border-white/[0.08] bg-zinc-950 px-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-emerald-400/50"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Password
                </span>
                <input
                  type="password"
                  name="password"
                  autoComplete={
                    accountMode === "signin" ? "current-password" : "new-password"
                  }
                  minLength={8}
                  required
                  placeholder="At least 8 characters"
                  className="h-11 w-full rounded-xl border border-white/[0.08] bg-zinc-950 px-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-emerald-400/50"
                />
              </label>
              <button
                type="submit"
                className="h-11 w-full rounded-xl bg-emerald-400 text-sm font-bold text-zinc-950 transition hover:bg-emerald-300"
              >
                {accountMode === "signin" ? "Sign in with email" : "Create account"}
              </button>
            </form>

            <p
              aria-live="polite"
              className={`mt-4 rounded-xl border px-3 py-2.5 text-xs leading-relaxed ${
                accountNotice
                  ? "border-amber-400/20 bg-amber-400/5 text-amber-200"
                  : "border-white/[0.06] bg-zinc-950/60 text-zinc-500"
              }`}
            >
              {accountNotice ||
                "Preview only — no account is created and no credentials are saved."}
            </p>
          </section>
        </div>
      )}
    </main>
  );
}
