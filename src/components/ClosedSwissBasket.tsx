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

  const itemNightClass = isNight
    ? "brightness-[0.88] contrast-[1.04] drop-shadow-[0_14px_20px_rgba(6,10,20,0.72)]"
    : "drop-shadow-[0_14px_18px_rgba(24,16,8,0.42)]";

  return (
    <div className="flex w-full flex-col items-center">
      {/* Unified Picnic Blanket Vignette: Pink Carnation Bouquet · Woven Basket · Dumpling Chick Plushie */}
      <div className="relative flex w-full max-w-[376px] items-end justify-center select-none sm:max-w-[660px] lg:max-w-[740px]">
        {/* LEFT: Hand-painted Blush-Pink Carnation Newsprint Bouquet */}
        <button
          type="button"
          onClick={triggerBouquet}
          aria-label="Pink carnation bouquet"
          title="Pink carnation bouquet"
          className="relative z-20 -mr-10 mb-1 w-[30%] shrink-0 cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbf7ee] sm:-mr-14 sm:mb-2 sm:w-[27%]"
          style={{
            transform: bouquetRustle
              ? "rotate(-22deg) scale(1.05)"
              : "rotate(-15deg)",
          }}
        >
          {/* Soft grounded shadow on gingham blanket */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 left-1/2 h-4 w-[76%] -translate-x-1/2 rounded-full bg-[#1a0d05]/50 blur-[6px]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/items/carnation-bouquet.png"
            alt="Blush-pink carnation bouquet wrapped in vintage newspaper with pink ribbon"
            draggable={false}
            className={`relative z-10 h-auto w-full ${itemNightClass}`}
          />
        </button>

        {/* CENTER: Gab & Brey's Clickable 3D Woven Wicker Picnic Basket */}
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open Gab and Brey's picnic basket"
          className="group relative z-10 w-[56%] shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbf7ee] sm:w-[54%]"
        >
          <svg
            viewBox="0 0 540 420"
            className={`h-auto w-full overflow-visible transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.015] ${
              isNight
                ? "brightness-[0.9] contrast-[1.04] drop-shadow-[0_24px_34px_rgba(6,10,20,0.72)]"
                : "drop-shadow-[0_26px_34px_rgba(24,18,8,0.48)]"
            }`}
          >
            <defs>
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

            <ellipse cx="270" cy="382" rx="200" ry="26" fill="url(#blanketContactShadow)" />

            {/* Tall arched twisted-willow handle with crisp 2D cartoon ink outline */}
            <path
              d="M 134 212 C 132 30, 376 22, 392 202"
              fill="none"
              stroke="#432310"
              strokeWidth="31"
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
              stroke="#5c2f12"
              strokeOpacity="0.62"
              strokeWidth="19"
              strokeDasharray="4 8"
              strokeLinecap="butt"
            />
            <path
              d="M 136 202 C 136 36, 372 28, 389 194"
              fill="none"
              stroke="#fae0ad"
              strokeOpacity="0.62"
              strokeWidth="5"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />

            {/* Tapered 3D woven willow hamper body */}
            <path
              d="M 78 228 L 462 228 L 434 366 Q 430 382 404 384 L 136 384 Q 110 382 106 366 Z"
              fill="url(#swissWillowBody)"
            />
            <path
              d="M 78 228 L 462 228 L 434 366 Q 430 382 404 384 L 136 384 Q 110 382 106 366 Z"
              fill="url(#bodyShade)"
            />
            <path
              d="M 78 228 L 462 228 L 434 366 Q 430 382 404 384 L 136 384 Q 110 382 106 366 Z"
              fill="url(#bodyUnderLidShadow)"
            />
            <path
              d="M 78 228 L 462 228 L 434 366 Q 430 382 404 384 L 136 384 Q 110 382 106 366 Z"
              fill="none"
              stroke="#432310"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <rect
              x="74"
              y="220"
              width="392"
              height="16"
              rx="8"
              fill="url(#rimRollGrad)"
              stroke="#432310"
              strokeWidth="3.8"
            />
            <line
              x1="84"
              y1="226"
              x2="456"
              y2="226"
              stroke="#fae0b2"
              strokeOpacity="0.58"
              strokeWidth="2.2"
              strokeDasharray="10 6"
              strokeLinecap="round"
            />

            {/* Domed woven willow lid */}
            <path
              d="M 108 178 Q 270 166 432 178 L 474 206 Q 478 214 468 216 L 72 216 Q 62 214 66 206 Z"
              fill="url(#swissWillowLid)"
            />
            <path
              d="M 108 178 Q 270 166 432 178 L 474 206 Q 478 214 468 216 L 72 216 Q 62 214 66 206 Z"
              fill="url(#lidSunSheen)"
            />
            <path
              d="M 108 178 Q 270 166 432 178 L 474 206 Q 478 214 468 216 L 72 216 Q 62 214 66 206 Z"
              fill="none"
              stroke="#432310"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <rect
              x="64"
              y="204"
              width="412"
              height="18"
              rx="9"
              fill="url(#rimRollGrad)"
              stroke="#432310"
              strokeWidth="4"
            />
            <line
              x1="76"
              y1="211"
              x2="464"
              y2="211"
              stroke="#fbe0b0"
              strokeOpacity="0.68"
              strokeWidth="2.5"
              strokeDasharray="12 7"
              strokeLinecap="round"
            />

            {/* Wrapped rattan handle collars */}
            <rect x="114" y="188" width="38" height="24" rx="7" fill="#b4753d" stroke="#432310" strokeWidth="3.5" />
            <line x1="118" y1="194" x2="148" y2="194" stroke="#f0c78b" strokeWidth="2.2" />
            <line x1="118" y1="200" x2="148" y2="200" stroke="#4a240d" strokeWidth="1.8" />
            <line x1="118" y1="206" x2="148" y2="206" stroke="#e4b374" strokeWidth="2" />

            <rect x="374" y="184" width="36" height="22" rx="7" fill="#9c5f2e" stroke="#432310" strokeWidth="3.5" />
            <line x1="378" y1="190" x2="406" y2="190" stroke="#ddb074" strokeWidth="2" />
            <line x1="378" y1="196" x2="406" y2="196" stroke="#4a240d" strokeWidth="1.8" />
            <line x1="378" y1="202" x2="406" y2="202" stroke="#cc9557" strokeWidth="1.8" />

            {/* Saddle-leather strap & brass buckle */}
            <g filter="url(#strapDropShadow)">
              <path
                d="M 276 172 C 304 178, 326 190, 336 206 L 368 206 C 356 188, 332 175, 302 171 Z"
                fill="url(#leatherStrapGrad)"
                stroke="#3a1b0a"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path
                d="M 334 204 L 370 204 L 365 352 Q 364 370 347 372 Q 331 370 330 352 Z"
                fill="url(#leatherStrapGrad)"
                stroke="#3a1b0a"
                strokeWidth="3.6"
                strokeLinejoin="round"
              />
              <path
                d="M 339 210 L 335 350 Q 335 364 347 366 Q 360 364 360 350 L 365 210"
                fill="none"
                stroke="#e0ba92"
                strokeOpacity="0.52"
                strokeWidth="1.4"
                strokeDasharray="3.5 3.5"
              />
              <rect x="331" y="286" width="38" height="10" rx="3" fill="#592c14" stroke="#381909" strokeWidth="2.8" />
              {/* Bold cartoon ink backing for brass buckle */}
              <rect x="328" y="240" width="44" height="40" rx="7" fill="none" stroke="#3f1f0c" strokeWidth="11.5" />
              <rect x="328" y="240" width="44" height="40" rx="7" fill="none" stroke="url(#brassBuckleGrad)" strokeWidth="6.5" />
              <line x1="331" y1="259" x2="369" y2="259" stroke="#3f1f0c" strokeWidth="6.5" />
              <line x1="331" y1="259" x2="369" y2="259" stroke="#c8973d" strokeWidth="3.5" />
              <line x1="350" y1="259" x2="350" y2="241" stroke="#3f1f0c" strokeWidth="6.5" strokeLinecap="round" />
              <line x1="350" y1="259" x2="350" y2="241" stroke="#fae5a6" strokeWidth="3.6" strokeLinecap="round" />
              <circle cx="348" cy="316" r="2.8" fill="#2c1205" />
              <circle cx="348" cy="336" r="2.8" fill="#2c1205" />
            </g>
          </svg>
        </button>

        {/* RIGHT: Hand-painted Dumpling Chick Stuffed Animal */}
        <button
          type="button"
          onClick={triggerPlush}
          aria-label="Dumpling chick stuffed animal"
          title="Dumpling chick plushie"
          className="relative z-20 -ml-7 mb-2 w-[28%] shrink-0 cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbf7ee] sm:-ml-10 sm:mb-3 sm:w-[27%]"
          style={{
            transformOrigin: "center bottom",
            transform: plushBounce
              ? "scale(1.08, 0.91) rotate(3deg)"
              : "rotate(2deg)",
          }}
        >
          {/* Grounded shadow under orange webbed feet */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 left-1/2 h-4 w-[82%] -translate-x-1/2 rounded-full bg-[#1a0d05]/55 blur-[6px]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/items/dumpling-plushie.png"
            alt="Plump white dumpling-shaped chick stuffed animal with pleated crest and orange feet"
            draggable={false}
            className={`relative z-10 h-auto w-full ${itemNightClass}`}
          />
        </button>
      </div>

      {/* Quiet, high-contrast caption tucked cleanly below the picnic basket */}
      <button
        type="button"
        onClick={onOpen}
        className="mt-2 inline-flex cursor-pointer flex-col items-center rounded-full bg-[#1e150c]/52 px-5 py-2 text-center backdrop-blur-xs transition hover:bg-[#1e150c]/64"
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
