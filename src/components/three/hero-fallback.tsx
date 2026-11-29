export function HeroFallback() {
  return (
    <svg
      viewBox="0 0 600 560"
      className="hero-fallback"
      role="img"
      aria-label="Orange and gold interlocking orbital sculpture"
    >
      <defs>
        <linearGradient id="orange-metal" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#FFC984" />
          <stop offset=".33" stopColor="#F07829" />
          <stop offset=".7" stopColor="#C53C08" />
          <stop offset="1" stopColor="#FFAA47" />
        </linearGradient>
        <linearGradient id="gold-metal" x1="0" x2="1">
          <stop stopColor="#AD701F" />
          <stop offset=".45" stopColor="#FFE7A3" />
          <stop offset=".7" stopColor="#F5C24C" />
          <stop offset="1" stopColor="#C58B2C" />
        </linearGradient>
        <radialGradient id="core">
          <stop stopColor="#FFE5A2" />
          <stop offset=".65" stopColor="#EF9D27" />
          <stop offset="1" stopColor="#C85314" />
        </radialGradient>
        <radialGradient id="shadow">
          <stop stopColor="#66523E" stopOpacity=".19" />
          <stop offset="1" stopColor="#66523E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="300" cy="465" rx="195" ry="40" fill="url(#shadow)" />
      <g transform="translate(300 265) rotate(-25)">
        <ellipse
          rx="180"
          ry="120"
          fill="none"
          stroke="url(#orange-metal)"
          strokeWidth="49"
        />
        <ellipse
          rx="103"
          ry="181"
          fill="none"
          stroke="url(#gold-metal)"
          strokeWidth="18"
          transform="rotate(-12)"
        />
        <circle r="65" fill="url(#core)" />
        <ellipse
          rx="179"
          ry="95"
          fill="none"
          stroke="url(#orange-metal)"
          strokeWidth="36"
          transform="rotate(74)"
        />
        <ellipse
          rx="221"
          ry="153"
          fill="none"
          stroke="#CE9B47"
          strokeWidth="1"
          transform="rotate(12)"
        />
        <circle cx="-188" cy="-101" r="12" fill="url(#gold-metal)" />
      </g>
    </svg>
  );
}
