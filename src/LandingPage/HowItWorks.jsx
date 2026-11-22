
import React from "react";
import {
  Upload,
  CandlestickChart,
  ScanSearch,
  Activity,
  Target,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import PrecisionGridBackground from "./TopologyBackground.jsx";

const steps = [
  {
    title: "Import your tradebook",
    desc: "Upload your Zerodha, Groww or Angel One tradebook. Tradeye turns your executed orders into structured trade history.",
    icon: Upload,
  },
  {
    title: "Reconstruct every trade",
    desc: "See every buy and sell plotted on historical price charts. Follow your entries, exits and the price movement around them.",
    icon: CandlestickChart,
  },
  {
    title: "Evaluate every decision",
    desc: "Every trade receives a score based on trend, momentum, volume, volatility and support and resistance, with reasons behind the verdict.",
    icon: ScanSearch,
  },
  {
    title: "Understand market context",
    desc: "See how your stock moved against its sector and Nifty 50, and what happened after your entry, including drawdown and peak potential.",
    icon: Activity,
  },
  {
    title: "Discover your trading patterns",
    desc: "Identify your strongest setups, recurring mistakes, early exits and the habits affecting your trading performance.",
    icon: Target,
  },
  {
    title: "Turn analysis into improvement",
    desc: "Use evidence from your own trading history to understand what works, recognise weak decisions and make more informed trading choices.",
    icon: TrendingUp,
  },
];

function TradingIllustration() {
  const GREEN = "#26D07C";
  const RED = "#F0524F";
  const BLUE = "#4C8DFF";
  const AMBER = "#F5A524";
  const GRID = "#18233A";
  const MUTED = "#8294B0";
  const FONT = "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";

  // Swing structure: low, high, higher low, higher high, higher low, higher high
  const SWINGS = [
    [60, 350],
    [170, 240],
    [260, 300],
    [380, 150],
    [470, 230],
    [600, 80],
  ];

  const sizes = [10, 14, 8, 16, 12, 9, 15, 11, 13, 8, 17, 10, 14, 9, 12, 16, 8, 13, 11, 15, 9, 12, 14];
  const wickUp = [8, 12, 6, 10, 14, 7, 9, 12, 6, 11, 8, 13, 7, 10, 12, 6, 9, 12, 8, 11, 7, 10, 9];
  const wickDn = [10, 7, 12, 8, 6, 11, 9, 7, 13, 6, 10, 8, 12, 9, 6, 11, 7, 10, 12, 7, 9, 8, 11];
  const counter = [0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0];

  const ENTRY_I = 8; // lands on the higher low
  const EXIT_I = 13; // lands on the swing high

  const interp = (x) => {
    for (let i = 0; i < SWINGS.length - 1; i++) {
      const [x1, y1] = SWINGS[i];
      const [x2, y2] = SWINGS[i + 1];
      if (x <= x2) return { y: y1 + ((y2 - y1) * (x - x1)) / (x2 - x1), up: y2 < y1 };
    }
    return { y: SWINGS[SWINGS.length - 1][1], up: true };
  };

  const CANDLES = sizes.map((size, i) => {
    const x = 66 + i * 24;
    const { y, up } = interp(x);
    let isUp = counter[i] ? !up : up;
    let body = size;
    let wu = wickUp[i];
    let wd = wickDn[i];
    if (i === ENTRY_I) { isUp = true; body = 28; wd = 16; }
    if (i === EXIT_I) { isUp = false; body = 14; wu = 26; }
    const close = y;
    const open = isUp ? close + body : close - body;
    return {
      i,
      x,
      isUp,
      open,
      close,
      high: Math.min(open, close) - wu,
      low: Math.max(open, close) + wd,
      vol: 10 + body * 1.4 + (i % 4) * 3,
    };
  });

  // EMA on price (price = -y so a higher price is a smaller y)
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

  const EMA_FAST = smooth(ema(4));
  const EMA_SLOW = smooth(ema(9));
  const WAVE = "M" + SWINGS.map((p) => p.join(" ")).join(" L");

  const entry = CANDLES[ENTRY_I];
  const exit = CANDLES[EXIT_I];

  return (
    <div className="relative w-full max-w-3xl mx-auto mt-12 md:mt-20">
      <style>{`
        .swP-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: swP-draw 1.8s ease-out .6s forwards; }
        .swP-fade { opacity: 0; animation: swP-fade .35s ease-out forwards; }
        .swP-pulse { animation: swP-pulse 2.4s ease-in-out infinite; }
        @keyframes swP-draw { to { stroke-dashoffset: 0; } }
        @keyframes swP-fade { to { opacity: 1; } }
        @keyframes swP-pulse { 0%,100% { opacity: .35; } 50% { opacity: .85; } }
        @media (prefers-reduced-motion: reduce) {
          .swP-draw { animation: none; stroke-dashoffset: 0; }
          .swP-fade { animation: none; opacity: 1; }
          .swP-pulse { animation: none; opacity: .6; }
        }
      `}</style>

      <svg
        viewBox="0 0 720 470"
        className="w-full h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        fontFamily={FONT}
        role="img"
        aria-label="Swing trading chart: buy on the higher low with a glowing entry candle, sell at the swing high, with EMA 9 and EMA 21"
      >
        <defs>
          <linearGradient id="swP-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={BLUE} stopOpacity="0.16" />
            <stop offset="100%" stopColor={BLUE} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="swP-zone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={GREEN} stopOpacity="0" />
            <stop offset="100%" stopColor={GREEN} stopOpacity="0.1" />
          </linearGradient>
          <filter id="swP-glow" x="-300%" y="-60%" width="700%" height="220%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="swP-soft" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        {/* Grid + price axis */}
        {[80, 170, 260, 350].map((y, i) => (
          <g key={y}>
            <line x1="40" y1={y} x2="640" y2={y} stroke={GRID} strokeWidth="1" />
            <text x="652" y={y + 4} fill={MUTED} fontSize="11">
              {(152 - i * 6).toFixed(2)}
            </text>
          </g>
        ))}

        {/* Trade window */}
        <rect x={entry.x} y="30" width={exit.x - entry.x} height="362" fill="url(#swP-zone)" />
        <line x1={entry.x} y1="30" x2={entry.x} y2="392" stroke={GREEN} strokeOpacity="0.35" strokeDasharray="3 5" />
        <line x1={exit.x} y1="30" x2={exit.x} y2="392" stroke={AMBER} strokeOpacity="0.35" strokeDasharray="3 5" />

        {/* Uptrend support */}
        <line x1="60" y1="352" x2="560" y2="200" stroke="#3A4A66" strokeWidth="1" strokeDasharray="4 6" />

        {/* Swing wave (subtle, behind candles) */}
        <path d={`${WAVE} L600 392 L60 392 Z`} fill="url(#swP-area)" />
        <path d={WAVE} stroke={BLUE} strokeOpacity="0.35" strokeWidth="1.5" strokeLinejoin="round" />

        {/* Volume */}
        {CANDLES.map((c) => (
          <rect
            key={`v${c.i}`}
            x={c.x - 5}
            y={440 - c.vol}
            width="10"
            height={c.vol}
            rx="1.5"
            fill={c.isUp ? GREEN : RED}
            opacity={c.i === ENTRY_I ? 0.7 : 0.28}
          />
        ))}
        <line x1="40" y1="440" x2="640" y2="440" stroke="#2A3750" strokeWidth="1" />

        {/* Glow halo behind the entry candle */}
        <g className="swP-pulse">
          <ellipse
            cx={entry.x}
            cy={(entry.open + entry.close) / 2}
            rx="26"
            ry="46"
            fill={GREEN}
            opacity="0.55"
            filter="url(#swP-soft)"
          />
        </g>

        {/* Candles */}
        {CANDLES.map((c) => {
          const color = c.isUp ? GREEN : RED;
          const isEntry = c.i === ENTRY_I;
          return (
            <g
              key={c.i}
              className="swP-fade"
              style={{ animationDelay: `${c.i * 55}ms` }}
              filter={isEntry ? "url(#swP-glow)" : undefined}
            >
              <line
                x1={c.x}
                y1={c.high}
                x2={c.x}
                y2={c.low}
                stroke={color}
                strokeWidth={isEntry ? 2.5 : 2}
                strokeLinecap="round"
              />
              <rect
                x={c.x - 6}
                y={Math.min(c.open, c.close)}
                width="12"
                height={Math.max(Math.abs(c.open - c.close), 4)}
                rx="2"
                fill={color}
              />
            </g>
          );
        })}

        {/* EMAs */}
        <path className="swP-draw" pathLength="1" d={EMA_SLOW} stroke={AMBER} strokeWidth="2.25" strokeLinecap="round" />
        <path className="swP-draw" pathLength="1" d={EMA_FAST} stroke={BLUE} strokeWidth="2.5" strokeLinecap="round" />

        {/* Buy signal */}
        <g className="swP-fade" style={{ animationDelay: "1.5s" }}>
          <path d={`M${entry.x} ${entry.low + 12} l-7 10 h14 z`} fill={GREEN} />
          <rect
            x={entry.x - 26}
            y={entry.low + 28}
            width="52"
            height="22"
            rx="11"
            fill="#0E2A1E"
            stroke={GREEN}
            strokeOpacity="0.6"
          />
          <text x={entry.x} y={entry.low + 43} fill={GREEN} fontSize="12" fontWeight="700" textAnchor="middle">
            Buy
          </text>
         
        </g>

        {/* Sell signal */}
        <g className="swP-fade" style={{ animationDelay: "1.9s" }}>
          <circle cx={exit.x} cy={exit.high} r="12" stroke={AMBER} strokeOpacity="0.45" />
          <circle cx={exit.x} cy={exit.high} r="5" fill={AMBER} />
          <rect
            x={exit.x - 26}
            y={exit.high - 48}
            width="52"
            height="22"
            rx="11"
            fill="#2E2208"
            stroke={AMBER}
            strokeOpacity="0.6"
          />
          <text x={exit.x} y={exit.high - 33} fill={AMBER} fontSize="12" fontWeight="700" textAnchor="middle">
            Sell
          </text>
        </g>

        {/* Higher high tag */}
        <g className="swP-fade" style={{ animationDelay: "2.1s" }}>
          <circle cx="600" cy="80" r="5" fill={BLUE} />
          <circle cx="600" cy="80" r="12" stroke={BLUE} strokeOpacity="0.4" />
          <text x="600" y="58" fill={MUTED} fontSize="11" textAnchor="middle">
            Higher high
          </text>
        </g>

        {/* Legend */}
        <g fontSize="12" fill="#C5D0E3">
          <line x1="60" y1="26" x2="80" y2="26" stroke={BLUE} strokeWidth="2.5" strokeLinecap="round" />
          <text x="88" y="30">EMA 9</text>
          <line x1="148" y1="26" x2="168" y2="26" stroke={AMBER} strokeWidth="2.25" strokeLinecap="round" />
          <text x="176" y="30">EMA 21</text>
        </g>

        {/* Result card */}
        <g className="swP-fade" style={{ animationDelay: "2.3s" }}>
          <rect x="60" y="48" width="214" height="92" rx="12" fill="#0F1829" stroke="#26344F" />
          <text x="78" y="72" fill={MUTED} fontSize="12">Swing trade · 6 days</text>
          <text x="78" y="106" fill={GREEN} fontSize="28" fontWeight="700">+18.2%</text>
          <rect x="188" y="88" width="68" height="26" rx="13" fill="#0E2A1E" stroke={GREEN} strokeOpacity="0.5" />
          <text x="222" y="105" fill={GREEN} fontSize="12" fontWeight="700" textAnchor="middle">
            84 / 100
          </text>
          <text x="78" y="128" fill={MUTED} fontSize="11">Trade analysis · Strong</text>
        </g>

        {/* Day labels */}
        <text x={entry.x} y="460" fill={MUTED} fontSize="11" textAnchor="middle">Day 1</text>
        <text x={exit.x} y="460" fill={MUTED} fontSize="11" textAnchor="middle">Day 6</text>
      </svg>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#020617] border-t border-white/5 py-20 md:py-20"
    >
      <PrecisionGridBackground />

      <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">

          {/* Left side */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <span className="text-blue-400 font-mono text-xs tracking-[0.2em] uppercase">
              The Tradeye process
            </span>

            <h2 className="mt-6 text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-tight leading-[1.08] text-white">
              Turn trading chaos into your
              <span className="block text-slate-500">
                unfair advantage.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-slate-400 text-base leading-7">
              Discover how Tradeye transforms your broker tradebook into
              detailed trade reviews, market-context analysis and insights
              drawn from your own trading history.
            </p>

            <TradingIllustration />
          </div>

          {/* Right side: Timeline */}
          <div className="lg:col-span-7 relative">

            {/* Timeline line */}
            <div className="absolute left-[27px] sm:left-[34px] top-8 bottom-8 w-px bg-gradient-to-b from-blue-500/70 via-slate-700 to-transparent" />

            <div className="space-y-8 md:space-y-10">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <article
                    key={step.title}
                    className="relative grid grid-cols-[56px_1fr] sm:grid-cols-[70px_1fr] gap-4 sm:gap-6 items-start"
                  >
                    {/* Number */}
                    <div className="relative z-10 w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-full border border-slate-600 bg-[#080F1E] flex items-center justify-center text-slate-300 text-lg sm:text-xl font-light">
                      0{index + 1}
                    </div>

                    {/* Step content */}
                    <div className="pt-1 sm:pt-2 pb-7 border-b border-white/10">
                      <div className="flex items-center gap-3 mb-3">
                        <Icon
                          size={19}
                          strokeWidth={1.6}
                          className="text-blue-400 shrink-0"
                        />

                        <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white tracking-tight">
                          {step.title}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base text-slate-400 leading-7 max-w-xl">
                        {step.desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
