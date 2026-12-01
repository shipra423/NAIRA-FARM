import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#fdf8ec] text-[#1f5a3f]">
      <Header />

      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="text-6xl">🌱</p>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-[#5a8a46]">
          Error 404
        </p>
        <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
          This page{" "}
          <span className="font-serif font-normal italic text-[#5a8a46]">
            hasn&apos;t sprouted
          </span>{" "}
          yet
        </h1>
        <p className="mt-5 leading-8 text-gray-600">
          The page you are looking for does not exist or has moved.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#1f5a3f] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#123524]"
          >
            Back to Home
          </Link>
          <Link
            href="/products"
            className="rounded-full border border-[#1f5a3f] px-7 py-4 text-sm font-semibold transition hover:bg-white"
          >
            Browse Products
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
