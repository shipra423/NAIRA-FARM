import Link from "next/link";
import { Leaf, MessageCircle } from "lucide-react";
import { waLink } from "../lib/site";

const explore = [
  { label: "Home", href: "/" },
  { label: "Our Farm", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0e261a] px-5 pb-7 pt-12 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-9 border-b border-white/15 pb-9 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dce8cf] text-[#1f5a3f]">
              <Leaf size={22} />
            </span>
            <span className="font-serif text-3xl">Naira Agro</span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
            Inspired by the farm. Bringing the natural character of honey and
            moringa to your everyday kitchen.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Explore</h3>
          <div className="mt-4 flex flex-col items-start gap-3 text-sm text-white/65">
            {explore.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Our Collection</h3>
          <p className="mt-4 text-sm leading-7 text-white/65">
            Raw Wildflower Honey
            <br />
            Moringa Powder
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#c6d9b5] transition hover:text-white"
          >
            Ask us a question <span>→</span>
          </Link>

          <a
            href={waLink("Hello Naira Agro, please keep me updated on offers.")}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex w-fit items-center gap-2 rounded-full bg-[#d9a441] px-5 py-2.5 text-sm font-semibold text-[#123524] transition hover:bg-[#e6b556]"
          >
            <MessageCircle size={16} /> Get offers on WhatsApp
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-3 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Naira Agro. All rights reserved.</p>
        <p>Rooted in nature. Inspired by the farm.</p>
      </div>
    </footer>
  );
}
