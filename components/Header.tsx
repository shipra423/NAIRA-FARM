
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Leaf, Menu, ShoppingBag, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const savedCart = localStorage.getItem("naira-agro-cart");
        const cart = savedCart ? JSON.parse(savedCart) : [];

        const count = cart.reduce(
          (total: number, item: { quantity?: number }) =>
            total + (item.quantity || 0),
          0
        );

        setCartCount(count);
      } catch {
        setCartCount(0);
      }
    };

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", href: "/" },
    { label: "Our Farm", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Contact", href: "/contact" },
  ];

  const openCart = () => {
    if (window.location.pathname === "/products") {
      window.dispatchEvent(new Event("openNairaCart"));
    } else {
      window.location.href = "/products?cart=open";
    }
  };

  useEffect(() => {
    if (
      window.location.pathname === "/products" &&
      new URLSearchParams(window.location.search).get("cart") === "open"
    ) {
      window.dispatchEvent(new Event("openNairaCart"));
      window.history.replaceState({}, "", "/products");
    }
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "border-green-900/10 bg-white/90 shadow-md shadow-green-950/5"
          : "border-transparent bg-[#fdf8ec]/80"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-800">
            <Leaf size={23} />
          </span>

          <span className="text-2xl font-bold text-[#1f5a3f]">
            Naira <span className="text-[#5a8a46]">Agro.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-[#e8f0dc] text-[#1f5a3f]"
                    : "text-[#4b5d4f] hover:bg-[#f3f6ee] hover:text-[#1f5a3f]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openCart}
            data-cart-icon
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="relative rounded-full bg-[#1f5a3f] p-3 text-white shadow-md shadow-green-950/15 transition hover:-translate-y-0.5 hover:bg-[#123524]"
          >
            <ShoppingBag size={20} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d9a441] px-1 text-xs font-bold text-[#123524]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="rounded-full border border-green-900/15 bg-white p-2.5 md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="menu-in flex flex-col gap-1 border-t border-green-900/10 bg-white p-4 md:hidden"
        >
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`rounded-xl px-4 py-3 font-medium ${
                  active ? "bg-[#e8f0dc] text-[#1f5a3f]" : "hover:bg-green-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
