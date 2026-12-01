import { MessageCircle, PackageCheck, Sprout } from "lucide-react";

const items = [
  {
    icon: Sprout,
    title: "Farm inspired",
    text: "Nature-led products with simple ingredients.",
  },
  {
    icon: MessageCircle,
    title: "Order on WhatsApp",
    text: "Chat with our team to confirm your order.",
  },
  {
    icon: PackageCheck,
    title: "Carefully handled",
    text: "Clear product details and a customer-first approach.",
  },
];

export default function TrustStrip() {
  return (
    <section className="border-y border-green-900/10 bg-white px-6 py-8">
      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e8f0dc] text-[#1f5a3f]">
              <Icon size={22} />
            </span>
            <div>
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-gray-600">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
