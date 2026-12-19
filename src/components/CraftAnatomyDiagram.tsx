export function CraftAnatomyDiagram() {
  return (
    <div className="border border-[#F5EFE6]/15 bg-[#2B1E17] p-6 sm:p-8 flex flex-col justify-between h-full">
      <div>
        <p className="text-xs tracking-[0.12em] uppercase text-[#C9A88A]">
          Workshop Construction Specification
        </p>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
          Two-Needle Saddle Stitch Anatomy
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#D8CBC0]">
          Unlike machine lock-stitching that unravels if a single loop breaks, each hand-pulled
          linen thread passes through both sides of every awl hole in an independent figure-eight
          knot.
        </p>
      </div>

      {/* Inline Architectural Craft Schematic */}
      <div className="my-7 border-y border-[#F5EFE6]/12 py-6">
        <svg
          viewBox="0 0 460 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          role="img"
          aria-label="Technical cross-section diagram of hand saddle stitching through two 3.2 mm full-grain leather hides"
        >
          {/* Upper Hide Layer */}
          <rect
            x="24"
            y="40"
            width="412"
            height="30"
            rx="2"
            fill="#4A2E1E"
            stroke="#C9A88A"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          {/* Lower Hide Layer */}
          <rect
            x="24"
            y="72"
            width="412"
            height="30"
            rx="2"
            fill="#3B2417"
            stroke="#C9A88A"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Awl Punch Holes */}
          {[76, 152, 228, 304, 380].map((x) => (
            <line
              key={x}
              x1={x}
              y1="38"
              x2={x}
              y2="104"
              stroke="#231812"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}

          {/* Thread A (Cream Waxed Linen) */}
          <path
            d="M44 35 L76 35 L76 107 L152 107 L152 35 L228 35 L228 107 L304 107 L304 35 L380 35 L380 107 L416 107"
            stroke="#F5EFE6"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Thread B (Cognac Counter-Stitch) */}
          <path
            d="M44 107 L76 107 L76 35 L152 35 L152 107 L228 107 L228 35 L304 35 L304 107 L380 107 L380 35 L416 35"
            stroke="#D68E58"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 4"
          />

          {/* Callout Labels */}
          <text x="24" y="20" fill="#C9A88A" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Top Grain · Waxed 0.8mm French Linen Thread
          </text>
          <text x="24" y="132" fill="#D8CBC0" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
            3.2 mm Bridle Hide × 2 · Beeswax Hand-Burnished Seam Edge
          </text>
          <text
            x="436"
            y="20"
            textAnchor="end"
            fill="#F5EFE6"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            7 SPI Lock
          </text>
        </svg>
      </div>

      {/* Patina Progression */}
      <div>
        <div className="flex items-center justify-between text-xs text-[#C9A88A] mb-3">
          <span>Natural Vegetable-Tan Patina</span>
          <span className="tabular-nums">Year 01 → Year 15+</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="border border-[#F5EFE6]/12 p-3">
            <div className="h-3 w-full bg-[#B57644] mb-2.5" aria-hidden="true" />
            <p className="text-xs font-medium text-[#F5EFE6] tabular-nums">Year 01</p>
            <p className="text-xs text-[#C9BDB3] mt-0.5">Matte warm saddle</p>
          </div>
          <div className="border border-[#F5EFE6]/12 p-3">
            <div className="h-3 w-full bg-[#8B4721] mb-2.5" aria-hidden="true" />
            <p className="text-xs font-medium text-[#F5EFE6] tabular-nums">Year 05</p>
            <p className="text-xs text-[#C9BDB3] mt-0.5">Supple amber sheen</p>
          </div>
          <div className="border border-[#F5EFE6]/12 p-3">
            <div className="h-3 w-full bg-[#522813] mb-2.5" aria-hidden="true" />
            <p className="text-xs font-medium text-[#F5EFE6] tabular-nums">Year 15+</p>
            <p className="text-xs text-[#C9BDB3] mt-0.5">Deep chestnut lustre</p>
          </div>
        </div>
      </div>

      {/* Concrete Quantitative Workshop Metrics */}
      <div className="mt-7 pt-6 border-t border-[#F5EFE6]/12 grid grid-cols-3 gap-4">
        <div>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6] tabular-nums">
            14–22h
          </p>
          <p className="text-xs text-[#C9BDB3] mt-1">Bench time per bag</p>
        </div>
        <div>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6] tabular-nums">
            3.2 mm
          </p>
          <p className="text-xs text-[#C9BDB3] mt-1">Full-grain hide cut</p>
        </div>
        <div>
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6] tabular-nums">
            Lifetime
          </p>
          <p className="text-xs text-[#C9BDB3] mt-1">Free seam restitching</p>
        </div>
      </div>
    </div>
  );
}
