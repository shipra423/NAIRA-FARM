// Wavy divider. `top` is the colour of the section above,
// `fill` is the colour of the section below (the wave itself).
export default function Wave({
  top,
  fill,
  flip = false,
}: {
  top: string;
  fill: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden
      style={{ backgroundColor: top }}
      className="-mb-px leading-[0]"
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className={`block h-10 w-full sm:h-16 md:h-20 ${flip ? "scale-y-[-1]" : ""}`}
      >
        <path
          d="M0 40 C 180 90 360 90 540 55 C 720 20 900 10 1080 40 C 1230 65 1340 70 1440 50 L1440 90 L0 90 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
