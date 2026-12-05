import React, { useEffect, useState } from "react";

// Story in one loop: broker report -> upload -> chart -> entry gets scored
// -> reveal of what the stock did AFTER the sell ("left on the table").
// Same palette as the landing-page TradingIllustration. Sample data only.
const GREEN = "#26D07C";
const BLUE = "#4C8DFF";
const RED = "#F0524F";
const AMBER = "#FFB547";
const MUTED = "#8294B0";
const CARD = "#0F1829";
const LINE = "#26344F";
const GRID = "#18233A";
const FONT = "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";

// Realistic candles as [open, high, low, close] in chart y-units (smaller y = higher price).
// Mix of small bodies, a doji, a hammer (the entry), long wicks and strong trend candles.
const OHLC = [
  [390, 382, 400, 396],
  [396, 390, 410, 406],
  [406, 398, 416, 402],
  [402, 396, 420, 414],
  [414, 408, 422, 418],
  [416, 412, 436, 414], // 5: hammer, the entry
  [414, 404, 418, 406],
  [406, 396, 410, 398], // 7: the sell
  [398, 388, 408, 399], // 8: doji
  [398, 384, 402, 386],
  [386, 374, 390, 378],
  [378, 366, 388, 380],
  [380, 362, 384, 364],
  [364, 350, 368, 356], // 13: peak
];
const ENTRY = 5;
const EXIT = 7;
const PEAK = 13;

const CANDLES = OHLC.map(([open, high, low, close], i) => ({
  i,
  x: 66 + i * 20,
  open,
  high,
  low,
  close,
  isUp: close < open,
}));

const ema = (period) => {
  const a = 2 / (period + 1);
  let prev = -CANDLES[0].close;
  return CANDLES.map((c) => {
    prev = a * -c.close + (1 - a) * prev;
    return [c.x, -prev];
  });
};

