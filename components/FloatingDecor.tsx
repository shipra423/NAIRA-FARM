// Soft ambient leaves and bees drifting behind the hero.
function Leaf({ className, style }: { className: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`absolute ${className}`}
      style={style}
      fill="currentColor"
    >
      <path d="M52 8C26 8 10 22 10 42c0 5 1.5 9 4 13 5-12 14-21 27-28-10 8-18 17-22 29 3 1.500 6 2 9 2 18 0 30-14 30-40 0-3-.5-6-2-10z" />
    </svg>
  );
}

export default function FloatingDecor() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-visible"
    >
      <Leaf
        className="drift-a left-[2%] top-[6%] h-10 w-10 text-[#5a8a46]/30"
        style={{ animationDelay: "0s" }}
      />
      <Leaf
        className="drift-b left-[46%] top-[2%] h-8 w-8 rotate-45 text-[#d9a441]/35"
        style={{ animationDelay: "-3s" }}
      />
      <Leaf
        className="drift-a bottom-[8%] left-[40%] h-12 w-12 -rotate-12 text-[#5a8a46]/25"
        style={{ animationDelay: "-5s" }}
      />
      <Leaf
        className="drift-b right-[2%] bottom-[18%] h-9 w-9 text-[#5a8a46]/30"
        style={{ animationDelay: "-2s" }}
      />

      <span className="bee-fly absolute left-[8%] top-[48%] text-2xl">🐝</span>
      <span
        className="bee-fly absolute right-[14%] top-[10%] text-xl"
        style={{ animationDelay: "-6s", animationDuration: "16s" }}
      >
        🐝
      </span>
    </div>
  );
}
