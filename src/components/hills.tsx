// Reusable rolling hills SVG divider — Sonoma Valley inspired
export default function Hills({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 160"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-auto"
        style={{ display: "block" }}
      >
        {/* Back hills — lightest / most distant */}
        <path
          d="M0,80 C120,40 240,20 360,50 C480,80 600,30 720,55 C840,80 960,20 1080,45 C1200,70 1320,30 1440,60 L1440,160 L0,160 Z"
          fill="#CC3B00"
          opacity="0.55"
        />
        {/* Mid hills */}
        <path
          d="M0,100 C100,60 220,40 360,75 C500,110 620,50 760,80 C900,110 1020,50 1160,75 C1300,100 1380,65 1440,85 L1440,160 L0,160 Z"
          fill="#A02800"
          opacity="0.7"
        />
        {/* Near hills — darkest */}
        <path
          d="M0,120 C80,90 200,70 340,100 C480,130 580,85 720,110 C860,135 980,80 1120,105 C1260,130 1360,95 1440,115 L1440,160 L0,160 Z"
          fill="#7A3010"
        />
        {/* Vineyard rows — subtle parallel lines on the foreground hill */}
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={i}
            x1={i * 80}
            y1="130"
            x2={i * 80 + 60}
            y2="160"
            stroke="#5A2008"
            strokeWidth="1.5"
            opacity="0.4"
          />
        ))}
      </svg>
    </div>
  );
}