const smooth = (pts) => {
  let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1].toFixed(1)}`;
  }
  return d;
};

const EMA_PATH = smooth(ema(4));

// Sample rows for the broker report card
const ROWS = [
  ["BEL", "12 Aug", "Buy", "50", "271.40"],
  ["ITC", "14 Aug", "Buy", "200", "418.15"],
  ["BEL", "02 Sep", "Sell", "50", "289.90"],
];

// Entry score: one segmented meter. Segment width = max points, fill = points earned.
const PARTS = [
  { got: 26, max: 30 }, // trend
  { got: 16, max: 20 }, // momentum
  { got: 11, max: 15 }, // volume
  { got: 22, max: 25 }, // support / resistance
  { got: 8, max: 10 }, // candle
];
const TOTAL = PARTS.reduce((s, p) => s + p.got, 0); // 83
const UNIT = 2.6; // px per point; 100 pts + 4 gaps of 4px = 276px
const SEGMENTS = PARTS.reduce((acc, p, k) => {
  const prevEnd = k === 0 ? 62 : acc[k - 1].x + acc[k - 1].w + 4;
  acc.push({ ...p, x: prevEnd, w: p.max * UNIT });
  return acc;
}, []);

const T_SCORE = 3.5; // seconds: score starts counting
const T_REVEAL = 5.3; // seconds: "left on the table" reveal

export default function ProcessIllustration() {
  const [score, setScore] = useState(0);
  const entry = CANDLES[ENTRY];
  const exit = CANDLES[EXIT];
  const peak = CANDLES[PEAK];
  const exitY = exit.close;
  const peakY = peak.high;

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setScore(TOTAL);
      return undefined;
    }
    let raf;
    const t0 = performance.now() + T_SCORE * 1000;
    const tick = (now) => {
      const p = Math.min(Math.max((now - t0) / 1100, 0), 1);
      setScore(Math.round(TOTAL * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const num = { fontVariantNumeric: "tabular-nums" };

  return (
    <div className="pi-wrap">
      <style>{`
        .pi-fade { opacity: 0; animation: pi-fade .5s ease-out forwards; }
        .pi-pop { opacity: 0; transform-box: fill-box; transform-origin: center; animation: pi-pop .45s cubic-bezier(.2,1.4,.4,1) forwards; }
        .pi-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: pi-draw 1.4s ease-out ${T_SCORE - 0.6}s forwards; }
        .pi-bar { transform-box: fill-box; transform-origin: left center; transform: scaleX(0); animation: pi-bar .8s ease-out forwards; }
        .pi-pulse { animation: pi-pulse 2.4s ease-in-out infinite; }
        .pi-alert { animation: pi-alert 1.8s ease-in-out ${T_REVEAL + 0.6}s infinite; }
        .pi-travel { opacity: 0; animation: pi-travel 2.2s ease-in-out 1.2s infinite; }
        @keyframes pi-fade { to { opacity: 1; } }
        @keyframes pi-pop { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: scale(1); } }
        @keyframes pi-draw { to { stroke-dashoffset: 0; } }
        @keyframes pi-bar { to { transform: scaleX(1); } }
        @keyframes pi-pulse { 0%,100% { opacity: .35; } 50% { opacity: .85; } }
        @keyframes pi-alert { 0%,100% { stroke-opacity: .35; } 50% { stroke-opacity: 1; } }
        @keyframes pi-travel {
          0% { transform: translateY(0); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(var(--d)); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pi-fade, .pi-pop { animation: none; opacity: 1; transform: none; }
          .pi-draw { animation: none; stroke-dashoffset: 0; }
          .pi-bar { animation: none; transform: scaleX(1); }
          .pi-pulse { animation: none; opacity: .6; }
          .pi-alert { animation: none; stroke-opacity: 1; }
          .pi-travel { display: none; }
        }
      `}</style>

      <svg
        viewBox="0 0 400 560"
        width="100%"
        height="auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        fontFamily={FONT}
        role="img"
        aria-label="Download your report from your broker, upload it, and see every entry scored on a chart, including how much the stock rose after you sold"
        style={{ display: "block", height: "auto" }}
      >
        <defs>
          <filter id="pi-glow" x="-300%" y="-60%" width="700%" height="220%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="pi-soft" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        {/* 1. The broker's report, as a clean little table */}
        <g className="pi-fade" style={{ animationDelay: "0.1s" }}>
          <rect x="40" y="20" width="320" height="112" rx="14" fill={CARD} stroke={LINE} />
          <text x="62" y="44" fill={MUTED} fontSize="13">Your broker's report</text>
          <circle className="pi-pulse" cx="326" cy="39" r="15" stroke={BLUE} strokeOpacity="0.5" />
          <circle cx="326" cy="39" r="12" fill={BLUE} fillOpacity="0.14" stroke={BLUE} />
          <path d="M326 32 v9 M321.5 37 l4.5 4.5 l4.5 -4.5 M321 46 h10" stroke={BLUE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

          <g fill="#5B6B88" fontSize="9.5">
            <text x="62" y="68">Stock</text>
            <text x="120" y="68">Date</text>
            <text x="180" y="68">Type</text>
            <text x="262" y="68" textAnchor="end">Qty</text>
            <text x="338" y="68" textAnchor="end">Price (₹)</text>
          </g>
          <line x1="62" y1="74" x2="338" y2="74" stroke={GRID} />
          {ROWS.map(([stock, date, type, qty, price], r) => {
            const y = 91 + r * 16;
            return (
              <g key={r} fontSize="11.5" style={num}>
                <text x="62" y={y} fill="#A9B7D0" fontWeight="600">{stock}</text>
                <text x="120" y={y} fill="#7C8CA8">{date}</text>
                <text x="180" y={y} fill={type === "Buy" ? GREEN : RED} fillOpacity="0.85">{type}</text>
                <text x="262" y={y} fill="#7C8CA8" textAnchor="end">{qty}</text>
                <text x="338" y={y} fill="#A9B7D0" textAnchor="end">{price}</text>
              </g>
            );
          })}
        </g>

        {/* connector 1 */}
        <g className="pi-fade" style={{ animationDelay: "0.7s" }}>
          <line x1="200" y1="132" x2="200" y2="176" stroke="#3A4A66" strokeDasharray="3 5" />
          <circle className="pi-travel" style={{ "--d": "42px" }} cx="200" cy="133" r="3.5" fill={BLUE} />
        </g>

        {/* 2. The file */}
        <g className="pi-fade" style={{ animationDelay: "1.1s" }}>
          <rect x="100" y="178" width="200" height="56" rx="14" fill={CARD} stroke={GREEN} strokeOpacity="0.55" />
          <path d="M121 193 h11 l8 8 v14 a2 2 0 0 1 -2 2 h-17 a2 2 0 0 1 -2 -2 v-20 a2 2 0 0 1 2 -2 z M132 193 v8 h8" stroke={GREEN} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
          <text x="154" y="211" fill="#E6ECF8" fontSize="14" fontWeight="600">Your trades</text>
          <circle cx="280" cy="206" r="9" fill="#0E2A1E" stroke={GREEN} strokeOpacity="0.7" />
          <path d="M275.5 206.5 l3 3 l5.5 -6" stroke={GREEN} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="200" y="256" fill={MUTED} fontSize="13" textAnchor="middle">Upload it. That's it.</text>
        </g>

        {/* connector 2 */}
        <g className="pi-fade" style={{ animationDelay: "1.6s" }}>
          <line x1="200" y1="264" x2="200" y2="288" stroke="#3A4A66" strokeDasharray="3 5" />
          <circle className="pi-travel" style={{ "--d": "22px", animationDelay: "1.7s" }} cx="200" cy="265" r="3.5" fill={GREEN} />
        </g>

        {/* 3. Chart card */}
        <g className="pi-fade" style={{ animationDelay: "1.9s" }}>
          <rect x="40" y="292" width="320" height="248" rx="14" fill={CARD} stroke={LINE} />
          <text x="62" y="320" fill={MUTED} fontSize="13">Every trade, scored</text>
          <rect x="262" y="304" width="80" height="26" rx="13" fill="#0E2A1E" stroke={GREEN} strokeOpacity="0.5" />
          <text x="302" y="321.5" fill={GREEN} fontSize="12" fontWeight="700" textAnchor="middle" style={num}>{score} / 100</text>
          <line x1="58" y1="372" x2="342" y2="372" stroke={GRID} />
          <line x1="58" y1="412" x2="342" y2="412" stroke={GRID} />
        </g>

        <g className="pi-pulse">
          <ellipse cx={entry.x} cy={(entry.open + entry.close) / 2} rx="20" ry="36" fill={GREEN} opacity="0.5" filter="url(#pi-soft)" />
        </g>

        {CANDLES.map((c) => {
          const color = c.isUp ? GREEN : RED;
          const isEntry = c.i === ENTRY;
          return (
            <g
              key={c.i}
              className="pi-fade"
              style={{ animationDelay: `${2.1 + c.i * 0.07}s` }}
              filter={isEntry ? "url(#pi-glow)" : undefined}
            >
              <line x1={c.x} y1={c.high} x2={c.x} y2={c.low} stroke={color} strokeWidth={isEntry ? 2.5 : 2} strokeLinecap="round" />
              <rect x={c.x - 5} y={Math.min(c.open, c.close)} width="10" height={Math.max(Math.abs(c.open - c.close), 3)} rx="1.5" fill={color} />
            </g>
          );
        })}

        <path className="pi-draw" pathLength="1" d={EMA_PATH} stroke={BLUE} strokeWidth="2.25" strokeLinecap="round" />

        {/* Buy marker */}
        <g className="pi-pop" style={{ animationDelay: "3.3s" }}>
          <path d={`M${entry.x} ${entry.low + 8} l-6 9 h12 z`} fill={GREEN} />
          <rect x={entry.x - 22} y={entry.low + 21} width="44" height="20" rx="10" fill="#0E2A1E" stroke={GREEN} strokeOpacity="0.6" />
          <text x={entry.x} y={entry.low + 35} fill={GREEN} fontSize="12" fontWeight="700" textAnchor="middle">Buy</text>
        </g>

        {/* Score meter: five segments (one per factor), fills while the number counts up */}
        <g className="pi-fade" style={{ animationDelay: `${T_SCORE - 0.3}s` }}>
          {SEGMENTS.map((s, k) => (
            <rect key={`t${k}`} x={s.x} y="490" width={s.w} height="9" rx="4.5" fill="#1C2942" />
          ))}
        </g>
        {SEGMENTS.map((s, k) => (
          <rect
            key={`f${k}`}
            className="pi-bar"
            style={{ animationDelay: `${T_SCORE + k * 0.15}s` }}
            x={s.x}
            y="490"
            width={(s.w * s.got) / s.max}
            height="9"
            rx="4.5"
            fill={GREEN}
          />
        ))}
        <g className="pi-fade" style={{ animationDelay: `${T_SCORE + 1}s` }}>
          <text x="62" y="522" fill={GREEN} fontSize="12" fontWeight="700">Sound Entry</text>
          <text x="146" y="522" fill={MUTED} fontSize="12">Strong trend, near support</text>
        </g>

        {/* The punchline: you sold here, the stock kept going */}
        <g className="pi-pop" style={{ animationDelay: `${T_REVEAL - 0.5}s` }}>
          <path d={`M${exit.x} ${exit.low + 17} l-6 -9 h12 z`} fill={RED} />
          <rect x={exit.x - 22} y={exit.low + 21} width="44" height="20" rx="10" fill="#2A1112" stroke={RED} strokeOpacity="0.6" />
          <text x={exit.x} y={exit.low + 35} fill={RED} fontSize="12" fontWeight="700" textAnchor="middle">Sold</text>
        </g>

        <g className="pi-fade" style={{ animationDelay: `${T_REVEAL}s` }}>
          <line x1={exit.x + 8} y1={peakY} x2="346" y2={peakY} stroke={AMBER} strokeDasharray="4 4" strokeOpacity="0.8" />
          <line x1={exit.x + 8} y1={exitY} x2="346" y2={exitY} stroke={AMBER} strokeDasharray="4 4" strokeOpacity="0.45" />
          <path d={`M346 ${peakY + 2} V${exitY - 2} M342 ${peakY + 7} L346 ${peakY + 2} L350 ${peakY + 7} M342 ${exitY - 7} L346 ${exitY - 2} L350 ${exitY - 7}`} stroke={AMBER} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g className="pi-pop" style={{ animationDelay: `${T_REVEAL + 0.2}s` }}>
          <rect className="pi-alert" x="62" y="338" width="132" height="26" rx="13" fill="#2A1E0B" stroke={AMBER} strokeWidth="1.2" />
          <text x="128" y="355.5" fill={AMBER} fontSize="12" fontWeight="700" textAnchor="middle">Left on table +14%</text>
        </g>
      </svg>
    </div>
  );
}