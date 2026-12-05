import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ShieldCheck, Target, Activity, TrendingUp, BarChart3, LineChart, StickyNote } from "lucide-react";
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

// Every original feature is covered: "Unlimited trade analysis" is the badge, the rest are grouped into tiles.
const FEATURE_TILES = [
  { icon: Target, title: "Scored entries", text: "A score for every buy and sell, with the reasons" },
  { icon: TrendingUp, title: "Market context", text: "Sector and Nifty context at entry" },
  { icon: Activity, title: "What happened next", text: "Drawdown and peak after every trade" },
  { icon: BarChart3, title: "Pulse dashboard", text: "Your mistakes and habits, in rupees" },
  { icon: LineChart, title: "Full charts", text: "RSI, EMAs, volume, drawing tools, support and resistance levels, and candle patterns" },
  { icon: StickyNote, title: "Notes and sharing", text: "Notes on every trade, and shareable analysis images" },
];

// Illustrative sample shown on the pricing page only.
const SCORE_SAMPLE = [
  ["Trend", 72],
  ["Momentum", 64],
  ["Volume", 58],
  ["Support and resistance", 71],
  ["Candle", 60],
  ["Volatility", 70],
];

const PLANS = [
  {
    id: "monthly",
    name: "Monthly",
    amount: 99,
    was: "₹199",
    now: "₹99",
    unit: "",
    line: "No big upfront payment.",
    cta: "Start for ₹99",
  },
  {
    id: "yearly",
    name: "Yearly",
    amount: 999,
    was: "₹1,999",
    now: "₹999",
    unit: "",
    line: "Just ₹83 a month. Save ₹189.",
    cta: "Get Yearly Access",
  },
];

// Habits the simulator can model. `pct` is only a starting point for the slider.
const HABITS = [
  { id: "early-sell", name: "Sold too early", label: "Trades sold too early", pct: 2 },
  { id: "early-buy", name: "Bought too early", label: "Trades bought too early", pct: 1.5 },
  { id: "oversize", name: "Oversized position", label: "Oversized trades", pct: 1 },
  { id: "nifty", name: "Behind Nifty at entry", label: "Entries behind Nifty", pct: 1.2 },
];

const MONTHLY_PRICE = 99;
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

const auth = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
    "Content-Type": "application/json",
  },
});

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
  const [trades, setTrades] = useState(20);
  const [size, setSize] = useState(50000);
  const [affected, setAffected] = useState(6);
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
    const yearly = p.name.toLowerCase() === "yearly";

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

        <span className="text-sm font-semibold text-slate-600">
          {p.name}
        </span>

        <span className="mt-3 text-3xl font-black tracking-tight text-slate-900">
          {p.now}
        </span>

        <span className="mt-1 text-xs text-slate-500">
          {p.unit}
        </span>

        {yearly ? (
          <span className="mt-3 text-xs font-bold text-emerald-700">
            Save ₹189
          </span>
        ) : (
          <span className="mt-3 text-xs text-slate-500">
            Flexible billing
          </span>
        )}

        <span className={`mt-3 flex h-5 w-5 items-center justify-center rounded-full border ${
          selected
            ? "border-emerald-600 bg-emerald-600 text-white"
            : "border-slate-300"
        }`}>
          {selected && <Check className="h-3 w-3" strokeWidth={3} />}
        </span>
      </button>
    );
  })}
</div>

{/* Selected plan details */}
<div className="mt-5 rounded-xl bg-slate-50 px-5 py-4 ring-1 ring-slate-200">
  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
    Limited-time launch offer
  </div>

  <div className="mt-3 flex items-baseline gap-2.5">
    <span className="text-xl font-medium text-slate-300 line-through">
      {plan.was}
    </span>
    <span className="text-5xl font-black leading-none tracking-tighter text-slate-900">
      {plan.now}
    </span>
    <span className="text-base text-slate-500">{plan.unit}</span>
  </div>

  <p className="mt-2 text-sm font-semibold text-slate-700">
    {plan.line}
  </p>
</div>

<div className="mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-800">
  <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
  Your first 10 trades are free
</div>

<button
  onClick={() => handlePayment(plan)}
  disabled={!!loadingPlan}
  className="mt-5 w-full rounded-2xl border-2 border-slate-900 bg-slate-900 py-4 text-lg font-bold text-white transition hover:bg-slate-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
>
  {loadingPlan === plan.id ? "Opening checkout..." : plan.cta}
</button>

<Link
  to="/select-broker"
  className="mt-3 block w-full rounded-2xl border border-slate-300 py-3 text-center text-[15px] font-semibold text-slate-800 transition hover:bg-slate-50"
>
  Try free with your tradebook
</Link>

<div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-medium text-slate-600">
  <Link to="/demo" className="underline underline-offset-4 hover:text-slate-900">
    View the demo
  </Link>
  <a href="#simulator" className="underline underline-offset-4 hover:text-slate-900">
    What could a habit cost you?
  </a>
</div>
</div>


              {/* What's included */}
              <div className="flex flex-col rounded-[14px] bg-slate-950 p-7 text-white shadow-[0_16px_48px_rgba(17,24,39,0.18)] md:col-span-3 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-lg font-bold">Everything is included</div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    Unlimited trade analysis
                  </span>
                </div>

                <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold">BEL · Buy at ₹425.55</div>
                      <div className="mt-0.5 text-xs text-slate-400">Sample entry. The score rates the entry, not the outcome.</div>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="text-3xl font-black">86</span>
                      <span className="text-sm text-slate-400">/100</span>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {SCORE_SAMPLE.map(([k, v]) => (
                      <div key={k}>
                        <div className="flex justify-between text-xs text-slate-300">
                          <span>{k}</span>
                          <span>{v}</span>
                        </div>
                        <div className="mt-1 h-1.5 rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-emerald-400" style={{ width: `${v}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {FEATURE_TILES.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="flex gap-3 rounded-xl border border-white/10 p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                        <Icon className="h-4 w-4 text-emerald-300" strokeWidth={2} />
                      </span>
                      <div>
                        <div className="text-sm font-semibold">{title}</div>
                        <p className="mt-0.5 text-xs leading-snug text-slate-400">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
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
                ["+180%", "BEL move in the window after the sale"],
                ["₹369", "realised P&L on that same stock"],
                ["₹271 → ₹425", "sold, then bought back higher"],
              ].map(([n, t]) => (
                <div key={n} className="rounded-xl border border-slate-200 bg-white px-4 py-4">
                  <div className="text-2xl font-extrabold tracking-tight text-slate-900">{n}</div>
                  <div className="mt-1 text-xs leading-snug text-slate-500">{t}</div>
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