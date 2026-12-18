import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "../Navbar/Navbar";
import Footer from "../LandingPage/Footer";

/* Trading Journal or Trade Analysis? What Indian Swing Traders Need
   Route: /blogs/trading-journal-vs-trade-analysis   (one file, no other dependencies) */

const URL_PATH = "/blogs/trading-journal-vs-trade-analysis";
const TITLE = "Trading Journal or Trade Analysis? What Indian Swing Traders Need";
const DESCRIPTION = "A trading journal records your trades. Tradeye analyses them: entry scores, what happened after your exit and the patterns in your own trading.";
const DATE = "2026-11-22";

const FAQ = [
    { q: "What is the difference between a trading journal and trade analysis?", a: "A journal records the trades and notes you enter, and usually shows totals. Trade analysis works through each trade for you: it scores the entry, checks what the stock did afterwards and finds the patterns that repeat." },
    { q: "Do I have to write notes on every trade?", a: "No. Tradeye reads your broker file and analyses it automatically. You can add notes on the chart if you want to, but nothing is required." },
    { q: "Which brokers does Tradeye work with?", a: "Zerodha, Groww and Angel One, by file upload. You never enter your broker password." },
    { q: "Does Tradeye support options and F&O?", a: "No. Tradeye covers Indian equity trades only." }
];

