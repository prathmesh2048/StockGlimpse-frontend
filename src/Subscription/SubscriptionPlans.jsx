import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, ShieldCheck } from "lucide-react";
import Navbar from "../Navbar/Navbar";
import axios from "axios";
import ENV from "../config";

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const FEATURES = [
  "Unlimited trade analysis",
  "Scored entries with reasons",
  "Sector and Nifty context",
  "Drawdown and peak tracking",
  "Pulse: mistakes and habits in ₹",
  "Full charts and drawing tools",
  "Notes and shareable images",
];

// ILLUSTRATIVE SAMPLE shown on the pricing page only.
// TODO: replace these numbers with a real trade you analysed in Tradeye (HDFC Bank or any other).
// Real, checkable numbers build far more trust than made-up ones.
// The X-ray chart below has its own copy of these prices, so update both together.
const SAMPLE = {
  stock: "HDFC Bank",
  buy: "₹868.00",
  sold: "₹905",
  boughtBack: "₹962",
  moveAfterSale: "+6.3%",
  gainOnTrade: "+4.3%",
};

const PLANS = [
  {
    id: "monthly",
    name: "Monthly",
    amount: 99,
    now: "₹99",
    unit: "",
    line: "No big upfront payment.",
    cta: "Start for ₹99",
  },
  {
    id: "yearly",
    name: "Yearly",
    amount: 999,
    now: "₹999",
    unit: "",
    line: "Just ₹83 a month.",
    cta: "Get Yearly Access",
  },
];

// Habits the simulator can model. `pct` is only a starting point for the slider.
const HABITS = [
  { id: "early-sell", name: "Sold too early", label: "Trades sold too early", pct: 1.5 },
  { id: "early-buy", name: "Bought too early", label: "Trades bought too early", pct: 1.5 },
  { id: "oversize", name: "Oversized position", label: "Oversized trades", pct: 1 },
  { id: "nifty", name: "Behind Nifty at entry", label: "Entries behind Nifty", pct: 1.2 },
];

const MONTHLY_PRICE = 99;
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

// Modest starting numbers so the result feels believable: 4 of 20 trades, ₹50,000, 1.5%.
const DEFAULT_TRADES = 20;
const DEFAULT_SIZE = 50000;
const DEFAULT_AFFECTED = 4;

const auth = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
    "Content-Type": "application/json",
  },
});

// ILLUSTRATIVE candles, not real HDFC Bank prices. Matches SAMPLE: buy 868, sold 905, bought back 962.
const CLOSE = [790,808,826,845,860,848,830,835,812,796,786,772,776,763,765,764,773,781,796,810,845,858,846,838,834,840,852,868,876,872,886,897,891,900,905,899,920,941,955];
const WICK = [[5,9],[8,3],[3,6],[11,4],[2,7],[9,3],[4,8],[12,5],[3,4],[6,10],[2,3],[7,5],[3,16],[5,9],[8,7],[9,9],[4,3],[10,4],[3,8],[6,2],[4,7]];
const BUY = 27;
const SELL = 34;
const x = (i) => 8 + i * 9;
const y = (p) => 232 - (p - 750) * 0.9;

const CANDLES = CLOSE.map((close, i) => {
  const open = i === 0 ? 780 : i === BUY ? 850 : CLOSE[i - 1];
  const [up, down] = WICK[i % WICK.length];
  let high = Math.max(open, close) + up;
  if (i < BUY) high = Math.min(high, 862);
  if (i === SELL) high = 909;
  if (i === 38) high = 962;
  return { open, close, high, low: Math.min(open, close) - down };
});

const ema = (n) => {
  let e = CLOSE[0] - 4;
  return CLOSE.map((c, i) => {
    e += ((c - e) * 2) / (n + 1);
    return `${x(i)},${y(e)}`;
  }).join(" ");
};

