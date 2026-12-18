import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "../Navbar/Navbar";
import Footer from "../LandingPage/Footer";

/* Why You Sell Stocks Too Early (and How to Measure It)
   Route: /blogs/why-you-sell-too-early   (one file, no other dependencies) */

const URL_PATH = "/blogs/why-you-sell-too-early";
const TITLE = "Why You Sell Stocks Too Early (and How to Measure It)";
const DESCRIPTION = "Selling winners too early is a common swing trading leak. Measure it with a simple 15-day method, a worked example and free Excel formulas.";
const DATE = "2026-11-15";

const FAQ = [
  { q: "How do I know if I am selling too early?", a: "Record the sell price of each exit, then the highest and lowest prices in the next 15 trading days. If the average upside you missed is clearly bigger than the average dip you avoided across 20 or more exits, you are likely exiting early." },
  { q: "What is MFE in trading?", a: "MFE stands for maximum favourable excursion. It is the most profit a trade reached, measured from your entry or exit price. It shows how much potential the trade had." },
  { q: "Is selling early always a mistake?", a: "No. Sometimes the stock falls after you sell. Measure the dip after each exit as well, and compare it with the upside you missed." },
  { q: "How many trades do I need to measure this properly?", a: "Use at least 20 exits. With fewer, one or two big rallies can distort the average." }
];

const SIDE_PRICE_LINE = "Free to start · Plans from ₹99/month · No broker login needed"; // edit when pricing changes
const SIDE_FEATURES = [
  "Every buy and sell plotted on the chart",
  "Entry score out of 100 for each trade",
  "What the stock did after you sold, over 15 days",
  "Sector and Nifty context at entry",
  "Dashboard of your repeat mistakes and patterns",
  "Works with Zerodha, Groww and Angel One files",
];

function setTag(tag, attr, key, value, valueAttr = "content") {
  let el = document.head.querySelector(`${tag}[${attr}="${key}"]`);
  if (!el) { el = document.createElement(tag); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute(valueAttr, value);
}

function useSeo() {
  useEffect(() => {
    const prevTitle = document.title;
    const url = `https://tradeye.in${URL_PATH}`;
    document.title = `${TITLE} | Tradeye`;
    setTag("meta", "name", "description", DESCRIPTION);
    setTag("link", "rel", "canonical", url, "href");
    setTag("meta", "property", "og:type", "article");
    setTag("meta", "property", "og:title", TITLE);
    setTag("meta", "property", "og:description", DESCRIPTION);
    setTag("meta", "property", "og:url", url);
    setTag("meta", "name", "twitter:card", "summary");
    setTag("meta", "name", "twitter:title", TITLE);
    setTag("meta", "name", "twitter:description", DESCRIPTION);
    document.head.querySelectorAll('script[data-seo="blog"]').forEach((n) => n.remove());
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.setAttribute("data-seo", "blog");
    ld.type = "application/ld+json";
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article", headline: TITLE, description: DESCRIPTION,
          datePublished: `${DATE}T09:00:00+05:30`, dateModified: `${DATE}T09:00:00+05:30`,
          inLanguage: "en-IN", mainEntityOfPage: url,
          author: { "@type": "Person", name: "Prathmesh Nandurkar", url: "https://x.com/tradeyeofficial" },
          publisher: { "@type": "Organization", name: "Tradeye", url: "https://tradeye.in/" }
        },
        { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ],
    });
    document.head.appendChild(ld);
    window.scrollTo(0, 0);
    return () => { document.title = prevTitle; ld.remove(); };
  }, []);
}

/* ---------- building blocks ---------- */

