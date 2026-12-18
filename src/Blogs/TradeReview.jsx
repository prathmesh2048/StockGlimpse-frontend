import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "../Navbar/Navbar";
import Footer from "../LandingPage/Footer";

/* How to Review Your Trades Every Week (Free Checklist)
   Route: /blogs/weekly-trade-review-checklist   (one file, no other dependencies) */

const URL_PATH = "/blogs/weekly-trade-review-checklist";
const TITLE = "How to Review Your Trades Every Week (Free Checklist)";
const DESCRIPTION = "A weekly trade review for Indian stock traders: a free checklist covering entries, exits, MAE and MFE and repeat patterns, plus how to get it done automatically from your tradebook.";
const DATE = "2026-11-22";

const FAQ = [
    { q: "How often should I review my trades?", a: "A weekly review keeps the trades fresh in your memory. If you place only a few trades a month, a monthly review gives you more trades to look at." },
    { q: "How long should a weekly trade review take?", a: "By hand, about 20 minutes with the checklist above, and longer if you place many trades. With Tradeye the charting, scoring, exit checks and pattern-finding are done when you upload, so your time goes into reading the results." },
    { q: "What should I look at first when reviewing trades?", a: "Start with the entries, then the exits, then how far each trade went against and for you (MAE and MFE). Finish by looking for repeats." },
    { q: "Can Tradeye do the weekly review for me?", a: "It does steps 1 to 5 automatically from your broker file: plotting the trades, scoring each entry, tracking the stock for 15 days, measuring MAE and MFE, and grouping repeat patterns. You open the results and write down your finding." }
];