function Chart({ scanned }) {
  return (
    <svg viewBox="0 0 400 260" fontSize="10" className="block h-auto w-full" aria-hidden="true">
      {CANDLES.map(({ open, close, high, low }, i) => {
        const rise = close >= open;
        let color = scanned ? (rise ? "#4fd69c" : "#ff6b7a") : rise ? "#8b90a0" : "#565b6b";
        if (scanned && i === BUY) color = "#e8c066";
        return (
          <g key={i} fill={color} stroke={color}>
            <path d={`M${x(i)} ${y(high)}V${y(low)}`} />
            <rect x={x(i) - 3} y={y(Math.max(open, close))} width="6" height={Math.max(1.2, Math.abs(close - open) * 0.9)} />
          </g>
        );
      })}

      {!scanned &&
        [[BUY, 868, "B"], [SELL, 905, "S"]].map(([i, p, t]) => (
          <g key={t} fill="#fff" textAnchor="middle">
            <circle cx={x(i)} cy={y(p)} r="3.5" />
            <text x={x(i)} y={y(p) - 12}>{t}</text>
          </g>
        ))}

      {scanned && (
        <>
          {[[862, "Resistance", "#e8c066"], [752, "Support", "#8a93a6"]].map(([p, t, c]) => (
            <g key={t}>
              <path d={`M0 ${y(p)}H360`} stroke={c} opacity=".55" />
              <text x="2" y={y(p) - 5} fill={c}>{t}</text>
              <rect x="364" y={y(p) - 7} width="36" height="14" fill={c} />
              <text x="382" y={y(p) + 3.5} textAnchor="middle" fill="#0b0d12">{p}</text>
            </g>
          ))}
          <polyline points={ema(9)} fill="none" stroke="#6c9bff" strokeWidth="1.2" />
          <polyline points={ema(21)} fill="none" stroke="#d99a4e" strokeWidth="1.2" />
          {/* cup and handle */}
          <path
            d={`M${x(4)} ${y(838)}C${x(6)} ${y(730)} ${x(19)} ${y(730)} ${x(21)} ${y(830)}Q${x(24)} ${y(805)} ${x(26)} ${y(824)}`}
            fill="none" stroke="#e8c066" strokeWidth="1.6"
          />
          <g fill="#e8c066" textAnchor="middle">
            <text x={x(12.5)} y={y(752) - 6}>Cup</text>
            <text x={x(24)} y={y(805) + 13}>Handle</text>
          </g>
          <path d={`M${x(BUY)} ${y(847) + 4}V205H${x(BUY) + 12}`} fill="none" stroke="#e8c066" />
          <text x={x(BUY) + 16} y="204" fill="#e8c066" fontWeight="600">Buy 868</text>
          <text x={x(BUY) + 16} y="217" fill="#8a93a6">Breakout</text>
          <path d={`M${x(SELL)} ${y(909) - 3}V44H${x(SELL) - 10}`} fill="none" stroke="#fff" />
          <text x={x(SELL) - 14} y="47" textAnchor="end" fill="#fff" fontWeight="600">Sell 905</text>
          <text x="398" y={y(962) - 9} textAnchor="end" fill="#8a93a6">Bought back 962</text>
        </>
      )}
    </svg>
  );
}

function TradeXray({ features, score = 86 }) {
  const [pos, setPos] = useState(50);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    const tick = (t) => {
      setPos(Math.min(100, Math.max(0, 50 + 65 * Math.cos(t / 1800))));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [auto]);

  return (
    <div className="flex flex-col border border-[#232833] bg-[#0b0d12] p-6 tabular-nums text-[#e9ecf2] md:col-span-3 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="text-base font-semibold">
          HDFC Bank <span className="font-normal text-[#8a93a6]">Daily</span>
        </div>
        <div>
          <span className="mr-3 text-sm text-[#8a93a6]">Score {score}</span>
          <span className="text-2xl font-semibold text-[#4fd69c]">+4.3%</span>
        </div>
      </div>

      <div className="relative my-4 border-y border-[#232833] focus-within:outline focus-within:outline-1">
        <Chart />
        <div className="absolute inset-0 bg-[#0b0d12]" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <Chart scanned />
        </div>
        <div className="absolute inset-y-0 w-px bg-[#e9ecf2]" style={{ left: `${pos}%` }} />
        <input
          type="range" min="0" max="100" value={pos}
          aria-label="Compare plain chart with Tradeye analysis. Sample HDFC Bank trade: bought 868, sold 905, later 962."
          onChange={(e) => { setAuto(false); setPos(Number(e.target.value)); }}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="flex justify-between text-xs text-[#8a93a6]">
        <span>Drag to X-ray</span>
        <span>Illustrative data</span>
      </div>

      <ul className="mt-auto grid gap-x-6 pt-6 text-sm sm:grid-cols-2">
        {features.map((f) => (
          <li key={f} className="border-t border-[#232833] py-2">{f}</li>
        ))}
      </ul>
    </div>
  );
}

