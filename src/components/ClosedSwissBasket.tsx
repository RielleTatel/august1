"use client";

interface ClosedSwissBasketProps {
  onOpen: () => void;
  summaryText: string;
  isNight?: boolean;
}

export function ClosedSwissBasket({
  onOpen,
  summaryText,
  isNight = false,
}: ClosedSwissBasketProps) {
  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open Gab and Brey's picnic basket"
        className="group relative w-[310px] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbf7ee] sm:w-[430px] lg:w-[465px]"
      >
        <svg
          viewBox="0 0 540 430"
          className={`h-auto w-full overflow-visible transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.015] ${
            isNight
              ? "brightness-[0.9] contrast-[1.04] drop-shadow-[0_24px_34px_rgba(6,10,20,0.72)]"
              : "drop-shadow-[0_26px_34px_rgba(24,18,8,0.48)]"
          }`}
        >
          <defs>
            {/* Horizontal woven willow rib pattern for the hamper body */}
            <pattern
              id="swissWillowBody"
              width="38"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <rect width="38" height="16" fill="#5e3214" />
              {/* Row 1 alternating willow rods */}
              <rect x="0.5" y="1" width="18" height="6.2" rx="3" fill="#c78a4e" />
              <rect x="1.5" y="1.5" width="16" height="2.2" rx="1.1" fill="#ecc085" opacity="0.72" />
              <rect x="19.5" y="1" width="18" height="6.2" rx="3" fill="#a86a35" />
              <rect x="20.5" y="1.5" width="16" height="2" rx="1" fill="#d79e63" opacity="0.6" />
              {/* Row 2 staggered */}
              <rect x="10" y="8.8" width="18" height="6.2" rx="3" fill="#be8045" />
              <rect x="11" y="9.3" width="16" height="2.2" rx="1.1" fill="#e6b87b" opacity="0.68" />
              <rect x="-9" y="8.8" width="18" height="6.2" rx="3" fill="#9c5e2c" />
              <rect x="29" y="8.8" width="18" height="6.2" rx="3" fill="#9c5e2c" />
              {/* Vertical willow stakes */}
              <line x1="19" y1="0" x2="19" y2="16" stroke="#47220b" strokeOpacity="0.48" strokeWidth="1.6" />
              <line x1="38" y1="0" x2="38" y2="16" stroke="#47220b" strokeOpacity="0.48" strokeWidth="1.6" />
            </pattern>

            {/* Foreshortened denser willow pattern for top domed lid */}
            <pattern
              id="swissWillowLid"
              width="34"
              height="11"
              patternUnits="userSpaceOnUse"
            >
              <rect width="34" height="11" fill="#683a19" />
              <rect x="0.5" y="0.8" width="16" height="4.2" rx="2.1" fill="#d79d61" />
              <rect x="1.5" y="1.1" width="14" height="1.5" rx="0.7" fill="#f6d59e" opacity="0.78" />
              <rect x="17.5" y="0.8" width="16" height="4.2" rx="2.1" fill="#bc7f46" />
              <rect x="9" y="6" width="16" height="4.2" rx="2.1" fill="#ce9256" />
              <rect x="10" y="6.3" width="14" height="1.4" rx="0.7" fill="#f0cb90" opacity="0.7" />
              <rect x="-8" y="6" width="16" height="4.2" rx="2.1" fill="#b0723b" />
              <rect x="26" y="6" width="16" height="4.2" rx="2.1" fill="#b0723b" />
            </pattern>

            {/* Sunlit lighting gradients across 3D hamper volume */}
            <linearGradient id="bodyShade" x1="0" y1="0" x2="1" y2="0.3">
              <stop offset="0%" stopColor="#fff3d4" stopOpacity="0.18" />
              <stop offset="48%" stopColor="#000000" stopOpacity="0" />
              <stop offset="82%" stopColor="#3a1a07" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#261003" stopOpacity="0.44" />
            </linearGradient>

            <linearGradient id="bodyUnderLidShadow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2b1204" stopOpacity="0.62" />
              <stop offset="22%" stopColor="#2b1204" stopOpacity="0.18" />
              <stop offset="78%" stopColor="#2b1204" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#240e02" stopOpacity="0.36" />
            </linearGradient>

            <linearGradient id="lidSunSheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff5dc" stopOpacity="0.32" />
              <stop offset="52%" stopColor="#fff5dc" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#4c240a" stopOpacity="0.28" />
            </linearGradient>

            <linearGradient id="rimRollGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f0c78b" />
              <stop offset="48%" stopColor="#c98b50" />
              <stop offset="100%" stopColor="#7a431d" />
            </linearGradient>

            <linearGradient id="twistedHandleGrad" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#b0703a" />
              <stop offset="28%" stopColor="#e5b378" />
              <stop offset="54%" stopColor="#c8894f" />
              <stop offset="84%" stopColor="#9d5f2d" />
              <stop offset="100%" stopColor="#78421b" />
            </linearGradient>

            <linearGradient id="leatherStrapGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4d2612" />
              <stop offset="28%" stopColor="#7a4224" />
              <stop offset="55%" stopColor="#894d2c" />
              <stop offset="84%" stopColor="#65351a" />
              <stop offset="100%" stopColor="#43200e" />
            </linearGradient>

            <linearGradient id="brassBuckleGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f9e3a8" />
              <stop offset="35%" stopColor="#d4a652" />
              <stop offset="70%" stopColor="#a7782a" />
              <stop offset="100%" stopColor="#eed28c" />
            </linearGradient>

            <radialGradient id="blanketContactShadow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#261408" stopOpacity="0.62" />
              <stop offset="72%" stopColor="#261408" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#261408" stopOpacity="0" />
            </radialGradient>

            <filter id="strapDropShadow" x="-25%" y="-10%" width="150%" height="130%">
              <feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#240f04" floodOpacity="0.48" />
            </filter>
          </defs>

          {/* Soft grounded shadow underneath the basket onto the picnic blanket */}
          <ellipse cx="272" cy="382" rx="196" ry="26" fill="url(#blanketContactShadow)" />

          {/* ================================================================
              TALL ARCHED TWISTED-WILLOW HANDLE (anchored into wrapped collars)
             ================================================================ */}
          {/* Handle dark underside depth */}
          <path
            d="M 134 214 C 132 34, 376 26, 392 204"
            fill="none"
            stroke="#5a2e12"
            strokeWidth="28"
            strokeLinecap="round"
          />
          {/* Main sunlit twisted willow arch */}
          <path
            d="M 134 210 C 132 30, 376 22, 392 200"
            fill="none"
            stroke="url(#twistedHandleGrad)"
            strokeWidth="22"
            strokeLinecap="round"
          />
          {/* Twisted braided willow strands wrapping diagonally along arch */}
          <path
            d="M 134 206 C 132 32, 376 24, 392 198"
            fill="none"
            stroke="#6e3a18"
            strokeOpacity="0.52"
            strokeWidth="19"
            strokeDasharray="4 8"
            strokeLinecap="butt"
          />
          <path
            d="M 136 202 C 136 36, 372 28, 389 194"
            fill="none"
            stroke="#f7d69e"
            strokeOpacity="0.5"
            strokeWidth="5"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />

          {/* ================================================================
              TAPERED 3D WOVEN WILLOW HAMPER BODY
             ================================================================ */}
          <g>
            {/* Tapered rounded-bottom basket body silhouette */}
            <path
              d="M 78 228 L 462 228 L 434 366 Q 430 382 404 384 L 136 384 Q 110 382 106 366 Z"
              fill="url(#swissWillowBody)"
              stroke="#6c3a18"
              strokeWidth="2.5"
            />
            {/* 3D volume shading & under-lid cast shadow */}
            <path
              d="M 78 228 L 462 228 L 434 366 Q 430 382 404 384 L 136 384 Q 110 382 106 366 Z"
              fill="url(#bodyShade)"
            />
            <path
              d="M 78 228 L 462 228 L 434 366 Q 430 382 404 384 L 136 384 Q 110 382 106 366 Z"
              fill="url(#bodyUnderLidShadow)"
            />
            {/* Lower rolled willow rim band along the hamper lip */}
            <rect
              x="74"
              y="220"
              width="392"
              height="16"
              rx="8"
              fill="url(#rimRollGrad)"
              stroke="#6b3917"
              strokeWidth="1.5"
            />
            <line
              x1="84"
              y1="226"
              x2="456"
              y2="226"
              stroke="#fae0b2"
              strokeOpacity="0.52"
              strokeWidth="2"
              strokeDasharray="10 6"
              strokeLinecap="round"
            />
          </g>

          {/* ================================================================
              DOMED WOVEN WILLOW LID (overhanging slightly with chunky rim)
             ================================================================ */}
          <g>
            {/* Top perspective surface of the woven lid */}
            <path
              d="M 108 178 Q 270 166 432 178 L 474 206 Q 478 214 468 216 L 72 216 Q 62 214 66 206 Z"
              fill="url(#swissWillowLid)"
              stroke="#76421d"
              strokeWidth="2"
            />
            <path
              d="M 108 178 Q 270 166 432 178 L 474 206 Q 478 214 468 216 L 72 216 Q 62 214 66 206 Z"
              fill="url(#lidSunSheen)"
            />
            {/* Thick front rolled willow lip of the lid */}
            <rect
              x="64"
              y="204"
              width="412"
              height="18"
              rx="9"
              fill="url(#rimRollGrad)"
              stroke="#673615"
              strokeWidth="1.8"
            />
            {/* Braided willow roll creases along lid lip */}
            <line
              x1="76"
              y1="211"
              x2="464"
              y2="211"
              stroke="#fbe0b0"
              strokeOpacity="0.65"
              strokeWidth="2.5"
              strokeDasharray="12 7"
              strokeLinecap="round"
            />
          </g>

          {/* ================================================================
              WRAPPED RATTAN HANDLE COLLARS (left & right anchor cuffs)
             ================================================================ */}
          <g>
            {/* Left collar */}
            <rect x="114" y="188" width="38" height="24" rx="7" fill="#b4753d" stroke="#5d3012" strokeWidth="1.8" />
            <line x1="116" y1="194" x2="150" y2="194" stroke="#f0c78b" strokeWidth="2.2" />
            <line x1="116" y1="200" x2="150" y2="200" stroke="#5c2f12" strokeWidth="1.6" />
            <line x1="116" y1="206" x2="150" y2="206" stroke="#e4b374" strokeWidth="2" />
            {/* Right collar */}
            <rect x="374" y="184" width="36" height="22" rx="7" fill="#9c5f2e" stroke="#54290f" strokeWidth="1.8" />
            <line x1="376" y1="190" x2="408" y2="190" stroke="#ddb074" strokeWidth="2" />
            <line x1="376" y1="196" x2="408" y2="196" stroke="#54290f" strokeWidth="1.5" />
            <line x1="376" y1="202" x2="408" y2="202" stroke="#cc9557" strokeWidth="1.8" />
          </g>

          {/* ================================================================
              CENTERED SADDLE-LEATHER STRAP & ANTIQUE BRASS BUCKLE
             ================================================================ */}
          <g
            filter="url(#strapDropShadow)"
            className="transition-transform duration-300 group-hover:translate-y-[-2px]"
          >
            {/* Leather strap draping across the top of the lid toward center-right */}
            <path
              d="M 276 172 C 304 178, 326 190, 336 206 L 368 206 C 356 188, 332 175, 302 171 Z"
              fill="url(#leatherStrapGrad)"
            />
            {/* Vertical leather strap body wrapping down front of hamper */}
            <path
              d="M 334 204 L 370 204 L 365 352 Q 364 370 347 372 Q 331 370 330 352 Z"
              fill="url(#leatherStrapGrad)"
              stroke="#3a1b0a"
              strokeWidth="1.5"
            />
            {/* Delicate cream saddle stitching along strap */}
            <path
              d="M 339 210 L 335 350 Q 335 364 347 366 Q 360 364 360 350 L 365 210"
              fill="none"
              stroke="#d9b086"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="3.5 3.5"
            />

            {/* Leather keeper loop below buckle */}
            <rect
              x="331"
              y="286"
              width="38"
              height="10"
              rx="3"
              fill="#592c14"
              stroke="#381909"
              strokeWidth="1.2"
            />

            {/* Shining Antique Brass Rectangular Buckle */}
            <rect
              x="328"
              y="240"
              width="44"
              height="40"
              rx="7"
              fill="none"
              stroke="url(#brassBuckleGrad)"
              strokeWidth="7"
            />
            {/* Inner buckle crossbar & pin prong */}
            <line
              x1="331"
              y1="259"
              x2="369"
              y2="259"
              stroke="#b08232"
              strokeWidth="4"
            />
            <line
              x1="350"
              y1="259"
              x2="350"
              y2="241"
              stroke="#f6df9e"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Subtle buckle hole below */}
            <circle cx="348" cy="316" r="2.6" fill="#2c1205" />
            <circle cx="348" cy="336" r="2.6" fill="#2c1205" />
          </g>

          {/* ================================================================
              FOREGROUND WHITE ALPINE DAISIES (tucked left of basket like photo)
             ================================================================ */}
          <g>
            {/* Delicate green meadow stems */}
            <g fill="none" stroke="#476e2b" strokeWidth="2.4" strokeLinecap="round">
              <path d="M 62 394 Q 68 354 78 320" />
              <path d="M 88 398 Q 92 360 112 336" />
              <path d="M 116 400 Q 124 374 140 356" />
              <path d="M 48 396 Q 44 366 42 344" />
              <path d="M 96 398 Q 84 344 74 294" />
              <path d="M 122 396 Q 112 356 100 314" />
            </g>
            {[
              { x: 74, y: 294, s: 1.05 },
              { x: 100, y: 314, s: 0.9 },
              { x: 42, y: 344, s: 0.95 },
              { x: 78, y: 334, s: 0.85 },
              { x: 112, y: 342, s: 0.92 },
              { x: 140, y: 358, s: 0.82 },
              { x: 64, y: 372, s: 0.9 },
              { x: 98, y: 378, s: 0.86 },
            ].map((d, idx) => (
              <g
                key={idx}
                transform={`translate(${d.x}, ${d.y}) scale(${d.s})`}
              >
                {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-11"
                    rx="3.3"
                    ry="8"
                    fill="#fffef9"
                    stroke="#ebe3d2"
                    strokeWidth="0.6"
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle cx="0" cy="0" r="5.5" fill="#e5a928" />
                <circle cx="-1.2" cy="-1.2" r="2.2" fill="#f7cf63" />
              </g>
            ))}
          </g>
        </svg>
      </button>

      {/* Quiet, high-contrast caption tucked cleanly over the picnic cloth */}
      <div className="mt-1 inline-flex flex-col items-center rounded-full bg-[#1e150c]/48 px-5 py-2 text-center backdrop-blur-xs">
        <p className="font-[family-name:var(--font-display)] text-base font-medium leading-tight text-[#fbf7ee] sm:text-lg">
          {summaryText}
        </p>
        <p className="mt-0.5 text-xs text-[#fbf7ee]/90">
          Tap the basket to unbuckle and open
        </p>
      </div>
    </div>
  );
}
