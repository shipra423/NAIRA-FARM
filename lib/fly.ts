// Little gold dot that flies from a button to the cart icon in the header.
export function flyToCart(from: HTMLElement) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const target = document.querySelector<HTMLElement>("[data-cart-icon]");
  if (!target) return;

  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();

  const size = 26;
  const startX = a.left + a.width / 2 - size / 2;
  const startY = a.top + a.height / 2 - size / 2;
  const dx = b.left + b.width / 2 - size / 2 - startX;
  const dy = b.top + b.height / 2 - size / 2 - startY;

  const dot = document.createElement("div");
  dot.setAttribute("aria-hidden", "true");
  Object.assign(dot.style, {
    position: "fixed",
    left: `${startX}px`,
    top: `${startY}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "9999px",
    background: "radial-gradient(circle at 30% 30%, #f3cd7a, #d9a441)",
    boxShadow: "0 6px 16px rgba(18, 53, 36, 0.35)",
    zIndex: "200",
    pointerEvents: "none",
  });
  document.body.appendChild(dot);

  const flight = dot.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      {
        transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 70}px) scale(0.9)`,
        opacity: 1,
        offset: 0.5,
      },
      { transform: `translate(${dx}px, ${dy}px) scale(0.3)`, opacity: 0.5 },
    ],
    { duration: 750, easing: "cubic-bezier(0.45, 0, 0.55, 1)" }
  );

  flight.onfinish = () => {
    dot.remove();
    target.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.3)" },
        { transform: "scale(1)" },
      ],
      { duration: 350, easing: "ease-out" }
    );
  };
}