function Slider({ id, label, value, min, max, step = 1, display, onChange }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 md:grid-cols-[170px_1fr_90px] md:gap-y-0">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <output htmlFor={id} className="text-right text-sm font-bold text-slate-900 md:order-3">
        {display}
      </output>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="col-span-2 h-2 w-full cursor-pointer accent-slate-900 md:col-span-1"
      />
    </div>
  );
}

function Simulator() {
  const [habit, setHabit] = useState(HABITS[0]);
  const [trades, setTrades] = useState(DEFAULT_TRADES);
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [affected, setAffected] = useState(DEFAULT_AFFECTED);
  const [pct, setPct] = useState(HABITS[0].pct);

  const count = Math.min(affected, trades);
  const cost = count * size * (pct / 100);
  const oneTrade = size * (pct / 100);
  const months = oneTrade / MONTHLY_PRICE;
  const barWidth = Math.max(4, Math.min(100, (MONTHLY_PRICE / Math.max(cost, MONTHLY_PRICE)) * 100));

  const pickHabit = (h) => {
    setHabit(h);
    setPct(h.pct);
  };

  return (
    <section id="simulator" className="mt-6 scroll-mt-6 rounded-[14px] border border-slate-200 bg-white p-6 shadow-[0_12px_40px_rgba(17,24,39,0.06)] md:p-8">
      <h2 className="text-xl font-bold text-slate-900">What could one habit be costing you?</h2>
      <p className="mt-1 text-sm text-slate-500">
        Pick a habit and enter your own numbers. Nothing here is saved or sent anywhere.
      </p>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Trading habit">
        {HABITS.map((h) => (
          <button
            key={h.id}
            type="button"
            aria-pressed={habit.id === h.id}
            onClick={() => pickHabit(h)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${habit.id === h.id
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
          >
            {h.name}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-5">
        <Slider id="sim-trades" label="Trades per month" value={trades} min={2} max={40} display={trades} onChange={setTrades} />
        <Slider id="sim-size" label="Average position size" value={size} min={10000} max={500000} step={5000} display={inr(size)} onChange={setSize} />
        <Slider id="sim-count" label={habit.label} value={count} min={0} max={trades} display={`${count} of ${trades}`} onChange={setAffected} />
        <Slider id="sim-pct" label="Average % given away" value={pct} min={0.5} max={5} step={0.1} display={`${pct.toFixed(1)}%`} onChange={setPct} />
      </div>

      <div className="mt-7 border-t border-slate-200 pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-sm text-slate-500">Illustrative cost per month</div>
            <div className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">{inr(cost)}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500">Tradeye monthly</div>
            <div className="text-2xl font-extrabold text-emerald-700">{inr(MONTHLY_PRICE)}</div>
          </div>
        </div>

        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
          <div className="h-full rounded-full bg-emerald-600 transition-all duration-300" style={{ width: `${barWidth}%` }} />
        </div>
        <p className="mt-1 text-xs text-slate-500">Green is Tradeye's price next to your own estimate.</p>

        {oneTrade > 0 && (
          <p className="mt-4 text-[15px] font-semibold text-slate-700">
            One such trade ({inr(oneTrade)}) is about{" "}
            {months >= 1 ? `${months.toFixed(1)} months` : `${Math.round(months * 100)}% of a month`} of Tradeye.
          </p>
        )}

        <p className="mt-3 text-xs leading-relaxed text-slate-500">
          This is arithmetic on the numbers you entered, not a forecast. Tradeye shows you these patterns in your own
          trades. It does not predict results or prevent losses.
        </p>
        <a href="#plans" className="mt-4 inline-block text-sm font-semibold text-slate-900 underline underline-offset-4">
          Back to plans
        </a>
      </div>
    </section>
  );
}

export default function SubscriptionPlans() {
  const [loadingPlan, setLoadingPlan] = useState(null);
  const [planId, setPlanId] = useState("yearly");
  const plan = PLANS.find((p) => p.id === planId);

  const handlePayment = async (plan) => {
    if (loadingPlan) return;
    setLoadingPlan(plan.id);

    const loaded = await loadRazorpay();
    if (!loaded) {
      setLoadingPlan(null);
      return alert("Couldn't load the payment window. Please check your connection and try again.");
    }

    let res;
    try {
      // The backend should price the order from `plan`, not trust `amount` from the browser.
      res = await axios.post(
        `${ENV.BASE_API_URL}/api/razorpay_order/`,
        { amount: plan.amount, plan: plan.id },
        auth()
      );
    } catch (err) {
      setLoadingPlan(null);
      return alert(err.response?.data?.detail || "Something went wrong");
    }

    const data = res.data;
    const rzp = new window.Razorpay({
      key: data.key,
      amount: data.amount,
      currency: data.currency,
      order_id: data.orderId,
      name: "Tradeye",
      description: `${plan.name} plan`,
      modal: { ondismiss: () => setLoadingPlan(null) },
      handler: async (response) => {
        try {
          await axios.post(`${ENV.BASE_API_URL}/api/razorpay_callback/`, response, auth());
          window.location.href = "/";
        } catch (err) {
          setLoadingPlan(null);
          alert("Your payment went through but we couldn't activate your plan yet. Please contact support with your payment ID: " + response.razorpay_payment_id);
        }
      },
    });
    rzp.open();
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50 px-6 py-4 md:py-14 antialiased">
        <div className="mx-auto max-w-6xl">
          <div className="w-full flex flex-col items-center">
            <h1 className="font-['Plus_Jakarta_Sans'] text-center text-3xl md:text-[42px] md:leading-[1.15] font-extrabold tracking-tight text-slate-900">
              <span className="block">
                Pays for itself the first time you spot
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-400">
                a costly habit.
              </span>
            </h1>
          </div>

          {/* Plans */}
          <section id="plans" className="mt-8 scroll-mt-6">
            <div className="grid gap-6 md:grid-cols-5">
              {/* Price card */}
              <div className="flex flex-col rounded-[14px] border-2 border-slate-900 bg-white p-7 shadow-[0_16px_48px_rgba(17,24,39,0.12)] md:col-span-2 md:p-8">
                <div className="mb-5">
                  <h3 className="text-lg font-bold text-slate-900">Choose your plan</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Full access to every Tradeye feature.
                  </p>
                </div>

                {/* Both plans always visible */}
                <div className="grid grid-cols-2 gap-3">
                  {PLANS.map((p) => {
                    const selected = planId === p.id;
                    const yearly = p.id === "yearly";

                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setPlanId(p.id)}
                        className={`relative flex flex-col rounded-xl border-2 p-4 text-left transition ${
                          selected
                            ? "border-emerald-500 bg-emerald-50/60 ring-2 ring-emerald-500/10"
                            : "border-slate-200 bg-white hover:border-slate-400"
                        }`}
                      >
                        {yearly && (
                          <span className="absolute -top-3 right-2 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-bold text-white">
                            BEST VALUE
                          </span>
                        )}

                        <span className="text-sm font-semibold text-slate-600">{p.name}</span>

                        <span className="mt-3 text-3xl font-black tracking-tight text-slate-900">{p.now}</span>

                        <span className="mt-1 text-xs text-slate-500">{p.unit}</span>

                        {yearly ? (
                          <span className="mt-3 text-xs font-bold text-emerald-700">
                            Save ₹189
                          </span>
                        ) : (
                          <span className="mt-3 text-xs text-slate-500">Flexible billing</span>
                        )}

                      </button>
                    );
                  })}
                </div>


                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-800">
                  <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                  Your first 10 trades are free. Just upload your trade history.
                </div>

                {/* Primary: the lowest-friction first step. Paying is the secondary action. */}
                <Link
                  to="/select-broker"
                  className="mt-5 block w-full rounded-2xl border-2 border-slate-900 bg-slate-900 py-4 text-center text-lg font-bold text-white transition hover:bg-slate-800 active:scale-[0.98]"
                >
                  Try free with your trade history
                </Link>

                <button
                  onClick={() => handlePayment(plan)}
                  disabled={!!loadingPlan}
                  className="mt-4 w-full rounded-2xl border border-slate-300 py-3 text-[15px] font-semibold text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loadingPlan === plan.id ? "Opening checkout..." : plan.cta}
                </button>

                <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-medium text-slate-600">
                  <Link to="/demo" className="underline underline-offset-4 hover:text-slate-900">
                    View the demo
                  </Link>
                  <Link to="/refund-policy" className="underline underline-offset-4 hover:text-slate-900">
                    Refund policy
                  </Link>
                </div>
              </div>

              {/* What's included */}
              <TradeXray features={FEATURES} />
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600" strokeWidth={2} />
              Secure checkout through Razorpay. Instant access.
            </div>
          </section>

          {/* Proof: sample result and simulator */}
          <section className="mt-14">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900">
              Not sure it's worth it? Try your own numbers.
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                [`${SAMPLE.sold} → ${SAMPLE.boughtBack}`, "sold, then bought back higher"],
                [SAMPLE.moveAfterSale, `${SAMPLE.stock} move in the window after the sale`],
                [SAMPLE.gainOnTrade, "gain locked in on that trade"],
              ].map(([n, t]) => (
                <div key={t} className="rounded-xl border border-slate-200 bg-white px-4 py-4">
                  <div className="text-2xl font-extrabold tracking-tight text-slate-900">{n}</div>
                  <div className="mt-1 text-[13px] leading-snug text-slate-600">{t}</div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-500">Sample analysis. One example, not a promise of results.</p>

            <Simulator />
          </section>

          {/* Help and policies */}
          <section className="mt-12 rounded-[14px] border border-slate-200 bg-white p-6 md:p-8">
            <h2 className="text-lg font-bold text-slate-900">Before you pay</h2>
            <div className="mt-2 divide-y divide-slate-200">
              <details className="group py-4">
                <summary className="cursor-pointer text-[15px] font-semibold text-slate-800">
                  How do I get my tradebook?
                </summary>
                <p className="mt-2 text-sm text-slate-600">
                  On Zerodha, open Console, then Reports, then Tradebook, and download the file. For Groww and Angel One,
                  follow our{" "}
                  <Link to="/blogs/download-groww-angel-one-tradebook" className="font-medium text-slate-900 underline underline-offset-2">
                    step-by-step guide
                  </Link>
                  .
                </p>
              </details>
              <details className="group py-4">
                <summary className="cursor-pointer text-[15px] font-semibold text-slate-800">
                  What happens to my data?
                </summary>
                <p className="mt-2 text-sm text-slate-600">
                  Read exactly what we collect and how it is used in our{" "}
                  <Link to="/privacy-policy" className="font-medium text-slate-900 underline underline-offset-2">
                    privacy policy
                  </Link>
                  .
                </p>
              </details>
              <details className="group py-4">
                <summary className="cursor-pointer text-[15px] font-semibold text-slate-800">
                  What if it isn't for me?
                </summary>
                <p className="mt-2 text-sm text-slate-600">
                  Your first 10 trades are free, so you can see your own results first. Payment terms are in our{" "}
                  <Link to="/refund-policy" className="font-medium text-slate-900 underline underline-offset-2">
                    refund policy
                  </Link>{" "}
                  and{" "}
                  <Link to="/terms-and-conditions" className="font-medium text-slate-900 underline underline-offset-2">
                    terms
                  </Link>
                  .
                </p>
              </details>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}