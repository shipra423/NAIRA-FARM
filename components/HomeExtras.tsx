import { ChevronDown, Quote } from "lucide-react";
import Reveal from "./Reveal";
import { reviews } from "../lib/site";

const uses = [
  {
    emoji: "🍯",
    title: "Raw Wildflower Honey",
    tips: [
      "Stir into warm water, tea or milk",
      "Drizzle over toast, porridge or yoghurt",
      "Use as a natural sweetener in recipes",
    ],
  },
  {
    emoji: "🌿",
    title: "Moringa Powder",
    tips: [
      "Blend a spoonful into smoothies",
      "Mix into juices or plain water",
      "Add to soups, dough and everyday recipes",
    ],
  },
];

const faqs = [
  {
    q: "How do I place an order?",
    a: "Add products to your cart or use Buy Now, fill in your delivery details and confirm. Your order is sent to our team on WhatsApp.",
  },
  {
    q: "How is delivery handled?",
    a: "Our team confirms delivery details and timing with you on WhatsApp after you place your order.",
  },
  {
    q: "Are delivery charges included in the price?",
    a: "Delivery is shown as 'to be confirmed' at checkout. We confirm any charges with you before finalising the order.",
  },
  {
    q: "Can I ask a question before buying?",
    a: "Of course. Use the WhatsApp button or our Contact page and we will be happy to help.",
  },
];

export function HowToUse() {
  return (
    <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#5a8a46]">
            In your kitchen
          </p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
            Simple ways to{" "}
            <span className="font-serif font-normal italic text-[#5a8a46]">
              enjoy them
            </span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {uses.map((use, i) => (
            <Reveal key={use.title} delay={i * 120}>
              <article className="h-full rounded-3xl border border-green-900/10 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="text-4xl">{use.emoji}</span>
                <h3 className="mt-5 text-2xl font-semibold">{use.title}</h3>
                <ul className="mt-5 space-y-3 text-gray-600">
                  {use.tips.map((tip) => (
                    <li key={tip} className="flex gap-3 leading-7">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#d9a441]" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  if (reviews.length === 0) return null;

  return (
    <section className="bg-[#f1f0df] px-5 py-20 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#5a8a46]">
            Kind words
          </p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
            What our customers say
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.name + i} delay={i * 100}>
              <figure className="h-full rounded-3xl bg-white p-8 shadow-sm">
                <Quote className="text-[#d9a441]" size={28} />
                <blockquote className="mt-4 leading-7 text-gray-700">
                  {review.text}
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold">
                  {review.name}
                  {review.place && (
                    <span className="font-normal text-gray-500">
                      {" "}
                      · {review.place}
                    </span>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="bg-[#f1f0df] px-5 py-20 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#5a8a46]">
            Good to know
          </p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
            Frequently asked questions
          </h2>
        </Reveal>

        <Reveal className="mt-10 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-green-900/10 bg-white px-6 py-5 shadow-sm open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  size={20}
                  className="shrink-0 text-[#5a8a46] transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 leading-7 text-gray-600">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
