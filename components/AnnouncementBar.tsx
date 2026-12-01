const messages = [
  "GOODNESS FROM NATURE, MADE PART OF YOUR EVERYDAY",
  "RAW WILDFLOWER HONEY",
  "PURE MORINGA POWDER",
  "ROOTED IN NATURE, INSPIRED BY THE FARM",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {messages.map((message) => (
        <span key={message} className="flex items-center">
          <span className="px-8">{message}</span>
          <span className="text-[#d9a441]">✳</span>
        </span>
      ))}
    </div>
  );
}

export default function AnnouncementBar() {
  return (
    <div
      className="marquee overflow-hidden bg-[#123524] py-3 text-xs font-medium tracking-wide text-white sm:text-sm"
      role="region"
      aria-label="Announcements"
    >
      <div className="marquee-track flex w-max">
        <div className="flex shrink-0">
          <Row />
          <Row hidden />
        </div>
        <div className="flex shrink-0" aria-hidden>
          <Row hidden />
          <Row hidden />
        </div>
      </div>
    </div>
  );
}