const SIDE_PRICE_LINE = "Free to start · No broker login needed";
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
const H3 = ({ children }) => (
    <h3 className="mt-10 mb-2 text-xl font-bold tracking-tight text-white">{children}</h3>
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
const TableWrap = ({ children, wide }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-white/10">
        <table className={`w-full ${wide ? "min-w-[860px]" : "min-w-[560px]"} text-left text-sm text-slate-300`}>{children}</table>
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
            Automatic trade analysis for Indian stock traders. Upload your tradebook and see your own patterns.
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
export default function Blog5() {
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
                            <Link to="/" className="hover:text-slate-300">Home</Link> / Blog / Weekly review
                        </nav>
                        <article>
                            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">{TITLE}</h1>
                            <p className="mt-5 text-xl leading-relaxed text-slate-400">The same questions every week, answered from your own trades. Do it by hand in 20 minutes, or upload your file and read the answers.</p>
                            <p className="mt-4 text-sm text-slate-500">
                                By Prathmesh Nandurkar · <time dateTime={DATE}>22 November 2026</time> · 6 min read
                            </p>

                            <Fig svg={FIGC} caption="The whole review on one page. Five of the six steps can run automatically from your broker file. Only the last one is yours." />

                            <P>
                                Checking P&amp;L is easy. Reviewing trades is the step that gets skipped, because it takes work. P&amp;L answers one
                                question: did I make money. A review answers another: what did my trades actually do, and what keeps repeating?
                            </P>

                            <Key title="The short version">
                                <ul>
                                    <li>Review in a fixed slot each week, using the same six steps in the same order.</li>
                                    <li>Look at entries first, then exits, then how far each trade went against and for you.</li>
                                    <li>Finish by writing one finding from your own data. Leave market opinions out of it.</li>
                                    <li>Steps 1 to 5 are data work. Tradeye does them when you upload your tradebook, so only the finding is left for you.</li>
                                </ul>
                            </Key>

                            <H2>The six steps, by hand</H2>
                            <P>
                                Choose a slot you will keep, such as Friday evening or Saturday morning. You need the week&rsquo;s trades from
                                your broker and a price chart for each stock. If you have not downloaded your trade file before, here is{" "}
                                <Link to="/blogs/download-groww-angel-one-tradebook" className="font-semibold text-white underline">how to get it from Groww or Angel One</Link>.
                            </P>
                            <OL>
                                <li><B>List the week&rsquo;s trades (2 minutes).</B> One row per trade: stock, entry date and price, exit date and price, quantity.</li>
                                <li><B>Check each entry on the chart (6 minutes).</B> Where was the stock in its trend? Was volume behind the move? Was price near support or resistance? Was the entry candle decisive or hesitant?</li>
                                <li><B>Compare each exit with what came next (4 minutes).</B> Note the highest and lowest price in the 15 trading days after you sold. My post on{" "}
                                    <Link to="/blogs/why-you-sell-too-early" className="font-semibold text-white underline">selling too early</Link> shows how.</li>
                                <li><B>Note MAE and MFE (3 minutes).</B> How far did each trade go against you, and how far for you? <Link to="/blogs/mae-mfe-explained" className="font-semibold text-white underline">Here is what the two numbers mean</Link>.</li>
                                <li><B>Find what repeats (3 minutes).</B> Which setup showed up most? Which one lost most? Look for the same stock type, the same entry condition or the same time of week.</li>
                                <li><B>Write one finding (2 minutes).</B> One sentence about what the week showed. For example: &ldquo;Three of five entries came on weak volume, and all three dipped more than 3%.&rdquo;</li>
                            </OL>
                            <P>Here is the same checklist as plain text you can paste into a note or a sheet.</P>
                            <Code>{`WEEK OF ______     TRADES: ___

[ ] 1. All trades listed (stock, entry, exit, quantity)
[ ] 2. Each entry checked on the chart (trend, volume, support/resistance, candle)
[ ] 3. Each exit compared with the next 15 trading days
[ ] 4. MAE and MFE noted for each trade
[ ] 5. Repeats found (setup, stock type, entry condition)
[ ] 6. One finding written down

FINDING: ______________________________`}</Code>

                            <H2>The same review, without the work</H2>
                            <P>
                                Done by hand, steps 2 to 5 mean opening a chart for every trade, scrolling forward 15 days, measuring drawdowns
                                and sorting a sheet. It is useful and it is slow, which is why most traders stop after two weeks.
                            </P>
                            <P>
                                In Tradeye you upload your Zerodha, Groww or Angel One file and each trade gets its own review. You never enter a
                                broker password. Here is what one buy looks like, with the three views you get per trade. This is a sample trade
                                from the Tradeye dashboard, redrawn.
                            </P>

                            <H3>1. The entry check (step 2)</H3>
                            <P>
                                Each entry gets a score out of 100 across five factors: trend, momentum, volume, support and resistance, and
                                volatility. A short written read says what held up and what did not, and how far above the nearest support you
                                paid. The score rates how the entry looked at the time. It does not say whether the trade will make money.
                            </P>
                            <Fig svg={FIGS} caption="Sample entry: 73 out of 100. Volume was strong, the entry candle did not confirm cleanly, and the price paid was ₹70.60 above the nearest support." />

                            <H3>2. What the stock did next (steps 3 and 4)</H3>
                            <P>
                                The Runtime view follows the stock for 15 days after your trade, day by day. At the bottom are the two numbers
                                from step 4: MAE, the deepest dip against you, and MFE, the highest point in your favour. This sample is still
                                inside its window, so the numbers can change.
                            </P>
                            <Fig svg={FIGR} caption="Sample trade, day 8 of 15. It never went below the entry price (MAE 0%) and peaked at +4.19% on day 8." />

                            <H3>3. Was it your pick, or the market? (context for step 2)</H3>
                            <P>
                                The Sector view compares the stock with Nifty 50 and its sector, from the same starting point at entry. Here the
                                stock finished 1.2% ahead of Nifty, which means it moved mostly with the market. Tradeye&rsquo;s read on this one:
                                hard to credit stock-picking specifically. That is a useful thing to know before you decide you have an edge.
                            </P>
                            <Fig svg={FIGSEC} caption="Sample trade against Nifty 50. Stock +4.2%, Nifty 50 +3%, so the stock is ahead by 1.2%." />

                            <H2>Which step does what</H2>
                            <TableWrap>
                                <thead>
                                    <tr><Th>Step</Th><Th>By hand</Th><Th>In Tradeye</Th></tr>
                                </thead>
                                <tbody>
                                    <tr><Td strong>1. List trades</Td><Td>Copy rows from the broker file</Td><Td>Upload the file. Every buy and sell is plotted on the chart</Td></tr>
                                    <tr><Td strong>2. Check entries</Td><Td>Open a chart per trade and judge it</Td><Td>Entry score out of 100, factor breakdown, sector and Nifty context</Td></tr>
                                    <tr><Td strong>3. Compare exits</Td><Td>Look up 15 days of prices after each sale</Td><Td>Post-exit tracking over 15 days</Td></tr>
                                    <tr><Td strong>4. MAE and MFE</Td><Td>Measure from the price data</Td><Td>Shown on every trade, day by day</Td></tr>
                                    <tr><Td strong>5. Find repeats</Td><Td>Sort the sheet and look for patterns</Td><Td>Dashboard groups repeat patterns from your history</Td></tr>
                                    <tr><Td strong>6. Write a finding</Td><Td>You</Td><Td>You</Td></tr>
                                </tbody>
                            </TableWrap>

                            <H2>What to track week over week</H2>
                            <P>
                                One week can be unusual. Eight weeks show what is normal for you. Keep the same few numbers every week, such as
                                your average MAE, the upside left after exits, and how many entries came with weak volume. In Tradeye the Score
                                Trend draws this for you, so there is no sheet to maintain.
                            </P>
                            <Fig svg={FIGW} caption="Made-up numbers for eight weeks. The shape matters more than any single week." />

                            <H2>Your weekly routine with Tradeye</H2>
                            <OL>
                                <li><B>Upload this week&rsquo;s file.</B> Download it from your broker on Friday evening and drop it in.</li>
                                <li><B>Open each trade.</B> Read the score read, the runtime and the sector view. The one-line reads tell you where to look.</li>
                                <li><B>Check the dashboard.</B> See which patterns repeat across your trades, not just this week&rsquo;s.</li>
                                <li><B>Write one finding.</B> One sentence from your own data. This is the only part that needs you.</li>
                            </OL>

                            <H2>Where a weekly review goes wrong</H2>
                            <UL>
                                <li>A week with two trades says little. A four-week view gives you more to look at.</li>
                                <li>The peak after an exit is hindsight. Nobody sells the exact top, so read it as a ceiling.</li>
                                <li>A good entry score does not guarantee a profit, and a low one does not guarantee a loss. Use it to spot habits, not to predict one trade.</li>
                                <li>Skipping a week breaks the comparison. The value comes from the same questions asked in the same way.</li>
                            </UL>

                            <CtaBox title="Run this week&rsquo;s review in minutes" label="Analyze my trades free" placement="weekly-review">
                                Upload a Zerodha, Groww or Angel One file. Every trade is charted, scored and followed for 15 days. You never enter your broker password.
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
                            <p className="mt-10 text-sm leading-6 text-slate-500">The trade screens are a redrawn sample and the weekly chart uses made-up numbers. Tradeye is built by the author of this article. Not investment advice.</p>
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

const FIGC = `<svg viewBox="0 0 720 456 " xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="A weekly trade review sheet with six steps and a time budget each. Steps one to five are tagged automatic in Tradeye. Step six, write one finding, is yours. Twenty minutes by hand."><rect x="60" y="10" width="600" height="436" fill="#0F1829" stroke="#2A3750"/><text x="84" y="46" fill="#E9E6DF" font-size="16" font-weight="700" text-anchor="start" letter-spacing="0.06em">WEEKLY TRADE REVIEW</text><text x="636" y="46" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="end" letter-spacing="0.06em">WEEK OF ________</text><line x1="84" y1="62" x2="636" y2="62" stroke="#E9E6DF" stroke-opacity="0.6"/><text x="84" y="108" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">01</text><rect x="120" y="94" width="16" height="16" fill="none" stroke="#E9E6DF" stroke-opacity="0.8" stroke-width="1.5"/><text x="152" y="102" fill="#E9E6DF" font-size="16" font-weight="600" text-anchor="start">List the week’s trades</text><text x="152" y="121" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start">stock, entry, exit, quantity</text><rect x="524" y="90" width="64" height="20" rx="10" fill="#12301F"/><text x="556" y="104" fill="#26D07C" font-size="10.5" font-weight="700" text-anchor="middle" letter-spacing="0.08em">AUTO</text><text x="636" y="108" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="end" letter-spacing="0.06em">2 MIN</text><line x1="84" y1="132" x2="636" y2="132" stroke="#1E2A40"/><text x="84" y="162" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">02</text><rect x="120" y="148" width="16" height="16" fill="none" stroke="#E9E6DF" stroke-opacity="0.8" stroke-width="1.5"/><text x="152" y="156" fill="#E9E6DF" font-size="16" font-weight="600" text-anchor="start">Check each entry on the chart</text><text x="152" y="175" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start">trend, volume, support and resistance, candle</text><rect x="524" y="144" width="64" height="20" rx="10" fill="#12301F"/><text x="556" y="158" fill="#26D07C" font-size="10.5" font-weight="700" text-anchor="middle" letter-spacing="0.08em">AUTO</text><text x="636" y="162" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="end" letter-spacing="0.06em">6 MIN</text><line x1="84" y1="186" x2="636" y2="186" stroke="#1E2A40"/><text x="84" y="216" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">03</text><rect x="120" y="202" width="16" height="16" fill="none" stroke="#E9E6DF" stroke-opacity="0.8" stroke-width="1.5"/><text x="152" y="210" fill="#E9E6DF" font-size="16" font-weight="600" text-anchor="start">Compare each exit with the next 15 days</text><text x="152" y="229" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start">highest and lowest price after you sold</text><rect x="524" y="198" width="64" height="20" rx="10" fill="#12301F"/><text x="556" y="212" fill="#26D07C" font-size="10.5" font-weight="700" text-anchor="middle" letter-spacing="0.08em">AUTO</text><text x="636" y="216" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="end" letter-spacing="0.06em">4 MIN</text><line x1="84" y1="240" x2="636" y2="240" stroke="#1E2A40"/><text x="84" y="270" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">04</text><rect x="120" y="256" width="16" height="16" fill="none" stroke="#E9E6DF" stroke-opacity="0.8" stroke-width="1.5"/><text x="152" y="264" fill="#E9E6DF" font-size="16" font-weight="600" text-anchor="start">Note MAE and MFE</text><text x="152" y="283" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start">how far against you, how far for you</text><rect x="524" y="252" width="64" height="20" rx="10" fill="#12301F"/><text x="556" y="266" fill="#26D07C" font-size="10.5" font-weight="700" text-anchor="middle" letter-spacing="0.08em">AUTO</text><text x="636" y="270" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="end" letter-spacing="0.06em">3 MIN</text><line x1="84" y1="294" x2="636" y2="294" stroke="#1E2A40"/><text x="84" y="324" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">05</text><rect x="120" y="310" width="16" height="16" fill="none" stroke="#E9E6DF" stroke-opacity="0.8" stroke-width="1.5"/><text x="152" y="318" fill="#E9E6DF" font-size="16" font-weight="600" text-anchor="start">Find what repeats</text><text x="152" y="337" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start">setup, stock type, entry condition</text><rect x="524" y="306" width="64" height="20" rx="10" fill="#12301F"/><text x="556" y="320" fill="#26D07C" font-size="10.5" font-weight="700" text-anchor="middle" letter-spacing="0.08em">AUTO</text><text x="636" y="324" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="end" letter-spacing="0.06em">3 MIN</text><line x1="84" y1="348" x2="636" y2="348" stroke="#1E2A40"/><text x="84" y="378" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">06</text><rect x="120" y="364" width="16" height="16" fill="none" stroke="#E9E6DF" stroke-opacity="0.8" stroke-width="1.5"/><text x="152" y="372" fill="#E9E6DF" font-size="16" font-weight="600" text-anchor="start">Write one finding</text><text x="152" y="391" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start">one sentence, from your own data</text><rect x="524" y="360" width="64" height="20" rx="10" fill="#2A2210"/><text x="556" y="374" fill="#F5A524" font-size="10.5" font-weight="700" text-anchor="middle" letter-spacing="0.08em">YOU</text><text x="636" y="378" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="end" letter-spacing="0.06em">2 MIN</text><line x1="84" y1="402" x2="636" y2="402" stroke="#1E2A40"/><text x="84" y="428" fill="#E9E6DF" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">TOTAL BY HAND</text><text x="636" y="428" fill="#F5A524" font-size="14" font-weight="700" text-anchor="end" letter-spacing="0.06em">20 MIN</text></svg>`;
const FIGS = `<svg viewBox="0 0 720 356 " xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Tradeye score card for a sample buy at 1322.1 rupees: entry score 73 out of 100, Sound Entry. Trend 23.4 of 30, momentum 12 of 20, volume 14.7 of 15, support and resistance 16.6 of 25, volatility 5.9 of 10. The score read says volume held up best and the entry candle did not confirm cleanly."><rect x="0.5" y="0.5" width="719" height="355" rx="12" fill="#0F1829" stroke="#26344F"/><rect x="24" y="22" width="46" height="26" rx="6" fill="#12301F"/><text x="47" y="40" fill="#26D07C" font-size="12" font-weight="700" text-anchor="middle" letter-spacing="0.06em">BUY</text><text x="82" y="42" fill="#FFFFFF" font-size="22" font-weight="700" text-anchor="start">₹1322.1</text><text x="696" y="40" fill="#8294B0" font-size="13" font-weight="400" text-anchor="end">5 qty · 09 Nov 2026</text><text x="24" y="108" fill="#5FD38D" font-size="56" font-weight="700" text-anchor="start">73</text><text x="98" y="108" fill="#8294B0" font-size="18" font-weight="400" text-anchor="start">/ 100</text><rect x="560" y="70" width="136" height="36" rx="18" fill="#6EA0FF"/><text x="628" y="93" fill="#0B1220" font-size="14" font-weight="700" text-anchor="middle">Sound Entry</text><line x1="0" y1="128" x2="720" y2="128" stroke="#26344F"/><line x1="440" y1="128" x2="440" y2="356" stroke="#26344F"/><text x="24" y="158" fill="#8294B0" font-size="11" font-weight="700" text-anchor="start" letter-spacing="0.12em">SCORE BREAKDOWN</text><text x="24" y="195" fill="#E9E6DF" font-size="14" font-weight="500" text-anchor="start">Trend</text><rect x="170" y="186" width="150" height="8" rx="4" fill="#1E2A40"/><rect x="170" y="186" width="117.0" height="8" rx="4" fill="#5FD38D"/><text x="396" y="195" fill="#FFFFFF" font-size="14" font-weight="700" text-anchor="end">23.4</text><text x="398" y="195" fill="#8294B0" font-size="14" font-weight="400" text-anchor="start">/30</text><text x="24" y="229" fill="#E9E6DF" font-size="14" font-weight="500" text-anchor="start">Momentum</text><rect x="170" y="220" width="150" height="8" rx="4" fill="#1E2A40"/><rect x="170" y="220" width="90.0" height="8" rx="4" fill="#E0B04C"/><text x="396" y="229" fill="#FFFFFF" font-size="14" font-weight="700" text-anchor="end">12</text><text x="398" y="229" fill="#8294B0" font-size="14" font-weight="400" text-anchor="start">/20</text><text x="24" y="263" fill="#E9E6DF" font-size="14" font-weight="500" text-anchor="start">Volume</text><rect x="170" y="254" width="150" height="8" rx="4" fill="#1E2A40"/><rect x="170" y="254" width="147.0" height="8" rx="4" fill="#5FD38D"/><text x="396" y="263" fill="#FFFFFF" font-size="14" font-weight="700" text-anchor="end">14.7</text><text x="398" y="263" fill="#8294B0" font-size="14" font-weight="400" text-anchor="start">/15</text><text x="24" y="297" fill="#E9E6DF" font-size="14" font-weight="500" text-anchor="start">Support / resistance</text><rect x="170" y="288" width="150" height="8" rx="4" fill="#1E2A40"/><rect x="170" y="288" width="99.6" height="8" rx="4" fill="#E0B04C"/><text x="396" y="297" fill="#FFFFFF" font-size="14" font-weight="700" text-anchor="end">16.6</text><text x="398" y="297" fill="#8294B0" font-size="14" font-weight="400" text-anchor="start">/25</text><text x="24" y="331" fill="#E9E6DF" font-size="14" font-weight="500" text-anchor="start">Volatility</text><rect x="170" y="322" width="150" height="8" rx="4" fill="#1E2A40"/><rect x="170" y="322" width="88.5" height="8" rx="4" fill="#E0B04C"/><text x="396" y="331" fill="#FFFFFF" font-size="14" font-weight="700" text-anchor="end">5.9</text><text x="398" y="331" fill="#8294B0" font-size="14" font-weight="400" text-anchor="start">/10</text><text x="464" y="158" fill="#8294B0" font-size="11" font-weight="700" text-anchor="start" letter-spacing="0.12em">SCORE READ</text><text x="464" y="186" fill="#E9E6DF" font-size="14.5" font-weight="500" text-anchor="start">Volume held up best. The entry</text><text x="464" y="208" fill="#E9E6DF" font-size="14.5" font-weight="500" text-anchor="start">candle didn’t confirm cleanly.</text><text x="464" y="252" fill="#8294B0" font-size="14" font-weight="400" text-anchor="start">You paid ₹70.60/share (5.3%)</text><text x="464" y="274" fill="#8294B0" font-size="14" font-weight="400" text-anchor="start">above the nearest support at</text><text x="464" y="296" fill="#8294B0" font-size="14" font-weight="400" text-anchor="start">₹1251.50.</text></svg>`;
const FIGR = `<svg viewBox="0 0 720 372 " xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Post-entry runtime for the sample trade. Price rose every day for eight days, from plus 1.01 percent on day 1 to a peak of plus 4.19 percent on day 8 at 1377.5 rupees. Maximum drawdown MAE is 0 percent. Peak potential MFE is plus 4.19 percent on day 8."><rect x="0.5" y="0.5" width="719" height="371" rx="12" fill="#0F1829" stroke="#26344F"/><text x="24" y="34" fill="#8294B0" font-size="11" font-weight="700" text-anchor="start" letter-spacing="0.12em">POST-ENTRY RUNTIME</text><text x="696" y="34" fill="#8294B0" font-size="12" font-weight="400" text-anchor="end">15-day window · day 8 shown</text><line x1="200" y1="50" x2="200" y2="276" stroke="#3A4862"/><text x="24" y="81" fill="#C9D2E3" font-size="14" font-weight="400" text-anchor="start">Day 1</text><rect x="200" y="70" width="69.9" height="12" rx="6" fill="#3FBF87"/><text x="580" y="81" fill="#5FD38D" font-size="14" font-weight="700" text-anchor="end">+1.01%</text><text x="596" y="81" fill="#8294B0" font-size="13" font-weight="400" text-anchor="start">Building</text><text x="24" y="109" fill="#C9D2E3" font-size="14" font-weight="400" text-anchor="start">Day 2</text><rect x="200" y="98" width="92.1" height="12" rx="6" fill="#3FBF87"/><text x="580" y="109" fill="#5FD38D" font-size="14" font-weight="700" text-anchor="end">+1.33%</text><text x="596" y="109" fill="#8294B0" font-size="13" font-weight="400" text-anchor="start">Building</text><text x="24" y="137" fill="#C9D2E3" font-size="14" font-weight="400" text-anchor="start">Day 3</text><rect x="200" y="126" width="92.1" height="12" rx="6" fill="#3FBF87"/><text x="580" y="137" fill="#5FD38D" font-size="14" font-weight="700" text-anchor="end">+1.33%</text><text x="596" y="137" fill="#8294B0" font-size="13" font-weight="400" text-anchor="start">Building</text><text x="24" y="165" fill="#C9D2E3" font-size="14" font-weight="400" text-anchor="start">Day 4</text><rect x="200" y="154" width="119.0" height="12" rx="6" fill="#3FBF87"/><text x="580" y="165" fill="#5FD38D" font-size="14" font-weight="700" text-anchor="end">+1.72%</text><text x="596" y="165" fill="#8294B0" font-size="13" font-weight="400" text-anchor="start">Building</text><text x="24" y="193" fill="#C9D2E3" font-size="14" font-weight="400" text-anchor="start">Day 5</text><rect x="200" y="182" width="235.3" height="12" rx="6" fill="#3FBF87"/><text x="580" y="193" fill="#5FD38D" font-size="14" font-weight="700" text-anchor="end">+3.4%</text><text x="596" y="193" fill="#8294B0" font-size="13" font-weight="400" text-anchor="start">Building</text><text x="24" y="221" fill="#C9D2E3" font-size="14" font-weight="400" text-anchor="start">Day 6</text><rect x="200" y="210" width="213.9" height="12" rx="6" fill="#3FBF87"/><text x="580" y="221" fill="#5FD38D" font-size="14" font-weight="700" text-anchor="end">+3.09%</text><text x="596" y="221" fill="#8294B0" font-size="13" font-weight="400" text-anchor="start">Building</text><text x="24" y="249" fill="#C9D2E3" font-size="14" font-weight="400" text-anchor="start">Day 7</text><rect x="200" y="238" width="280.3" height="12" rx="6" fill="#3FBF87"/><text x="580" y="249" fill="#5FD38D" font-size="14" font-weight="700" text-anchor="end">+4.05%</text><text x="596" y="249" fill="#8294B0" font-size="13" font-weight="400" text-anchor="start">Building</text><text x="24" y="277" fill="#C9D2E3" font-size="14" font-weight="400" text-anchor="start">Day 8</text><rect x="200" y="266" width="290.0" height="12" rx="6" fill="#3FBF87"/><text x="580" y="277" fill="#5FD38D" font-size="14" font-weight="700" text-anchor="end">+4.19%</text><text x="596" y="277" fill="#F5A524" font-size="13" font-weight="400" text-anchor="start">Peak · ₹1,377.5</text><line x1="24" y1="292" x2="696" y2="292" stroke="#26344F"/><line x1="360" y1="292" x2="360" y2="360" stroke="#26344F"/><text x="24" y="316" fill="#8294B0" font-size="11" font-weight="700" text-anchor="start" letter-spacing="0.12em">MAX DRAWDOWN (MAE)</text><text x="24" y="350" fill="#F0524F" font-size="26" font-weight="700" text-anchor="start">0%</text><text x="384" y="316" fill="#8294B0" font-size="11" font-weight="700" text-anchor="start" letter-spacing="0.12em">PEAK POTENTIAL (MFE)</text><text x="384" y="350" font-size="26" font-weight="700" fill="#5FD38D">+4.19%<tspan font-size="14" font-weight="400" fill="#8294B0" dx="8">on day 8</tspan></text></svg>`;
const FIGSEC = `<svg viewBox="0 0 720 342 " xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Line chart for the sample trade. The stock line and the Nifty 50 line meet at the entry point. After entry the stock rises 4.2 percent and Nifty 50 rises 3 percent, so the stock is ahead by 1.2 percent."><rect x="0.5" y="0.5" width="719" height="341" rx="12" fill="#0F1829" stroke="#26344F"/><text x="24" y="34" fill="#8294B0" font-size="11" font-weight="700" text-anchor="start" letter-spacing="0.12em">SECTOR ALIGNMENT</text><text x="24" y="66" font-size="19" font-weight="700" fill="#FFFFFF">Stock ahead of Nifty 50 by <tspan fill="#6EA0FF">1.2%</tspan></text><g transform="translate(0,34)"><line x1="360" y1="84" x2="360" y2="270" stroke="#5B6A86" stroke-dasharray="3 5"/><text x="360" y="76" fill="#8294B0" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="0.12em">ENTRY</text><polyline points="30,246 80,254 140,254 200,252 250,250 280,242 300,226 330,208 348,184 360,160 390,157 430,152 470,152 500,146 540,144 570,148 600,140 690,136" fill="none" stroke="#8294B0" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round"/><polyline points="30,250 60,256 85,248 105,264 130,258 160,246 190,250 215,278 240,272 262,274 272,180 290,172 330,166 360,160 390,152 430,150 470,148 490,138 510,132 540,138 570,130 600,126 630,122 690,120" fill="none" stroke="#6EA0FF" stroke-width="2.5" stroke-linejoin="round"/><circle cx="360" cy="160" r="5" fill="#FFFFFF"/></g><text x="696" y="104" fill="#6EA0FF" font-size="14" font-weight="600" text-anchor="end">Stock +4.2%</text><text x="696" y="200" fill="#A8B4CC" font-size="14" font-weight="500" text-anchor="end">Nifty 50 +3%</text><text x="24" y="330" fill="#8294B0" font-size="12" font-weight="400" text-anchor="start">Both lines are lined up at the entry point.</text></svg>`;
const FIGW = `<svg viewBox="0 0 720 244 " xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Three small line charts of made-up weekly numbers over eight weeks. Average MAE improves from minus 4.8 to minus 3.2 percent. Upside left after exit falls from 9.5 to 6.1 percent. Entries with weak volume fall from 40 to 20 percent."><rect x="0" y="30" width="224" height="200" rx="6" fill="#0F1829" stroke="#26344F"/><text x="12" y="52" fill="#E9E6DF" font-size="11.5" font-weight="700" text-anchor="start" letter-spacing="0.06em">AVERAGE MAE</text><line x1="14" y1="168" x2="210" y2="168" stroke="#1E2A40"/><g transform="translate(0,0)"><path d="M14.0 84.7 L42.0 94.1 L70.0 80.0 L98.0 117.6 L126.0 127.1 L154.0 141.2 L182.0 136.5 L210.0 160.0" stroke="#E9E6DF" stroke-width="2" fill="none" stroke-linejoin="round"/><rect x="10.5" y="81.2" width="7" height="7" fill="#8A94A6"/><rect x="205.5" y="155.5" width="9" height="9" fill="#F5A524"/></g><text x="14" y="190" fill="#8A94A6" font-size="10" font-weight="600" text-anchor="start" letter-spacing="0.06em">WEEK 1</text><text x="210" y="190" fill="#8A94A6" font-size="10" font-weight="600" text-anchor="end" letter-spacing="0.06em">WEEK 8</text><text x="14" y="216" fill="#8A94A6" font-size="14" font-weight="700" text-anchor="start">-4.8%</text><text x="210" y="216" fill="#26D07C" font-size="14" font-weight="700" text-anchor="end">-3.2%</text><rect x="248" y="30" width="224" height="200" rx="6" fill="#0F1829" stroke="#26344F"/><text x="260" y="52" fill="#E9E6DF" font-size="11.5" font-weight="700" text-anchor="start" letter-spacing="0.06em">UPSIDE LEFT AFTER EXIT</text><line x1="262" y1="168" x2="458" y2="168" stroke="#1E2A40"/><g transform="translate(248,0)"><path d="M14.0 93.7 L42.0 80.0 L70.0 107.3 L98.0 121.0 L126.0 115.1 L154.0 142.4 L182.0 150.2 L210.0 160.0" stroke="#E9E6DF" stroke-width="2" fill="none" stroke-linejoin="round"/><rect x="10.5" y="90.2" width="7" height="7" fill="#8A94A6"/><rect x="205.5" y="155.5" width="9" height="9" fill="#F5A524"/></g><text x="262" y="190" fill="#8A94A6" font-size="10" font-weight="600" text-anchor="start" letter-spacing="0.06em">WEEK 1</text><text x="458" y="190" fill="#8A94A6" font-size="10" font-weight="600" text-anchor="end" letter-spacing="0.06em">WEEK 8</text><text x="262" y="216" fill="#8A94A6" font-size="14" font-weight="700" text-anchor="start">9.5%</text><text x="458" y="216" fill="#26D07C" font-size="14" font-weight="700" text-anchor="end">6.1%</text><rect x="496" y="30" width="224" height="200" rx="6" fill="#0F1829" stroke="#26344F"/><text x="508" y="52" fill="#E9E6DF" font-size="11.5" font-weight="700" text-anchor="start" letter-spacing="0.06em">ENTRIES WITH WEAK VOLUME</text><line x1="510" y1="168" x2="706" y2="168" stroke="#1E2A40"/><g transform="translate(496,0)"><path d="M14.0 80.0 L42.0 88.0 L70.0 100.0 L98.0 120.0 L126.0 112.0 L154.0 136.0 L182.0 152.0 L210.0 160.0" stroke="#E9E6DF" stroke-width="2" fill="none" stroke-linejoin="round"/><rect x="10.5" y="76.5" width="7" height="7" fill="#8A94A6"/><rect x="205.5" y="155.5" width="9" height="9" fill="#F5A524"/></g><text x="510" y="190" fill="#8A94A6" font-size="10" font-weight="600" text-anchor="start" letter-spacing="0.06em">WEEK 1</text><text x="706" y="190" fill="#8A94A6" font-size="10" font-weight="600" text-anchor="end" letter-spacing="0.06em">WEEK 8</text><text x="510" y="216" fill="#8A94A6" font-size="14" font-weight="700" text-anchor="start">40%</text><text x="706" y="216" fill="#26D07C" font-size="14" font-weight="700" text-anchor="end">20%</text></svg>`;