const FROM_PRICE = "₹99 a month"; // edit when pricing changes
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
            Automatic trade analysis for Indian swing traders. Upload your tradebook and see your own patterns.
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
export default function Blog3() {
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
                            <Link to="/" className="hover:text-slate-300">Home</Link> / Blog / Journal vs analysis
                        </nav>
                        <article>
                            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">{TITLE}</h1>
                            <p className="mt-5 text-xl leading-relaxed text-slate-400">Logging trades and understanding them are two different jobs.</p>
                            <p className="mt-4 text-sm text-slate-500">
                                By Prathmesh Nandurkar · <time dateTime={DATE}>22 November 2026</time> · 6 min read
                            </p>

                            <Fig svg={FIGV} caption="One swing trade, four kinds of view. Generic sketches, not screenshots of any product." />

                            <P>
                                A trading journal is a record. You enter your trades, add notes, and it shows totals: win rate, P&amp;L, a monthly
                                curve. That is useful, and it is also where most of them stop.
                            </P>
                            <P>
                                Tradeye is built for the next step. It does not wait for you to write anything. You upload your broker file and
                                it analyses every trade for you: where the entry sat on the chart, how good the entry was, what the stock did
                                after you left, and which patterns keep repeating in your own trading.
                            </P>

                            <Key title="The short version">
                                <ul>
                                    <li>A journal records what you tell it.</li>
                                    <li>An analysis engine works out what happened on each trade, from your own data.</li>
                                    <li>Tradeye is the second kind. It finds your patterns automatically, for Indian equity trades.</li>
                                </ul>
                            </Key>

                            <H2>Recording is not the same as analysing</H2>
                            <P>
                                Look at the four sketches above. A spreadsheet row holds the numbers you typed. A stats dashboard turns many
                                rows into averages. A discipline log holds your own account of how the trade went. All three depend on what you
                                put in, and none of them looks at the market around the trade.
                            </P>
                            <P>
                                The fourth view starts from the chart. It shows where you bought, where you sold, and what the stock did next.
                                That is the part a record cannot give you, and it is the part Tradeye automates.
                            </P>

                            <H2>What the analysis does with your file</H2>
                            <OL>
                                <li>Plots every buy and sell on the price chart.</li>
                                <li>Scores each entry out of 100 across trend, momentum, volume, support and resistance, candle pattern and volatility.</li>
                                <li>Adds sector and Nifty context at the moment you entered.</li>
                                <li>Follows the stock for 15 days after you act, so you see the dip you took and the move you missed.</li>
                                <li>Groups the results into patterns from your own history: your strongest setups, your weakest ones, and the habits that repeat.</li>
                            </OL>
                            <P>
                                Every line on the dashboard comes from your own trades. There are no opinions and no market calls in it.
                            </P>

                            <H2>Side by side</H2>
                            <TableWrap wide>
                                <thead>
                                    <tr><Th> </Th><Th>A spreadsheet</Th><Th>A trading journal</Th><Th>Tradeye</Th></tr>
                                </thead>
                                <tbody>
                                    <tr><Td strong>What it does</Td><Td>Stores what you type</Td><Td>Records and totals your trades</Td><Td>Analyses every trade for you</Td></tr>
                                    <tr><Td strong>Where trades come from</Td><Td>You type or paste them</Td><Td>You enter them, or import a file</Td><Td>You upload your broker file</Td></tr>
                                    <tr><Td strong>Chart around each trade</Td><Td>No</Td><Td>Sometimes</Td><Td>Yes, on every trade</Td></tr>
                                    <tr><Td strong>Scores each entry</Td><Td>Only if you build it</Td><Td>Often through tags you add</Td><Td>Automatic, out of 100</Td></tr>
                                    <tr><Td strong>Follows the stock after your exit</Td><Td>By hand</Td><Td>Varies</Td><Td>Yes, for 15 days</Td></tr>
                                    <tr><Td strong>Finds your repeat patterns</Td><Td>If you build the formulas</Td><Td>Through statistics you filter yourself</Td><Td>Automatic pattern and mistake dashboard</Td></tr>
                                    <tr><Td strong>Options and F&amp;O</Td><Td>By hand</Td><Td>Often yes</Td><Td>No, equity only</Td></tr>
                                    <tr><Td strong>Cost</Td><Td>Free</Td><Td>Free to paid, it varies</Td><Td>Free to start, from {FROM_PRICE}</Td></tr>
                                </tbody>
                            </TableWrap>

                            <H2>What the score says, and what it does not</H2>
                            <P>
                                The score rates the quality of the entry and not the outcome. A high score can still lose money, and a low score
                                can still win. What matters is how your scores line up with your results across many trades, and that is what
                                the dashboard shows you.
                            </P>

                            <H2>Where a journal is the better fit</H2>
                            <P>
                                If you trade options or futures, Tradeye is not for you yet. It covers Indian equity trades only. If you want
                                to write down how you felt on every trade, a journal built for that is the better fit. Tradeye also works from
                                a file you upload from Zerodha, Groww or Angel One. It does not sync with your broker.
                            </P>

                            <H2>Which one to start with</H2>
                            <Fig svg={FIGD} caption="Start from how you trade, not from the tool." />
                            <P>
                                You do not have to choose only one. A sheet for your monthly totals and Tradeye for the trade-by-trade analysis
                                sit well side by side.
                            </P>

                            <CtaBox title="See your own patterns" label="Analyze my trades free" placement="analysis-vs-journal">
                                Upload a Zerodha, Groww or Angel One file. Tradeye does the analysis. You never enter your broker password.
                            </CtaBox>

                            <P>
                                Next: <Link to="/blogs/download-groww-angel-one-tradebook" className="font-semibold text-white underline">how to download your Groww and Angel One tradebook</Link>.
                            </P>

                            <h2 className="mb-3 mt-14 text-2xl font-bold tracking-tight text-white md:text-3xl">Frequently asked questions</h2>
                            <div className="divide-y divide-white/10 border-y border-white/10">
                                {FAQ.map((f) => (
                                    <details key={f.q} className="py-4">
                                        <summary className="cursor-pointer text-lg font-semibold text-white">{f.q}</summary>
                                        <p className="mt-2 text-[17px] leading-8 text-slate-300">{f.a}</p>
                                    </details>
                                ))}
                            </div>
                            <p className="mt-10 text-sm leading-6 text-slate-500">Tradeye is built by the author of this article. Illustrations and sample numbers are made up. Not investment advice.</p>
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

const FIGV = `<svg viewBox="0 0 750 240" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Four generic sketches of one trade: a spreadsheet row, a statistics dashboard, a discipline log, and the trade plotted on a price chart with what happened after the exit."><text x="0" y="18" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">A SPREADSHEET ROW</text><rect x="0" y="30" width="165" height="190" rx="6" fill="#0F1829" stroke="#26344F"/><text x="12" y="56" fill="#E9E6DF" font-size="11" font-weight="700" text-anchor="start" letter-spacing="0.06em">ACMEIND</text><rect x="12" y="68" width="45" height="22" fill="none" stroke="#2A3750"/><rect x="12" y="90" width="45" height="26" fill="none" stroke="#2A3750"/><text x="16" y="83" fill="#8A94A6" font-size="9" font-weight="600" text-anchor="start" letter-spacing="0.06em">BUY</text><text x="16" y="107" fill="#E9E6DF" font-size="10" font-weight="600" text-anchor="start" letter-spacing="0.06em">812.40</text><rect x="59" y="68" width="45" height="22" fill="none" stroke="#2A3750"/><rect x="59" y="90" width="45" height="26" fill="none" stroke="#2A3750"/><text x="63" y="83" fill="#8A94A6" font-size="9" font-weight="600" text-anchor="start" letter-spacing="0.06em">SELL</text><text x="63" y="107" fill="#E9E6DF" font-size="10" font-weight="600" text-anchor="start" letter-spacing="0.06em">861.75</text><rect x="106" y="68" width="45" height="22" fill="none" stroke="#2A3750"/><rect x="106" y="90" width="45" height="26" fill="none" stroke="#2A3750"/><text x="110" y="83" fill="#8A94A6" font-size="9" font-weight="600" text-anchor="start" letter-spacing="0.06em">P&amp;L</text><text x="110" y="107" fill="#26D07C" font-size="10" font-weight="600" text-anchor="start" letter-spacing="0.06em">+2,940</text><rect x="12" y="116" width="45" height="26" fill="none" stroke="#1E2A40"/><rect x="59" y="116" width="45" height="26" fill="none" stroke="#1E2A40"/><rect x="106" y="116" width="45" height="26" fill="none" stroke="#1E2A40"/><rect x="12" y="142" width="45" height="26" fill="none" stroke="#1E2A40"/><rect x="59" y="142" width="45" height="26" fill="none" stroke="#1E2A40"/><rect x="106" y="142" width="45" height="26" fill="none" stroke="#1E2A40"/><rect x="12" y="168" width="45" height="26" fill="none" stroke="#1E2A40"/><rect x="59" y="168" width="45" height="26" fill="none" stroke="#1E2A40"/><rect x="106" y="168" width="45" height="26" fill="none" stroke="#1E2A40"/><text x="195" y="18" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">A STATS DASHBOARD</text><rect x="195" y="30" width="165" height="190" rx="6" fill="#0F1829" stroke="#26344F"/><rect x="207" y="44" width="68" height="46" fill="none" stroke="#2A3750"/><text x="213" y="60" fill="#8A94A6" font-size="8" font-weight="600" text-anchor="start" letter-spacing="0.06em">WIN RATE</text><text x="213" y="80" fill="#E9E6DF" font-size="16" font-weight="700" text-anchor="start" letter-spacing="0.06em">58%</text><rect x="283" y="44" width="68" height="46" fill="none" stroke="#2A3750"/><text x="289" y="60" fill="#8A94A6" font-size="8" font-weight="600" text-anchor="start" letter-spacing="0.06em">PAYOFF</text><text x="289" y="80" fill="#E9E6DF" font-size="16" font-weight="700" text-anchor="start" letter-spacing="0.06em">1.6</text><path d="M207 196 L229 186 L251 190 L275 170 L299 176 L323 152 L347 140" stroke="#4C8DFF" stroke-width="2" fill="none" stroke-linejoin="round"/><text x="207" y="112" fill="#8A94A6" font-size="8" font-weight="600" text-anchor="start" letter-spacing="0.06em">EQUITY CURVE</text><line x1="207" y1="130" x2="347" y2="130" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><line x1="207" y1="160" x2="347" y2="160" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><line x1="207" y1="190" x2="347" y2="190" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="390" y="18" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">A DISCIPLINE LOG</text><rect x="390" y="30" width="165" height="190" rx="6" fill="#0F1829" stroke="#26344F"/><rect x="402" y="47" width="11" height="11" fill="#26D07C"/><text x="422" y="56" fill="#E9E6DF" font-size="11" font-weight="500" text-anchor="start" letter-spacing="0.06em">Followed plan</text><line x1="402" y1="65" x2="543" y2="65" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><rect x="402" y="77" width="11" height="11" fill="#F0524F"/><text x="422" y="86" fill="#E9E6DF" font-size="11" font-weight="500" text-anchor="start" letter-spacing="0.06em">Chased entry</text><line x1="402" y1="95" x2="543" y2="95" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><rect x="402" y="107" width="11" height="11" fill="#F5A524"/><text x="422" y="116" fill="#E9E6DF" font-size="11" font-weight="500" text-anchor="start" letter-spacing="0.06em">Moved stop</text><line x1="402" y1="125" x2="543" y2="125" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><rect x="402" y="137" width="11" height="11" fill="#F0524F"/><text x="422" y="146" fill="#E9E6DF" font-size="11" font-weight="500" text-anchor="start" letter-spacing="0.06em">Sized too big</text><line x1="402" y1="155" x2="543" y2="155" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="402" y="196" fill="#8A94A6" font-size="8" font-weight="600" text-anchor="start" letter-spacing="0.06em">TILT</text><rect x="426" y="188" width="116" height="8" fill="#1E2A40"/><rect x="426" y="188" width="44" height="8" fill="#F5A524"/><text x="585" y="18" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">THE TRADE ON A CHART</text><rect x="585" y="30" width="165" height="190" rx="6" fill="#0F1829" stroke="#26344F"/><line x1="599.0" y1="170" x2="599.0" y2="187" stroke="#26D07C" stroke-width="1.2"/><rect x="596.0" y="178" width="6" height="4" fill="#26D07C"/><line x1="609.5" y1="162" x2="609.5" y2="191" stroke="#26D07C" stroke-width="1.2"/><rect x="606.5" y="172" width="6" height="8" fill="#26D07C"/><line x1="620.0" y1="165" x2="620.0" y2="185" stroke="#F0524F" stroke-width="1.2"/><rect x="617.0" y="170" width="6" height="10" fill="#F0524F"/><line x1="630.5" y1="158" x2="630.5" y2="189" stroke="#26D07C" stroke-width="1.2"/><rect x="627.5" y="168" width="6" height="9" fill="#26D07C"/><line x1="641.0" y1="150" x2="641.0" y2="174" stroke="#26D07C" stroke-width="1.2"/><rect x="638.0" y="154" width="6" height="13" fill="#26D07C"/><line x1="651.5" y1="143" x2="651.5" y2="167" stroke="#F0524F" stroke-width="1.2"/><rect x="648.5" y="155" width="6" height="3" fill="#F0524F"/><line x1="662.0" y1="136" x2="662.0" y2="162" stroke="#26D07C" stroke-width="1.2"/><rect x="659.0" y="142" width="6" height="15" fill="#26D07C"/><line x1="672.5" y1="127" x2="672.5" y2="145" stroke="#26D07C" stroke-width="1.2"/><rect x="669.5" y="134" width="6" height="7" fill="#26D07C"/><line x1="683.0" y1="129" x2="683.0" y2="146" stroke="#F0524F" stroke-width="1.2"/><rect x="680.0" y="137" width="6" height="2" fill="#F0524F"/><line x1="693.5" y1="116" x2="693.5" y2="144" stroke="#26D07C" stroke-width="1.2"/><rect x="690.5" y="122" width="6" height="14" fill="#26D07C"/><line x1="704.0" y1="103" x2="704.0" y2="126" stroke="#26D07C" stroke-width="1.2"/><rect x="701.0" y="112" width="6" height="9" fill="#26D07C"/><line x1="714.5" y1="95" x2="714.5" y2="125" stroke="#26D07C" stroke-width="1.2"/><rect x="711.5" y="104" width="6" height="11" fill="#26D07C"/><line x1="725.0" y1="91" x2="725.0" y2="111" stroke="#26D07C" stroke-width="1.2"/><rect x="722.0" y="98" width="6" height="7" fill="#26D07C"/><line x1="735.5" y1="85" x2="735.5" y2="110" stroke="#F0524F" stroke-width="1.2"/><rect x="732.5" y="96" width="6" height="6" fill="#F0524F"/><line x1="693.5" y1="122" x2="740" y2="122" stroke="#F5A524" stroke-width="1" stroke-opacity="1" stroke-dasharray="3 3"/><line x1="693.5" y1="85" x2="740" y2="85" stroke="#26D07C" stroke-width="1" stroke-opacity="1" stroke-dasharray="3 3"/><circle cx="630.5" cy="142" r="7" fill="#4CAF50"/><text x="630.5" y="145" fill="#FFFFFF" font-size="9" font-weight="700" text-anchor="middle" letter-spacing="0.06em">B</text><circle cx="693.5" cy="100" r="7" fill="#F0392B"/><text x="693.5" y="103" fill="#FFFFFF" font-size="9" font-weight="700" text-anchor="middle" letter-spacing="0.06em">S</text><text x="667" y="210" fill="#8A94A6" font-size="8.5" font-weight="600" text-anchor="middle" letter-spacing="0.06em">WHAT HAPPENED NEXT</text></svg>`;
const FIGD = `<svg viewBox="0 0 720 234" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Decision guide. If you only need totals for free, start with a spreadsheet. If you trade options or futures, or want to write down how you felt on each trade, start with a trading journal. If you trade Indian stocks as a swing trader and want your patterns found for you automatically, start with Tradeye."><text x="0" y="16" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">IF YOU...</text><text x="520" y="16" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">START WITH</text><line x1="0" y1="28" x2="720" y2="28" stroke="#E9E6DF" stroke-width="1" stroke-opacity="0.5"/><text x="0" y="58" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">only need totals and a monthly curve,</text><text x="0" y="78" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">and want it free</text><rect x="520" y="51" width="12" height="12" fill="#E9E6DF"/><text x="544" y="62" fill="#E9E6DF" font-size="17" font-weight="700" text-anchor="start" letter-spacing="0.06em">A spreadsheet</text><line x1="0" y1="94" x2="720" y2="94" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><text x="0" y="124" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">trade options or futures, or want to write</text><text x="0" y="144" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">down how you felt on every trade</text><rect x="520" y="117" width="12" height="12" fill="#4C8DFF"/><text x="544" y="128" fill="#E9E6DF" font-size="17" font-weight="700" text-anchor="start" letter-spacing="0.06em">A trading journal</text><line x1="0" y1="160" x2="720" y2="160" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><text x="0" y="190" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">trade Indian stocks as a swing trader and want</text><text x="0" y="210" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">your patterns found for you, automatically</text><rect x="520" y="183" width="12" height="12" fill="#26D07C"/><text x="544" y="194" fill="#E9E6DF" font-size="17" font-weight="700" text-anchor="start" letter-spacing="0.06em">Tradeye</text><line x1="0" y1="226" x2="720" y2="226" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/></svg>`;