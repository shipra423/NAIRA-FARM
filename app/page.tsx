import Link from "next/link";
import Header from "../components/Header";
import AnnouncementBar from "../components/AnnouncementBar";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import Wave from "../components/Wave";
import ParallaxImage from "../components/ParallaxImage";
import FloatingDecor from "../components/FloatingDecor";
import { HowToUse, Testimonials, Faq } from "../components/HomeExtras";

const honeyImage = "/images/honey.jpeg";

const moringaImage = "/images/moringa.jpeg";

const farmImage =
  "https://media.istockphoto.com/id/2194911890/photo/back-lit-silhouette-of-male-farmer-standing-in-cultivated-soybean-field-in-summer-sunset.jpg?s=612x612&w=0&k=20&c=zgL3Yhxx4chRBdI0szfckOKWO4I8NU8gqrYQKYNze8k=";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fdf8ec] text-[#1f5a3f]">
      <AnnouncementBar />

      <Header />

      {/* Hero */}
      <section
        id="home"
        className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 md:grid-cols-2 md:py-20 lg:gap-16 lg:px-12"
      >
        <FloatingDecor />

        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d9e3d0] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#52784b] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#d9a441]" />
            A little closer to nature
          </div>

          <h1 className="max-w-xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Nature has a
            <span className="mt-2 block font-serif italic font-normal text-[#5a8a46]">
              beautiful way
            </span>
            of nourishing us.
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#687268] sm:text-lg">
            Meet Naira Agro — inspired by the richness of the farm, with raw
            wildflower honey and moringa powder for your everyday kitchen.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#products"
              className="group inline-flex items-center gap-3 rounded-full bg-[#1f5a3f] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-green-950/10 transition duration-300 hover:-translate-y-1 hover:bg-[#123524]"
            >
              Explore Our Products
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#about"
              className="inline-flex items-center rounded-full border border-[#cbd7c4] px-7 py-4 text-sm font-semibold transition duration-300 hover:bg-[#e8f0dc]"
            >
              Our Story
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-[#e5e8dd] pt-6">
            {["🌾 Farm inspired", "🍯 Raw honey", "🍃 Pure moringa"].map((t) => (
              <div key={t} className="flex items-center gap-2 text-sm font-medium text-[#526453]">
                {t}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#e5ead8] blur-2xl" />
          <div className="absolute -bottom-6 -left-5 h-36 w-36 rounded-full bg-[#f3dfb7] blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] rounded-bl-[7rem] border-[7px] border-white shadow-2xl shadow-[#1f5a3f]/15">
            <ParallaxImage
              src={farmImage}
              alt="Lush green farm fields in natural sunlight"
              className="h-[400px] w-full object-cover sm:h-[520px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#10291d]/65 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 p-7 text-white sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
                The Naira way
              </p>
              <p className="mt-2 max-w-xs font-serif text-3xl italic sm:text-4xl">
                Rooted in nature. Made for your home.
              </p>
            </div>
          </div>

          <div className="float-soft absolute -right-2 top-8 max-w-[175px] rounded-2xl border border-white/80 bg-white/95 p-4 shadow-xl backdrop-blur sm:-right-8 sm:max-w-[190px]">
            <span className="text-2xl">🌱</span>
            <p className="mt-2 text-sm font-bold">From farm inspiration</p>
            <p className="mt-1 text-xs leading-5 text-gray-500">
              Discover our honey and moringa collection.
            </p>
          </div>
        </div>
      </section>

      {/* Brand values strip */}
      <section className="border-y border-[#e6e8dc] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 py-7 sm:grid-cols-3 sm:px-8 lg:px-12">
          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8f0dc] text-xl">
              🌾
            </span>
            <div>
              <p className="font-semibold">Inspired by the farm</p>
              <p className="mt-1 text-xs text-gray-500">
                Nature-led products
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 sm:border-x sm:border-[#e6e8dc] sm:px-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f8edda] text-xl">
              🍯
            </span>
            <div>
              <p className="font-semibold">Everyday goodness</p>
              <p className="mt-1 text-xs text-gray-500">
                Honey for your table
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 sm:justify-end">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e1eee1] text-xl">
              🍃
            </span>
            <div>
              <p className="font-semibold">Simple ingredients</p>
              <p className="mt-1 text-xs text-gray-500">
                Explore moringa powder
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About / story */}
      <section
        id="about"
        className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28 lg:gap-20 lg:px-12"
      >
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] rounded-tr-[6rem] shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1100&q=85"
              alt="Green fields and open countryside"
              loading="lazy"
              className="h-[340px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[440px]"
            />
          </div>

          <div className="absolute -bottom-5 right-3 rounded-2xl border border-[#e9e6d9] bg-white px-5 py-4 shadow-lg sm:-right-5">
            <p className="font-serif text-2xl italic text-[#5a8a46]">
              Nature, always.
            </p>
            <p className="mt-1 text-xs text-gray-500">
              The heart of Naira Agro
            </p>
          </div>
        </div>

        <div className="pt-5 md:pt-0">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#5a8a46]">
            A story inspired by nature
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
            Good things begin
            <span className="block font-serif italic font-normal text-[#5a8a46]">
              with the earth.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-[#687268]">
            At Naira Agro, our story starts with an appreciation for the
            natural world and the ingredients it offers. We bring together
            two favourites — raw wildflower honey and moringa powder — in a
            collection inspired by the farm and everyday living.
          </p>

          <p className="mt-4 leading-8 text-[#687268]">
            We believe choosing what goes into your kitchen should feel
            thoughtful, simple and connected to nature.
          </p>

          <Link
            href="/about"
            className="group mt-7 inline-flex items-center gap-3 border-b border-[#5a8a46] pb-2 text-sm font-bold transition hover:text-[#5a8a46]"
          >
            Discover our story
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </section>

      {/* Products */}
      <Wave top="#fdf8ec" fill="#f1f0df" />
      <section
        id="products"
        className="honeycomb bg-[#f1f0df] px-5 py-20 sm:px-8 md:py-28 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#5a8a46]">
                Carefully selected for your kitchen
              </p>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                The nature collection
              </h2>
            </div>

            <p className="max-w-md leading-7 text-[#687268]">
              Two natural favourites, each with its own character. Find the
              one that belongs in your everyday routine.
            </p>
          </div>

          <Reveal>
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {/* Honey card */}
            <article className="group overflow-hidden rounded-[1.75rem] border border-[#e7e8dd] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#1f5a3f]/10">
              <div className="relative overflow-hidden">
                <img
                  src={honeyImage}
                  alt="Golden honey in a glass jar"
                  loading="lazy"
                  className="h-[300px] w-full bg-white object-contain transition duration-700 group-hover:scale-105 sm:h-[370px]"
                />

                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#1f5a3f] shadow-sm">
                  GOLDEN GOODNESS
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a793d]">
                      From the hive
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold">
                      Raw Wildflower Honey
                    </h3>
                  </div>
                  <span className="text-3xl">🍯</span>
                </div>

                <p className="mt-4 leading-7 text-gray-600">
                  Golden honey with a naturally rich character, ready to
                  become part of your favourite everyday moments.
                </p>

                <div className="mt-6">
                  <Link
                    href="/products?buyNow=Raw%20Wildflower%20Honey"
                    className="inline-flex items-center gap-3 rounded-full border border-[#1f5a3f] px-6 py-3.5 text-sm font-semibold text-[#1f5a3f] transition hover:-translate-y-1 hover:bg-[#e8f0dc]"
                  >
                    Buy Now <span>→</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Moringa card */}
            <article className="group overflow-hidden rounded-[1.75rem] border border-[#e7e8dd] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#1f5a3f]/10">
              <div className="relative overflow-hidden">
                <img
                  src={moringaImage}
                  alt="Green botanical ingredients for moringa powder"
                  loading="lazy"
                  className="h-[300px] w-full bg-white object-contain transition duration-700 group-hover:scale-105 sm:h-[370px]"
                />

                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#1f5a3f] shadow-sm">
                  GREEN & NATURAL
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5a8a46]">
                      From the leaf
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold">
                      Moringa Powder
                    </h3>
                  </div>
                  <span className="text-3xl">🌿</span>
                </div>

                <p className="mt-4 leading-7 text-gray-600">
                  A versatile green ingredient for smoothies, drinks and
                  everyday recipes.
                </p>

                <div className="mt-6">
                  <Link
                    href="/products?buyNow=Moringa%20Powder"
                    className="inline-flex items-center gap-3 rounded-full border border-[#1f5a3f] px-6 py-3.5 text-sm font-semibold text-[#1f5a3f] transition hover:-translate-y-1 hover:bg-[#e8f0dc]"
                  >
                    Buy Now <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
          </Reveal>

          <div className="mt-9 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-3 rounded-full border border-[#1f5a3f] px-7 py-3.5 text-sm font-semibold text-[#1f5a3f] transition hover:bg-[#1f5a3f] hover:text-white"
            >
              View All Products <span>→</span>
            </Link>
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-[#687268]">
            Product photographs are illustrative. Actual packaging and
            appearance may vary.
          </p>
        </div>
      </section>

      {/* Farm journey */}
      <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <Reveal>
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#123524]">
          <div className="grid md:grid-cols-2">
            <div className="flex flex-col justify-center p-7 text-white sm:p-12 lg:p-16">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b9d1a7]">
                Behind every ingredient
              </p>

              <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
                Closer to nature,
                <span className="mt-2 block font-serif italic font-normal text-[#c6d9b5]">
                  closer to home.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-white/75">
                Explore the inspiration behind Naira Agro, from green
                landscapes to the natural ingredients that find a place in
                your kitchen.
              </p>

              <Link
                href="/about"
                className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#f1f0df] px-6 py-3.5 text-sm font-bold text-[#1f5a3f] transition hover:bg-white"
              >
                Meet Naira Agro <span>→</span>
              </Link>
            </div>

            <div className="relative min-h-[300px] overflow-hidden sm:min-h-[400px]">
              <img
                src={farmImage}
                alt="Open green agricultural fields"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#123524]/30 to-transparent" />
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      <HowToUse />

      <Testimonials />

      <Faq />

      {/* Contact CTA */}
      <Wave top="#f1f0df" fill="#eaf0d9" />
      <section
        id="contact"
        className="honeycomb relative overflow-hidden bg-[#eaf0d9] px-5 py-20 text-center sm:px-8 md:py-24"
      >
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-12 h-72 w-72 rounded-full bg-[#d2dfc4] blur-3xl" />

        <Reveal>
        <div className="relative mx-auto max-w-3xl">
          <span className="text-4xl">🌱</span>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[#5a8a46]">
            Let&apos;s talk naturally
          </p>

          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
            Something good
            <span className="block font-serif italic font-normal text-[#5a8a46]">
              starts with a hello.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-[#687268]">
            Curious about our honey or moringa powder? Visit our contact page
            to send an enquiry and learn more about our collection.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#1f5a3f] px-7 py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#123524]"
            >
              Get in Touch <span>→</span>
            </Link>

            <Link
              href="/products"
              className="inline-flex items-center rounded-full border border-[#b9c8ae] px-7 py-4 text-sm font-semibold transition hover:bg-white"
            >
              Browse Products
            </Link>
          </div>
        </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}