const H2 = ({ children }) => (
  <h2 className="mt-14 mb-3 text-2xl md:text-3xl font-bold tracking-tight text-white">{children}</h2>
);
const P = ({ children }) => <p className="my-4 text-[17px] leading-8 text-slate-300">{children}</p>;
const UL = ({ children }) => (
  <ul className="my-4 list-disc space-y-2 pl-6 text-[17px] leading-8 text-slate-300 marker:text-slate-500">{children}</ul>
);
const OL = ({ children }) => (
  <ol className="my-4 list-decimal space-y-3 pl-6 text-[17px] leading-8 text-slate-300 marker:text-slate-500">{children}</ol>
);
const B = ({ children }) => <strong className="font-semibold text-white">{children}</strong>;
const Code = ({ children }) => (
  <pre className="my-5 overflow-x-auto rounded-xl border border-white/10 bg-[#0B1220] p-4 text-sm leading-6 text-slate-200">{children}</pre>
);
const Key = ({ title, children }) => (
  <div className="my-8 rounded-xl border border-white/10 border-l-4 border-l-[#0052FF] bg-[#0B1220] px-5 py-4">
    <p className="mb-2 text-base font-bold text-white">{title}</p>
    <div className="text-[16px] leading-7 text-slate-300 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">{children}</div>
  </div>
);
const Fig = ({ svg, caption }) => (
  <figure className="my-9">
    <div
      className="rounded-xl border border-white/10 bg-[#0B1220] p-3 md:p-6 [&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
    {caption && <figcaption className="mt-3 text-sm leading-6 text-slate-400">{caption}</figcaption>}
  </figure>
);
const TableWrap = ({ children }) => (
  <div className="my-6 overflow-x-auto rounded-xl border border-white/10">
    <table className="w-full min-w-[560px] text-left text-sm text-slate-300">{children}</table>
  </div>
);
const Th = ({ children }) => <th className="border-b border-white/10 bg-[#0B1220] px-4 py-3 font-semibold text-white">{children}</th>;
const Td = ({ children, strong }) => (
  <td className={`border-b border-white/5 px-4 py-3 ${strong ? "font-semibold text-white" : ""}`}>{children}</td>
);
function CtaButton({ to, placement, children, full }) {
  const track = () => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "blog_cta_click", { placement, post: URL_PATH });
    }
  };
  return (
    <Link to={to} onClick={track}
      className={`inline-flex items-center gap-2 rounded-full bg-[#0052FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 ${full ? "w-full justify-center" : ""}`}>
      {children}<ArrowRight className="h-4 w-4" />
    </Link>
  );
}
const CtaBox = ({ title, children, to = "/signup", label, placement, note }) => (
  <div className="my-12 rounded-2xl border border-white/10 bg-gradient-to-b from-[#0B1220] to-[#020617] p-6 md:p-8">
    <h2 className="mb-3 text-2xl font-bold tracking-tight text-white">{title}</h2>
    <div className="text-[17px] leading-8 text-slate-300 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6">{children}</div>
    <div className="mt-5"><CtaButton to={to} placement={placement}>{label}</CtaButton></div>
    {note}
  </div>
);
const SideCard = () => (
  <div className="rounded-xl border border-white/10 bg-[#0B1220] p-6">
    <p className="text-xl font-bold text-white">Trad<span className="text-[#4C8DFF]">eye</span></p>
    <p className="mt-3 text-[15px] leading-6 text-slate-300">
      The trade journal for Indian swing traders. Upload your tradebook and see every trade on a chart.
    </p>
    <ul className="mt-5 space-y-3">
      {SIDE_FEATURES.map((f) => (
        <li key={f} className="flex gap-3 text-[15px] leading-6 text-slate-300">
          <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />{f}
        </li>
      ))}
    </ul>
    <div className="mt-6"><CtaButton to="/signup" placement="sidebar" full>Analyze my trades free</CtaButton></div>
    <p className="mt-4 text-center text-xs leading-5 text-slate-500">{SIDE_PRICE_LINE}</p>
  </div>
);

