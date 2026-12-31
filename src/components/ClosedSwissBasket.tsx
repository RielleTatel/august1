"use client";

import { useState } from "react";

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
  const [plushBounce, setPlushBounce] = useState(false);
  const [bouquetRustle, setBouquetRustle] = useState(false);

  const triggerPlush = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPlushBounce(true);
    setTimeout(() => setPlushBounce(false), 420);
  };

  const triggerBouquet = (e: React.MouseEvent) => {
    e.stopPropagation();
    setBouquetRustle(true);
    setTimeout(() => setBouquetRustle(false), 420);
  };

  return (
    <div className="flex w-full flex-col items-center">
      <div className="relative w-full max-w-[360px] select-none sm:max-w-[640px] lg:max-w-[700px]">
        <svg
          viewBox="0 0 760 440"
          className={`h-auto w-full overflow-visible transition-all duration-500 ${
            isNight
              ? "brightness-[0.9] contrast-[1.04] drop-shadow-[0_24px_34px_rgba(6,10,20,0.72)]"
              : "drop-shadow-[0_26px_34px_rgba(24,18,8,0.48)]"
          }`}
        >
          <defs>
            {/* Horizontal woven willow rib pattern for hamper body */}
            <pattern
              id="swissWillowBody"
              width="38"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <rect width="38" height="16" fill="#5e3214" />
              <rect x="0.5" y="1" width="18" height="6.2" rx="3" fill="#c78a4e" />
              <rect x="1.5" y="1.5" width="16" height="2.2" rx="1.1" fill="#ecc085" opacity="0.72" />
              <rect x="19.5" y="1" width="18" height="6.2" rx="3" fill="#a86a35" />
              <rect x="20.5" y="1.5" width="16" height="2" rx="1" fill="#d79e63" opacity="0.6" />
              <rect x="10" y="8.8" width="18" height="6.2" rx="3" fill="#be8045" />
              <rect x="11" y="9.3" width="16" height="2.2" rx="1.1" fill="#e6b87b" opacity="0.68" />
              <rect x="-9" y="8.8" width="18" height="6.2" rx="3" fill="#9c5e2c" />
              <rect x="29" y="8.8" width="18" height="6.2" rx="3" fill="#9c5e2c" />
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

            {/* Vintage newspaper kraft wrapping pattern for the pink carnation bouquet */}
            <pattern
              id="kraftNewsprint"
              width="28"
              height="24"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-14)"
            >
              <rect width="28" height="24" fill="#dfbf93" />
              <line x1="2" y1="5" x2="24" y2="5" stroke="#8f6b46" strokeOpacity="0.34" strokeWidth="1.2" />
              <line x1="2" y1="9" x2="20" y2="9" stroke="#8f6b46" strokeOpacity="0.28" strokeWidth="1" />
              <line x1="2" y1="13" x2="25" y2="13" stroke="#b55344" strokeOpacity="0.34" strokeWidth="1.5" />
              <line x1="2" y1="17" x2="22" y2="17" stroke="#8f6b46" strokeOpacity="0.3" strokeWidth="1" />
              <line x1="2" y1="21" x2="18" y2="21" stroke="#8f6b46" strokeOpacity="0.26" strokeWidth="1" />
            </pattern>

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

            <radialGradient id="plushBodyGrad" cx="0.38" cy="0.3" r="0.72">
              <stop offset="0%" stopColor="#fffef9" />
              <stop offset="58%" stopColor="#f6efe3" />
              <stop offset="100%" stopColor="#ddd2c2" />
            </radialGradient>

            <radialGradient id="carnationGrad" cx="0.4" cy="0.35" r="0.65">
              <stop offset="0%" stopColor="#fff0f3" />
              <stop offset="52%" stopColor="#f9c3d0" />
              <stop offset="100%" stopColor="#e58ea4" />
            </radialGradient>

            <linearGradient id="pinkRibbonGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbd5e2" />
              <stop offset="55%" stopColor="#efb1c6" />
              <stop offset="100%" stopColor="#d98ba6" />
            </linearGradient>

            <filter id="strapDropShadow" x="-25%" y="-10%" width="150%" height="130%">
              <feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#240f04" floodOpacity="0.48" />
            </filter>

            <filter id="itemDropShadow" x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dx="2" dy="8" stdDeviation="6" floodColor="#1c0e04" floodOpacity="0.38" />
            </filter>
          </defs>

          {/* Grounded contact shadows on the gingham blanket */}
          <ellipse cx="380" cy="390" rx="205" ry="26" fill="url(#blanketContactShadow)" />
          <ellipse cx="148" cy="394" rx="88" ry="18" fill="url(#blanketContactShadow)" />
          <ellipse cx="634" cy="392" rx="76" ry="20" fill="url(#blanketContactShadow)" />

          {/* ================================================================
              CENTER: GAB & BREY'S CLICKABLE WOVEN WICKER PICNIC BASKET
             ================================================================ */}
          <g
            transform="translate(110, 6)"
            onClick={onOpen}
            role="button"
            tabIndex={0}
            aria-label="Open Gab and Brey's picnic basket"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen();
              }
            }}
            className="group cursor-pointer outline-none"
          >
            <g className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
              {/* Tall arched twisted-willow handle */}
              <path
                d="M 134 214 C 132 34, 376 26, 392 204"
                fill="none"
                stroke="#5a2e12"
                strokeWidth="28"
                strokeLinecap="round"
              />
              <path
                d="M 134 210 C 132 30, 376 22, 392 200"
                fill="none"
                stroke="url(#twistedHandleGrad)"
                strokeWidth="22"
                strokeLinecap="round"
              />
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

              {/* Tapered 3D woven willow hamper body */}
              <path
                d="M 78 228 L 462 228 L 434 366 Q 430 382 404 384 L 136 384 Q 110 382 106 366 Z"
                fill="url(#swissWillowBody)"
                stroke="#6c3a18"
                strokeWidth="2.5"
              />
              <path
                d="M 78 228 L 462 228 L 434 366 Q 430 382 404 384 L 136 384 Q 110 382 106 366 Z"
                fill="url(#bodyShade)"
              />
              <path
                d="M 78 228 L 462 228 L 434 366 Q 430 382 404 384 L 136 384 Q 110 382 106 366 Z"
                fill="url(#bodyUnderLidShadow)"
              />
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

              {/* Domed woven willow lid */}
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

              {/* Wrapped rattan handle collars */}
              <rect x="114" y="188" width="38" height="24" rx="7" fill="#b4753d" stroke="#5d3012" strokeWidth="1.8" />
              <line x1="116" y1="194" x2="150" y2="194" stroke="#f0c78b" strokeWidth="2.2" />
              <line x1="116" y1="200" x2="150" y2="200" stroke="#5c2f12" strokeWidth="1.6" />
              <line x1="116" y1="206" x2="150" y2="206" stroke="#e4b374" strokeWidth="2" />

              <rect x="374" y="184" width="36" height="22" rx="7" fill="#9c5f2e" stroke="#54290f" strokeWidth="1.8" />
              <line x1="376" y1="190" x2="408" y2="190" stroke="#ddb074" strokeWidth="2" />
              <line x1="376" y1="196" x2="408" y2="196" stroke="#54290f" strokeWidth="1.5" />
              <line x1="376" y1="202" x2="408" y2="202" stroke="#cc9557" strokeWidth="1.8" />

              {/* Saddle-leather strap & brass buckle */}
              <g filter="url(#strapDropShadow)">
                <path
                  d="M 276 172 C 304 178, 326 190, 336 206 L 368 206 C 356 188, 332 175, 302 171 Z"
                  fill="url(#leatherStrapGrad)"
                />
                <path
                  d="M 334 204 L 370 204 L 365 352 Q 364 370 347 372 Q 331 370 330 352 Z"
                  fill="url(#leatherStrapGrad)"
                  stroke="#3a1b0a"
                  strokeWidth="1.5"
                />
                <path
                  d="M 339 210 L 335 350 Q 335 364 347 366 Q 360 364 360 350 L 365 210"
                  fill="none"
                  stroke="#d9b086"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="3.5 3.5"
                />
                <rect x="331" y="286" width="38" height="10" rx="3" fill="#592c14" stroke="#381909" strokeWidth="1.2" />
                <rect x="328" y="240" width="44" height="40" rx="7" fill="none" stroke="url(#brassBuckleGrad)" strokeWidth="7" />
                <line x1="331" y1="259" x2="369" y2="259" stroke="#b08232" strokeWidth="4" />
                <line x1="350" y1="259" x2="350" y2="241" stroke="#f6df9e" strokeWidth="4" strokeLinecap="round" />
                <circle cx="348" cy="316" r="2.6" fill="#2c1205" />
                <circle cx="348" cy="336" r="2.6" fill="#2c1205" />
              </g>
            </g>
          </g>

          {/* ================================================================
              LEFT ITEM: PINK CARNATION BOUQUET WRAPPED IN NEWSPRINT + PINK BOW
             ================================================================ */}
          <g
            onClick={triggerBouquet}
            filter="url(#itemDropShadow)"
            className="cursor-pointer transition-transform duration-300"
            style={{
              transformOrigin: "146px 346px",
              transform: bouquetRustle
                ? "rotate(-26deg) scale(1.04)"
                : "rotate(-18deg)",
            }}
          >
            <title>Pink carnation bouquet</title>
            {/* Back newspaper kraft cone */}
            <path
              d="M 88 264 L 182 222 L 210 318 L 154 398 Q 142 406 132 396 L 84 316 Z"
              fill="url(#kraftNewsprint)"
              stroke="#8c643c"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Inner paper shadow depth */}
            <path
              d="M 96 270 L 178 232 L 198 310 L 146 376 Z"
              fill="#b99162"
              opacity="0.35"
            />

            {/* Misty baby's-breath / white limonium greenery sprigs */}
            <g stroke="#50763d" strokeWidth="2.2" strokeLinecap="round" fill="none">
              <path d="M 134 314 Q 108 268 78 242" />
              <path d="M 142 308 Q 134 252 132 214" />
              <path d="M 152 310 Q 178 266 206 244" />
              <path d="M 122 316 Q 94 294 68 282" />
              <path d="M 164 318 Q 194 296 218 284" />
            </g>
            {/* Green leaves nestled behind blooms */}
            <g fill="#5b8444" stroke="#3c5c2b" strokeWidth="1.2">
              <ellipse cx="104" cy="284" rx="14" ry="8" transform="rotate(-32 104 284)" />
              <ellipse cx="176" cy="276" rx="14" ry="8" transform="rotate(26 176 276)" />
              <ellipse cx="138" cy="260" rx="13" ry="8" transform="rotate(-8 138 260)" />
            </g>
            {/* Delicate misty white flower dots */}
            {[
              [78, 240], [86, 248], [72, 250], [92, 236],
              [132, 212], [124, 222], [140, 220], [134, 230], [116, 232],
              [206, 242], [198, 250], [212, 252], [190, 242],
              [68, 280], [76, 288], [84, 276],
              [216, 282], [208, 290], [200, 278],
              [154, 246], [114, 256], [174, 254],
            ].map(([bx, by], i) => (
              <circle
                key={i}
                cx={bx}
                cy={by}
                r={i % 2 === 0 ? 3.2 : 2.3}
                fill="#fffdf8"
                stroke="#d6ddd0"
                strokeWidth="0.6"
              />
            ))}

            {/* Five lush ruffled blush-pink carnations */}
            {[
              { x: 136, y: 274, r: 23 },
              { x: 102, y: 304, r: 21 },
              { x: 176, y: 298, r: 21 },
              { x: 146, y: 320, r: 23 },
              { x: 118, y: 332, r: 17 },
            ].map((fl, idx) => (
              <g key={idx} transform={`translate(${fl.x}, ${fl.y})`}>
                {/* Outer ruffled petal ring */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <circle
                    key={deg}
                    cx={Math.cos((deg * Math.PI) / 180) * (fl.r * 0.48)}
                    cy={Math.sin((deg * Math.PI) / 180) * (fl.r * 0.48)}
                    r={fl.r * 0.46}
                    fill="url(#carnationGrad)"
                    stroke="#d9899f"
                    strokeWidth="0.9"
                  />
                ))}
                {/* Inner soft ruffled core */}
                {[22, 94, 166, 238, 310].map((deg) => (
                  <circle
                    key={deg}
                    cx={Math.cos((deg * Math.PI) / 180) * (fl.r * 0.24)}
                    cy={Math.sin((deg * Math.PI) / 180) * (fl.r * 0.24)}
                    r={fl.r * 0.34}
                    fill="#ffe5ec"
                    stroke="#e79eb2"
                    strokeWidth="0.8"
                  />
                ))}
                <circle cx="0" cy="0" r={fl.r * 0.22} fill="#f7b9ca" opacity="0.8" />
              </g>
            ))}

            {/* Front folded newspaper kraft paper wrap */}
            <path
              d="M 86 318 Q 144 352 204 316 L 160 394 Q 146 404 132 394 Z"
              fill="url(#kraftNewsprint)"
              stroke="#8c643c"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Soft fold highlight across front kraft collar */}
            <path
              d="M 94 324 Q 144 356 196 324"
              fill="none"
              stroke="#f5dfc0"
              strokeWidth="2.5"
              opacity="0.7"
            />

            {/* Pastel pink satin ribbon bow & trailing tails */}
            <g transform="translate(146, 376)">
              {/* Ribbon tails */}
              <path
                d="M -4 4 L -24 30 L -14 34 L 0 10 Z"
                fill="url(#pinkRibbonGrad)"
                stroke="#c27490"
                strokeWidth="1.2"
              />
              <path
                d="M 4 4 L 26 28 L 16 34 L 0 10 Z"
                fill="url(#pinkRibbonGrad)"
                stroke="#c27490"
                strokeWidth="1.2"
              />
              {/* Satin bow loops */}
              <ellipse
                cx="-14"
                cy="0"
                rx="14"
                ry="8"
                transform="rotate(-14 -14 0)"
                fill="url(#pinkRibbonGrad)"
                stroke="#c27490"
                strokeWidth="1.2"
              />
              <ellipse
                cx="14"
                cy="0"
                rx="14"
                ry="8"
                transform="rotate(14 14 0)"
                fill="url(#pinkRibbonGrad)"
                stroke="#c27490"
                strokeWidth="1.2"
              />
              <circle cx="0" cy="1" r="6" fill="#f7c0d3" stroke="#c27490" strokeWidth="1.2" />
            </g>
          </g>

          {/* ================================================================
              RIGHT ITEM: CUTE WHITE STUFFED DUCK PLUSHIE (big round eyes + orange beak!)
             ================================================================ */}
          <g
            onClick={triggerPlush}
            filter="url(#itemDropShadow)"
            className="cursor-pointer transition-transform duration-300"
            style={{
              transformOrigin: "636px 380px",
              transform: plushBounce
                ? "scale(1.07, 0.93) rotate(3deg)"
                : "scale(1, 1) rotate(0deg)",
            }}
          >
            <title>Cute white duck plushie</title>
            {/* Squishy floppy plush blanket-hood / top fold drooping softly on left */}
            <path
              d="M 564 252 C 556 218, 608 196, 654 214 C 686 226, 706 258, 708 308 C 710 356, 686 388, 636 392 C 584 396, 554 364, 554 316 C 554 288, 560 270, 564 252 Z"
              fill="url(#plushBodyGrad)"
              stroke="#b7aa98"
              strokeWidth="2.2"
            />
            {/* Soft plush fabric hood/ear fold draping gently along the left cheek like the photo */}
            <path
              d="M 576 238 C 556 254, 548 282, 556 312 C 562 326, 574 328, 582 314 C 586 296, 586 274, 596 254"
              fill="#f8f2e7"
              stroke="#bdb09e"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Subtle cozy tummy & seam folds */}
            <path
              d="M 574 360 Q 634 380 690 358"
              fill="none"
              stroke="#d5c8b6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Little tiny white plush flipper/wing tucked on the right side */}
            <ellipse
              cx="698"
              cy="326"
              rx="14"
              ry="24"
              transform="rotate(-18 698 326)"
              fill="#f5eee2"
              stroke="#b7aa98"
              strokeWidth="2"
            />

            {/* Iconic BIG ROUND CLOSE-SET FUZZY WHITE PLUSH EYES (matching the exact Miniso duck!) */}
            <g transform="translate(626, 286)">
              {/* Left fluffy white eye */}
              <circle
                cx="-16"
                cy="2"
                r="17.5"
                fill="#fffefb"
                stroke="#cfc4b4"
                strokeWidth="1.8"
              />
              {/* Right fluffy white eye (touching gently next to left eye) */}
              <circle
                cx="16"
                cy="-1"
                r="17.5"
                fill="#fffefb"
                stroke="#cfc4b4"
                strokeWidth="1.8"
              />
              {/* Big dark charcoal felt pupils */}
              <circle cx="-13" cy="2" r="7.2" fill="#2b2420" />
              <circle cx="14" cy="-1" r="7.2" fill="#2b2420" />
              {/* Tiny sparkling eye highlights */}
              <circle cx="-15.5" cy="-0.5" r="2.1" fill="#ffffff" opacity="0.88" />
              <circle cx="11.5" cy="-3.5" r="2.1" fill="#ffffff" opacity="0.88" />

              {/* Iconic cute puckered orange plush duck beak tucked right below eyes */}
              <ellipse
                cx="1"
                cy="20"
                rx="11"
                ry="8.5"
                fill="#f08328"
                stroke="#b85914"
                strokeWidth="1.6"
              />
              <ellipse
                cx="1"
                cy="18.5"
                rx="6.5"
                ry="3.6"
                fill="#ffaa52"
                opacity="0.72"
              />
              <ellipse cx="1" cy="21.5" rx="4.2" ry="2.2" fill="#8f3d0b" />
            </g>

            {/* Cute subtle rosy blush cheeks */}
            <ellipse cx="592" cy="316" rx="9" ry="5" fill="#f2b2bc" opacity="0.45" />
            <ellipse cx="662" cy="314" rx="9" ry="5" fill="#f2b2bc" opacity="0.45" />
          </g>
        </svg>
      </div>

      {/* Quiet, high-contrast caption tucked cleanly below the picnic basket */}
      <button
        type="button"
        onClick={onOpen}
        className="mt-1 inline-flex cursor-pointer flex-col items-center rounded-full bg-[#1e150c]/52 px-5 py-2 text-center backdrop-blur-xs transition hover:bg-[#1e150c]/64"
      >
        <p className="font-[family-name:var(--font-display)] text-base font-medium leading-tight text-[#fbf7ee] sm:text-lg">
          {summaryText}
        </p>
        <p className="mt-0.5 text-xs text-[#fbf7ee]/90">
          Tap the basket to unbuckle and open
        </p>
      </button>
    </div>
  );
}