/* ---------- page ---------- */
export default function Blog() {
  useSeo();
  return (
    <div className="min-h-screen bg-[#020617] text-slate-300">
      <style>{`
        .fig-fade{opacity:0;animation:figfade .3s ease-out forwards}
        @keyframes figfade{to{opacity:1}}
        @media (prefers-reduced-motion: reduce){.fig-fade{animation:none;opacity:1}}
      `}</style>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pb-20 pt-8">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div className="mx-auto w-full max-w-3xl lg:mx-0">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
              <Link to="/" className="hover:text-slate-300">Home</Link> / Blog / Selling too early
            </nav>
            <article>
              <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">{TITLE}</h1>
              <p className="mt-5 text-xl leading-relaxed text-slate-400">You booked the profit, then watched the stock keep running. Is that bad luck, or a habit? Measure it with numbers.</p>
              <p className="mt-4 text-sm text-slate-500">
                By Prathmesh Nandurkar · <time dateTime={DATE}>15 November 2026</time> · 9 min read
              </p>
              <Fig
                svg={FIG1}
                caption="Illustration, not a real trade. You exit at the amber line. The stock keeps going for 15 more trading days."
              />

              <P>
                Here is a sample trade. Sold at ₹271. The stock later traded above ₹425. The trade booked ₹369 of profit,
                and the stock rose 180% in that window.
              </P>
              <P>
                One trade like that proves nothing. I wanted a single number across all my exits, so I use a small method
                with a spreadsheet. This page shows it step by step.
              </P>

              <Key title="In short">
                <ul>
                  <li>For every exit, record the highest and lowest price in the next 15 trading days.</li>
                  <li>Compare the upside you missed with the dip you avoided.</li>
                  <li>
                    If the missed upside is clearly bigger across 20+ exits, fix it with an exit plan written{" "}
                    <em>before</em> you buy.
                  </li>
                </ul>
              </Key>

              <H2>Why it happens</H2>
              <P>Three things push people to sell early.</P>
              <UL>
                <li>A green number feels fragile, so you lock it in. Researchers call the habit of selling winners too soon the disposition effect.</li>
                <li>There is no exit rule. With no target or stop written before the entry, the exit gets decided by your mood that day.</li>
                <li>Your broker tradebook shows what you bought, sold and made. It never shows what the stock did after you left, so the cost stays hidden.</li>
              </UL>

              <H2>The measurement: three numbers per exit</H2>
              <P>
                Take your last 20 to 30 exits. For each one, you need three numbers. Pull daily price history for the
                stock from NSE, Google Finance or your charting platform into a sheet.
              </P>

              <Fig
                svg={FIG2}
                caption="From your exit day, look 15 trading days ahead. Up to the highest price is what you left on the table. Down to the lowest price is the dip you avoided."
              />

              <TableWrap>
                <thead>
                  <tr><Th>Number</Th><Th>What it is</Th><Th>What it tells you</Th></tr>
                </thead>
                <tbody>
                  <tr><Td strong>Sell price</Td><Td>Your exit price from the tradebook</Td><Td>The starting point</Td></tr>
                  <tr><Td strong>Peak after sell</Td><Td>Highest High in the next 15 trading days</Td><Td>The upside you missed</Td></tr>
                  <tr><Td strong>Dip after sell</Td><Td>Lowest Low in the next 15 trading days</Td><Td>The risk you avoided</Td></tr>
                </tbody>
              </TableWrap>

              <P>Then calculate two percentages:</P>
              <Code>{`Left on table % = (Peak after sell - Sell price) / Sell price
Avoided dip %   = (Sell price - Dip after sell) / Sell price`}</Code>

              <P>
                If your price history sits in columns A (Date), B (High) and C (Low), these formulas work in Excel and
                Google Sheets. Fifteen trading days is about 21 calendar days.
              </P>
              <Code>{`Peak: =MAXIFS(B:B, A:A, ">"&SellDate, A:A, "<="&SellDate+21)
Dip:  =MINIFS(C:C, A:A, ">"&SellDate, A:A, "<="&SellDate+21)`}</Code>

              <H2>A worked example</H2>
              <P>Here are five exits. The stock names and numbers are made up, only to show the method.</P>
              <TableWrap>
                <thead>
                  <tr>
                    <Th>Stock</Th><Th>Sell</Th><Th>Peak (15d)</Th><Th>Dip (15d)</Th>
                    <Th>Left on table</Th><Th>Avoided dip</Th><Th>Verdict</Th>
                  </tr>
                </thead>
                <tbody>
                  <tr><Td strong>A</Td><Td>₹500</Td><Td>₹560</Td><Td>₹478</Td><Td>12.0%</Td><Td>4.4%</Td><Td>Early</Td></tr>
                  <tr><Td strong>B</Td><Td>₹1,200</Td><Td>₹1,230</Td><Td>₹1,130</Td><Td>2.5%</Td><Td>5.8%</Td><Td>Good exit</Td></tr>
                  <tr><Td strong>C</Td><Td>₹320</Td><Td>₹395</Td><Td>₹310</Td><Td>23.4%</Td><Td>3.1%</Td><Td>Early</Td></tr>
                  <tr><Td strong>D</Td><Td>₹880</Td><Td>₹905</Td><Td>₹840</Td><Td>2.8%</Td><Td>4.5%</Td><Td>Good exit</Td></tr>
                  <tr><Td strong>E</Td><Td>₹150</Td><Td>₹188</Td><Td>₹146</Td><Td>25.3%</Td><Td>2.7%</Td><Td>Early</Td></tr>
                </tbody>
                <tfoot>
                  <tr>
                    <Td strong>Average</Td><Td /><Td /><Td />
                    <Td strong>13.2%</Td><Td strong>4.1%</Td><Td />
                  </tr>
                </tfoot>
              </TableWrap>
              <P>
                I call an exit early when the missed upside is clearly bigger than the dip avoided. Here, three of five
                exits were early. The average missed upside is 13.2% against a 4.1% dip avoided. Even the median points
                the same way (12.0% vs 4.4%).
              </P>
              <P>
                Look at B and D too. On those, selling early was the right call, because the stock dipped more than it
                rallied. A good review gives credit where it is due.
              </P>

              <CtaBox
                title="Doing this for 30 trades takes an evening"
                label="See my own trades on a chart"
                placement="mid-article"
              >
                Tradeye does it from your tradebook. Every trade is plotted on the chart, and you see how far the stock
                ran after your exit, and how deep it dipped.
              </CtaBox>

              <H2>How to read your result</H2>
              <Fig
                svg={FIG3}
                caption="Illustrative shapes, not real data. Compare your own averages to these three patterns."
              />
              <UL>
                <li>
                  <B>Left on table is much bigger than the dip avoided.</B> You are probably exiting early. The stock
                  rarely hurt you, yet you left.
                </li>
                <li>
                  <B>Both numbers are close.</B> Your exits are a fair trade of upside for safety. Leave them alone.
                </li>
                <li>
                  <B>The dip avoided is bigger.</B> Your exits are protecting you. Do not change them because of one
                  missed rally.
                </li>
              </UL>

              <H2>Four honest caveats</H2>
              <OL>
                <li>
                  <B>The peak is hindsight.</B> Nobody sells the exact top. Treat the peak as a ceiling, not a target. A
                  fairer comparison is the closing price on day 15 against your sell price.
                </li>
                <li>
                  <B>Sample size matters.</B> Use at least 20 exits. With five, one big rally can swing the average.
                </li>
                <li>
                  <B>Market phase matters.</B> In a strong bull run, almost everything keeps rising after you sell.
                  Compare the result with the Nifty over the same days.
                </li>
                <li>
                  <B>Your style matters.</B> If you plan to hold three days, a 15-day window may not fit. Pick a window
                  that matches your normal holding period.
                </li>
              </OL>

              <H2>How to fix it</H2>
              <P>
                If the numbers say you exit early, the fix is a rule, not willpower. Decide the exit before you buy, when
                you are calm.
              </P>

              <Fig
                svg={FIG4}
                caption="One example plan, not advice: sell half at your first target, then hold the rest until price closes below the 10-day EMA."
              />

              <OL>
                <li>
                  <B>Write the exit plan before the entry.</B> Four lines in your journal is enough:
                  <Code>{`Why I'm buying:
Stop (where I'm wrong):
First target (sell half):
Trail rule for the rest:`}</Code>
                </li>
                <li>
                  <B>Sell in parts.</B> Booking half at the first target secures profit and keeps the rest running. It
                  reduces regret in both directions.
                </li>
                <li>
                  <B>Trail with a rule you can see.</B> For example, exit the rest on a close below the 10-day EMA or the
                  last swing low.
                </li>
                <li>
                  <B>Re-measure every month.</B> Run the same check again. If the gap is shrinking, the rule is working.
                </li>
              </OL>

              <CtaBox
                title="Find your own number in about two minutes"
                label="Analyze my trades free"
                placement="end-of-article"
                note={
                  <p className="mt-4 text-sm text-slate-500">
                    Want to see how it works first? Look at the{" "}
                    <Link to="/">home page</Link>.
                  </p>
                }
              >
                <p>
                  Tradeye shows what happened after each of your exits, scores every entry out of 100, and totals the
                  cost of selling early across all your trades. It works with Zerodha, Groww and Angel One tradebooks.
                </p>
                <ol>
                  <li>Download your tradebook or P&amp;L file from your broker.</li>
                  <li>Upload it to Tradeye and pick the trades to analyze.</li>
                  <li>See each trade on the chart, with what the stock did next.</li>
                </ol>
              </CtaBox>



              <h2 className="mb-3 mt-14 text-2xl font-bold tracking-tight text-white md:text-3xl">Frequently asked questions</h2>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {FAQ.map((f) => (
                  <details key={f.q} className="py-4">
                    <summary className="cursor-pointer text-lg font-semibold text-white">{f.q}</summary>
                    <p className="mt-2 text-[17px] leading-8 text-slate-300">{f.a}</p>
                  </details>
                ))}
              </div>
              <p className="mt-10 text-sm leading-6 text-slate-500">This article is for education only and is not investment advice. Illustrations and the worked example use made-up numbers. Past price moves do not predict future results.</p>
            </article>
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-28"><SideCard /></div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}

const FIG1 = `<svg viewBox="0 0 720 380" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Swing trade: bought on a pullback, sold on the way up, and the stock kept rising for the next 15 trading days. The gap between the sell price and the later peak is marked as left on the table."><line x1="30" y1="90" x2="570" y2="90" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="170" x2="570" y2="170" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="250" x2="570" y2="250" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="330" x2="570" y2="330" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><rect x="268" y="44" width="297" height="320" fill="#F5A524" fill-opacity="0.05"/><text x="276" y="36" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="start" letter-spacing="0.06em">NEXT 15 TRADING DAYS</text><line x1="268" y1="222" x2="572" y2="222" stroke="#F5A524" stroke-width="1" stroke-opacity="0.9" stroke-dasharray="4 4"/><line x1="268" y1="83" x2="572" y2="83" stroke="#26D07C" stroke-width="1" stroke-opacity="0.9" stroke-dasharray="4 4"/><g class="fig-fade" style="animation-delay:0ms"><line x1="40" y1="324" x2="40" y2="345" stroke="#26D07C" stroke-width="1.5"/><rect x="35.5" y="330" width="9" height="5" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:40ms"><line x1="59" y1="320" x2="59" y2="337" stroke="#26D07C" stroke-width="1.5"/><rect x="54.5" y="324" width="9" height="8" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:80ms"><line x1="78" y1="315" x2="78" y2="339" stroke="#F0524F" stroke-width="1.5"/><rect x="73.5" y="327" width="9" height="7" fill="#F0524F"/></g><g class="fig-fade" style="animation-delay:120ms"><line x1="97" y1="316" x2="97" y2="345" stroke="#26D07C" stroke-width="1.5"/><rect x="92.5" y="320" width="9" height="13" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:160ms"><line x1="116" y1="300" x2="116" y2="323" stroke="#26D07C" stroke-width="1.5"/><rect x="111.5" y="304" width="9" height="14" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:200ms"><line x1="135" y1="294" x2="135" y2="315" stroke="#F0524F" stroke-width="1.5"/><rect x="130.5" y="304" width="9" height="6" fill="#F0524F"/></g><g class="fig-fade" style="animation-delay:240ms"><line x1="154" y1="287" x2="154" y2="320" stroke="#26D07C" stroke-width="1.5"/><rect x="149.5" y="292" width="9" height="16" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:280ms"><line x1="173" y1="272" x2="173" y2="297" stroke="#26D07C" stroke-width="1.5"/><rect x="168.5" y="276" width="9" height="16" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:320ms"><line x1="192" y1="270" x2="192" y2="292" stroke="#F0524F" stroke-width="1.5"/><rect x="187.5" y="274" width="9" height="8" fill="#F0524F"/></g><g class="fig-fade" style="animation-delay:360ms"><line x1="211" y1="253" x2="211" y2="283" stroke="#26D07C" stroke-width="1.5"/><rect x="206.5" y="260" width="9" height="19" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:400ms"><line x1="230" y1="238" x2="230" y2="269" stroke="#26D07C" stroke-width="1.5"/><rect x="225.5" y="244" width="9" height="17" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:440ms"><line x1="249" y1="230" x2="249" y2="256" stroke="#26D07C" stroke-width="1.5"/><rect x="244.5" y="236" width="9" height="8" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:480ms"><line x1="268" y1="214" x2="268" y2="245" stroke="#26D07C" stroke-width="1.5"/><rect x="263.5" y="222" width="9" height="11" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:520ms"><line x1="287" y1="202" x2="287" y2="230" stroke="#26D07C" stroke-width="1.5"/><rect x="282.5" y="208" width="9" height="17" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:560ms"><line x1="306" y1="189" x2="306" y2="218" stroke="#26D07C" stroke-width="1.5"/><rect x="301.5" y="196" width="9" height="13" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:600ms"><line x1="325" y1="181" x2="325" y2="207" stroke="#F0524F" stroke-width="1.5"/><rect x="320.5" y="193" width="9" height="9" fill="#F0524F"/></g><g class="fig-fade" style="animation-delay:640ms"><line x1="344" y1="176" x2="344" y2="210" stroke="#26D07C" stroke-width="1.5"/><rect x="339.5" y="180" width="9" height="23" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:680ms"><line x1="363" y1="154" x2="363" y2="190" stroke="#26D07C" stroke-width="1.5"/><rect x="358.5" y="166" width="9" height="14" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:720ms"><line x1="382" y1="141" x2="382" y2="180" stroke="#26D07C" stroke-width="1.5"/><rect x="377.5" y="150" width="9" height="19" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:760ms"><line x1="401" y1="140" x2="401" y2="167" stroke="#F0524F" stroke-width="1.5"/><rect x="396.5" y="151" width="9" height="7" fill="#F0524F"/></g><g class="fig-fade" style="animation-delay:800ms"><line x1="420" y1="127" x2="420" y2="163" stroke="#26D07C" stroke-width="1.5"/><rect x="415.5" y="134" width="9" height="23" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:840ms"><line x1="439" y1="113" x2="439" y2="141" stroke="#26D07C" stroke-width="1.5"/><rect x="434.5" y="120" width="9" height="16" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:880ms"><line x1="458" y1="113" x2="458" y2="138" stroke="#F0524F" stroke-width="1.5"/><rect x="453.5" y="121" width="9" height="5" fill="#F0524F"/></g><g class="fig-fade" style="animation-delay:920ms"><line x1="477" y1="95" x2="477" y2="137" stroke="#26D07C" stroke-width="1.5"/><rect x="472.5" y="104" width="9" height="22" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:960ms"><line x1="496" y1="87" x2="496" y2="108" stroke="#26D07C" stroke-width="1.5"/><rect x="491.5" y="92" width="9" height="11" fill="#26D07C"/></g><g class="fig-fade" style="animation-delay:1000ms"><line x1="515" y1="83" x2="515" y2="104" stroke="#F0524F" stroke-width="1.5"/><rect x="510.5" y="93" width="9" height="5" fill="#F0524F"/></g><g class="fig-fade" style="animation-delay:1040ms"><line x1="534" y1="92" x2="534" y2="116" stroke="#F0524F" stroke-width="1.5"/><rect x="529.5" y="101" width="9" height="9" fill="#F0524F"/></g><g class="fig-fade" style="animation-delay:1080ms"><line x1="553" y1="94" x2="553" y2="114" stroke="#26D07C" stroke-width="1.5"/><rect x="548.5" y="104" width="9" height="6" fill="#26D07C"/></g><path d="M580 83 h8 V222 h-8" stroke="#26D07C" stroke-width="1.5" fill="none"/><text x="598" y="148.5" fill="#26D07C" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">LEFT ON</text><text x="598" y="168.5" fill="#26D07C" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">THE TABLE</text><path d="M116 331 l-7 11 h14 z" fill="#26D07C"/><text x="116" y="361" fill="#26D07C" font-size="15" font-weight="500" text-anchor="middle" letter-spacing="0.06em">BUY</text><line x1="268" y1="214" x2="268" y2="176" stroke="#F5A524" stroke-width="1"/><rect x="263.5" y="217.5" width="9" height="9" fill="#F5A524"/><text x="268" y="168" fill="#F5A524" font-size="15" font-weight="500" text-anchor="middle" letter-spacing="0.06em">SELL</text><rect x="510.5" y="78.5" width="9" height="9" fill="#26D07C"/><text x="515" y="69" fill="#8A94A6" font-size="14" font-weight="400" text-anchor="middle" letter-spacing="0.06em">PEAK</text></svg>`;
const FIG2 = `<svg viewBox="0 0 720 330" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="From your exit day, look 15 trading days ahead. The distance up to the highest price is the upside left on the table. The distance down to the lowest price is the dip you avoided."><line x1="30" y1="70" x2="540" y2="70" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="170" x2="540" y2="170" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="236" x2="540" y2="236" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><rect x="130" y="40" width="410" height="250" fill="#F5A524" fill-opacity="0.05"/><line x1="130" y1="40" x2="130" y2="290" stroke="#F5A524" stroke-width="1" stroke-dasharray="3 4"/><line x1="130" y1="170" x2="540" y2="170" stroke="#F5A524" stroke-width="1" stroke-opacity="1" stroke-dasharray="4 4"/><line x1="130" y1="70" x2="540" y2="70" stroke="#26D07C" stroke-width="1" stroke-opacity="1" stroke-dasharray="4 4"/><line x1="130" y1="236" x2="540" y2="236" stroke="#F0524F" stroke-width="1" stroke-opacity="1" stroke-dasharray="4 4"/><path d="M30 250 L70 226 L100 200 L130 170 L165 140 L205 184 L245 236 L290 200 L335 150 L385 108 L430 70 L475 100 L520 122" stroke="#E9E6DF" stroke-width="2" fill="none" stroke-linejoin="round"/><rect x="125.5" y="165.5" width="9" height="9" fill="#F5A524"/><rect x="425.5" y="65.5" width="9" height="9" fill="#26D07C"/><rect x="240.5" y="231.5" width="9" height="9" fill="#F0524F"/><path d="M556 70 h8 V170 h-8" stroke="#26D07C" stroke-width="1.5" fill="none"/><text x="574" y="116.0" fill="#26D07C" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">LEFT ON</text><text x="574" y="136.0" fill="#26D07C" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">THE TABLE</text><path d="M556 170 h8 V236 h-8" stroke="#F0524F" stroke-width="1.5" fill="none"/><text x="574" y="201.0" fill="#F0524F" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">AVOIDED</text><text x="574" y="219.0" fill="#F0524F" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">DIP</text><text x="430" y="52" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="middle" letter-spacing="0.06em">HIGHEST HIGH</text><text x="245" y="262" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="middle" letter-spacing="0.06em">LOWEST LOW</text><text x="120" y="192" fill="#F5A524" font-size="13" font-weight="400" text-anchor="end" letter-spacing="0.06em">SELL PRICE</text><text x="130" y="316" fill="#F5A524" font-size="13" font-weight="400" text-anchor="middle" letter-spacing="0.06em">EXIT DAY</text><text x="335" y="316" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="middle" letter-spacing="0.06em">NEXT 15 TRADING DAYS</text></svg>`;
const FIG3 = `<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Three example outcomes. Exiting early: large upside missed, small dip avoided. A fair exit: both about equal. Exit protects you: small upside missed, large dip avoided."><text x="120" y="38" fill="#E9E6DF" font-size="14" font-weight="500" text-anchor="middle" letter-spacing="0.06em">EXITING EARLY</text><line x1="34" y1="215" x2="206" y2="215" stroke="#E9E6DF" stroke-width="1" stroke-opacity="0.5"/><rect x="54" y="65" width="46" height="150" fill="#26D07C"/><rect x="140" y="181" width="46" height="34" fill="#F0524F"/><text x="77" y="237" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="middle" letter-spacing="0.06em">LEFT</text><text x="163" y="237" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="middle" letter-spacing="0.06em">DIP</text><text x="120" y="277" fill="#F5A524" font-size="13" font-weight="500" text-anchor="middle" letter-spacing="0.06em">TIGHTEN YOUR EXITS</text><line x1="240" y1="20" x2="240" y2="290" stroke="#1B2536" stroke-width="1"/><text x="360" y="38" fill="#E9E6DF" font-size="14" font-weight="500" text-anchor="middle" letter-spacing="0.06em">A FAIR EXIT</text><line x1="274" y1="215" x2="446" y2="215" stroke="#E9E6DF" stroke-width="1" stroke-opacity="0.5"/><rect x="294" y="145" width="46" height="70" fill="#26D07C"/><rect x="380" y="151" width="46" height="64" fill="#F0524F"/><text x="317" y="237" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="middle" letter-spacing="0.06em">LEFT</text><text x="403" y="237" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="middle" letter-spacing="0.06em">DIP</text><text x="360" y="277" fill="#8A94A6" font-size="13" font-weight="500" text-anchor="middle" letter-spacing="0.06em">LEAVE IT ALONE</text><line x1="480" y1="20" x2="480" y2="290" stroke="#1B2536" stroke-width="1"/><text x="600" y="38" fill="#E9E6DF" font-size="14" font-weight="500" text-anchor="middle" letter-spacing="0.06em">EXIT PROTECTS YOU</text><line x1="514" y1="215" x2="686" y2="215" stroke="#E9E6DF" stroke-width="1" stroke-opacity="0.5"/><rect x="534" y="187" width="46" height="28" fill="#26D07C"/><rect x="620" y="97" width="46" height="118" fill="#F0524F"/><text x="557" y="237" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="middle" letter-spacing="0.06em">LEFT</text><text x="643" y="237" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="middle" letter-spacing="0.06em">DIP</text><text x="600" y="277" fill="#26D07C" font-size="13" font-weight="500" text-anchor="middle" letter-spacing="0.06em">THE RULE IS WORKING</text></svg>`;
const FIG4 = `<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Example exit plan: buy, sell half at the first target, hold the rest until price closes below the 10-day moving average."><line x1="30" y1="90" x2="640" y2="90" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="170" x2="640" y2="170" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="250" x2="640" y2="250" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="330" x2="640" y2="330" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="128" y1="224" x2="386" y2="224" stroke="#F5A524" stroke-width="1" stroke-opacity="0.8" stroke-dasharray="4 4"/><text x="142" y="215" fill="#F5A524" font-size="13" font-weight="400" text-anchor="start" letter-spacing="0.06em">FIRST TARGET</text><g><line x1="40" y1="328" x2="40" y2="357" stroke="#26D07C" stroke-width="1.5"/><rect x="35.5" y="340" width="9" height="6" fill="#26D07C"/></g><g><line x1="62" y1="322" x2="62" y2="347" stroke="#26D07C" stroke-width="1.5"/><rect x="57.5" y="334" width="9" height="6" fill="#26D07C"/></g><g><line x1="84" y1="320" x2="84" y2="355" stroke="#F0524F" stroke-width="1.5"/><rect x="79.5" y="332" width="9" height="12" fill="#F0524F"/></g><g><line x1="106" y1="324" x2="106" y2="351" stroke="#26D07C" stroke-width="1.5"/><rect x="101.5" y="330" width="9" height="16" fill="#26D07C"/></g><g><line x1="128" y1="308" x2="128" y2="336" stroke="#26D07C" stroke-width="1.5"/><rect x="123.5" y="316" width="9" height="14" fill="#26D07C"/></g><g><line x1="150" y1="301" x2="150" y2="326" stroke="#F0524F" stroke-width="1.5"/><rect x="145.5" y="313" width="9" height="9" fill="#F0524F"/></g><g><line x1="172" y1="290" x2="172" y2="334" stroke="#26D07C" stroke-width="1.5"/><rect x="167.5" y="300" width="9" height="23" fill="#26D07C"/></g><g><line x1="194" y1="280" x2="194" y2="306" stroke="#26D07C" stroke-width="1.5"/><rect x="189.5" y="286" width="9" height="16" fill="#26D07C"/></g><g><line x1="216" y1="277" x2="216" y2="297" stroke="#F0524F" stroke-width="1.5"/><rect x="211.5" y="289" width="9" height="3" fill="#F0524F"/></g><g><line x1="238" y1="266" x2="238" y2="296" stroke="#26D07C" stroke-width="1.5"/><rect x="233.5" y="270" width="9" height="19" fill="#26D07C"/></g><g><line x1="260" y1="252" x2="260" y2="279" stroke="#26D07C" stroke-width="1.5"/><rect x="255.5" y="256" width="9" height="12" fill="#26D07C"/></g><g><line x1="282" y1="244" x2="282" y2="269" stroke="#F0524F" stroke-width="1.5"/><rect x="277.5" y="255" width="9" height="7" fill="#F0524F"/></g><g><line x1="304" y1="231" x2="304" y2="271" stroke="#26D07C" stroke-width="1.5"/><rect x="299.5" y="238" width="9" height="25" fill="#26D07C"/></g><g><line x1="326" y1="220" x2="326" y2="243" stroke="#26D07C" stroke-width="1.5"/><rect x="321.5" y="224" width="9" height="14" fill="#26D07C"/></g><g><line x1="348" y1="216" x2="348" y2="240" stroke="#F0524F" stroke-width="1.5"/><rect x="343.5" y="224" width="9" height="6" fill="#F0524F"/></g><g><line x1="370" y1="201" x2="370" y2="239" stroke="#26D07C" stroke-width="1.5"/><rect x="365.5" y="206" width="9" height="25" fill="#26D07C"/></g><g><line x1="392" y1="183" x2="392" y2="217" stroke="#26D07C" stroke-width="1.5"/><rect x="387.5" y="190" width="9" height="15" fill="#26D07C"/></g><g><line x1="414" y1="185" x2="414" y2="201" stroke="#F0524F" stroke-width="1.5"/><rect x="409.5" y="189" width="9" height="7" fill="#F0524F"/></g><g><line x1="436" y1="167" x2="436" y2="207" stroke="#26D07C" stroke-width="1.5"/><rect x="431.5" y="172" width="9" height="25" fill="#26D07C"/></g><g><line x1="458" y1="150" x2="458" y2="179" stroke="#26D07C" stroke-width="1.5"/><rect x="453.5" y="158" width="9" height="11" fill="#26D07C"/></g><g><line x1="480" y1="146" x2="480" y2="159" stroke="#26D07C" stroke-width="1.5"/><rect x="475.5" y="150" width="9" height="5" fill="#26D07C"/></g><g><line x1="502" y1="141" x2="502" y2="166" stroke="#F0524F" stroke-width="1.5"/><rect x="497.5" y="148" width="9" height="14" fill="#F0524F"/></g><g><line x1="524" y1="152" x2="524" y2="188" stroke="#F0524F" stroke-width="1.5"/><rect x="519.5" y="162" width="9" height="16" fill="#F0524F"/></g><g><line x1="546" y1="173" x2="546" y2="203" stroke="#F0524F" stroke-width="1.5"/><rect x="541.5" y="178" width="9" height="18" fill="#F0524F"/></g><g><line x1="568" y1="191" x2="568" y2="223" stroke="#F0524F" stroke-width="1.5"/><rect x="563.5" y="199" width="9" height="15" fill="#F0524F"/></g><g><line x1="590" y1="203" x2="590" y2="239" stroke="#F0524F" stroke-width="1.5"/><rect x="585.5" y="211" width="9" height="19" fill="#F0524F"/></g><path d="M40 340.0 L62 338.9 L84 339.8 L106 338.0 L128 334.0 L150 331.8 L172 326.1 L194 318.8 L216 313.9 L238 305.9 L260 296.8 L282 290.5 L304 281.0 L326 270.6 L348 263.2 L370 252.8 L392 241.4 L414 233.1 L436 222.0 L458 210.4 L480 199.4 L502 192.6 L524 189.9 L546 191.0 L568 195.2 L590 201.5" stroke="#E9E6DF" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M128 344 l-7 11 h14 z" fill="#26D07C"/><text x="128" y="374" fill="#26D07C" font-size="15" font-weight="500" text-anchor="middle" letter-spacing="0.06em">BUY</text><line x1="326" y1="212" x2="326" y2="176" stroke="#F5A524" stroke-width="1"/><rect x="321.5" y="219.5" width="9" height="9" fill="#F5A524"/><text x="326" y="168" fill="#F5A524" font-size="15" font-weight="500" text-anchor="middle" letter-spacing="0.06em">SELL HALF</text><line x1="546" y1="204" x2="546" y2="253" stroke="#F5A524" stroke-width="1"/><rect x="541.5" y="191.5" width="9" height="9" fill="#F5A524"/><text x="546" y="273" fill="#F5A524" font-size="15" font-weight="500" text-anchor="middle" letter-spacing="0.06em">SELL THE REST</text><text x="502" y="129" fill="#8A94A6" font-size="14" font-weight="400" text-anchor="middle" letter-spacing="0.06em">PEAK</text><text x="40" y="28" fill="#8A94A6" font-size="13" font-weight="400" text-anchor="start" letter-spacing="0.06em">WHITE LINE: 10-DAY EMA, THE TRAILING EXIT</text></svg>`;