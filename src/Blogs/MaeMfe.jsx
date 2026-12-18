import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "../Navbar/Navbar";
import Footer from "../LandingPage/Footer";

/* MAE and MFE Explained: What Your Trades Went Through
   Route: /blogs/mae-mfe-explained   (one file, no other dependencies) */

const URL_PATH = "/blogs/mae-mfe-explained";
const TITLE = "MAE and MFE Explained: What Your Trades Went Through";
const DESCRIPTION = "MAE and MFE explained with a worked example, Excel formulas and charts: how far a trade went against you, how far it went for you, and what the numbers show.";
const DATE = "2026-11-22";

const FAQ = [
    { q: "What does MAE stand for?", a: "Maximum adverse excursion: the largest move against your position while the trade was open, from your entry price to the worst price reached." },
    { q: "What does MFE stand for?", a: "Maximum favourable excursion: the largest move in your favour while the trade was open, from your entry price to the best price reached." },
    { q: "Is MAE the same as drawdown?", a: "Close, but not the same. MAE is the drawdown of a single trade measured from its entry price. Portfolio drawdown measures the fall in your whole account from a peak." },
    { q: "Do MAE and MFE work for short trades?", a: "Yes, with the direction flipped. For a short trade, a rise in price is adverse and a fall is favourable." },
    { q: "Does Tradeye calculate MAE and MFE for me?", a: "Yes. Tradeye measures both for every trade in your file, over the 15 days after entry, and summarises them in the dashboard." }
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
export default function Blog4() {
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
                            <Link to="/" className="hover:text-slate-300">Home</Link> / Blog / MAE and MFE
                        </nav>
                        <article>
                            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">{TITLE}</h1>
                            <p className="mt-5 text-xl leading-relaxed text-slate-400">Two numbers that describe what a trade went through, not just how it ended.</p>
                            <p className="mt-4 text-sm text-slate-500">
                                By Prathmesh Nandurkar · <time dateTime={DATE}>22 November 2026</time> · 7 min read
                            </p>

                            <Fig svg={FIGM} caption="One trade, made-up numbers. MFE is the best point it reached and MAE is the worst, both measured from your entry price." />

                            <P>
                                Your P&amp;L tells you where a trade ended. It says nothing about the ride. Two trades can both book +5%: one
                                never traded below your entry, the other fell 8% first and then recovered. MAE and MFE put numbers on that ride.
                            </P>

                            <Key title="The short version">
                                <ul>
                                    <li><B>MAE</B> (maximum adverse excursion) is the worst a trade got while it was open: the largest move against you.</li>
                                    <li><B>MFE</B> (maximum favourable excursion) is the best it got: the largest move in your favour.</li>
                                    <li>Together they show what a trade went through, not only how it ended.</li>
                                </ul>
                            </Key>

                            <H2>What MAE and MFE mean</H2>
                            <P>Take a trade bought at ₹500. While you held it, the stock traded as low as ₹480 and as high as ₹545. You sold at ₹520.</P>
                            <UL>
                                <li><B>MFE:</B> (545 − 500) ÷ 500 = +9.0%. At its best, the trade was up 9%.</li>
                                <li><B>MAE:</B> (480 − 500) ÷ 500 = −4.0%. At its worst, the trade was down 4%.</li>
                                <li><B>Result:</B> (520 − 500) ÷ 500 = +4.0%. This is what you booked.</li>
                            </UL>
                            <P>
                                The result shows +4.0%. The pair of numbers adds that the trade had been up 9% and down 4% on the way there. Some
                                tools show MAE as a positive number and some as a negative one. Here it is negative, so it reads as a loss.
                            </P>

                            <H2>Three trades, one entry price</H2>
                            <P>The same entry can lead to very different rides. Below, three made-up trades start at the same price.</P>
                            <Fig svg={FIGP} caption="Same entry, three paths. Red square is the worst point, green square the best, amber square the exit." />
                            <UL>
                                <li><B>Straight up:</B> it barely dipped (MAE −0.8%) and reached +11.0%. It ended at +8.0%, so about three points of the peak were not kept.</li>
                                <li><B>Dip, then recovery:</B> it fell 6.0% before climbing to +9.0%, and ended at +4.0%. It was a winner, but it went through a lot.</li>
                                <li><B>Never worked:</B> it touched +1.5% once, then fell as far as −9.0% and ended at −7.0%.</li>
                            </UL>
                            <P>
                                In a list of results these are just +8%, +4% and −7%. MAE and MFE show how different the rides were.
                            </P>

                            <H2>How to measure it in a spreadsheet</H2>
                            <P>
                                Pull daily prices for the stock, with Date in column A, High in column B and Low in column C. For each trade you
                                need the entry price and the dates to measure between: entry to exit for what happened while you held, or entry
                                plus 21 calendar days (about 15 trading days) for a fixed window.
                            </P>
                            <Code>{`MFE % = (MAXIFS(B:B, A:A, ">="&EntryDate, A:A, "<="&EndDate) - Entry) / Entry
MAE % = (MINIFS(C:C, A:A, ">="&EntryDate, A:A, "<="&EndDate) - Entry) / Entry`}</Code>
                            <P>
                                For a long trade, MAE comes out negative because the lowest price sits below your entry. For a short trade the
                                direction flips: a rise is adverse and a fall is favourable.
                            </P>
                            <div className="my-6 rounded-xl border border-white/10 bg-[#0B1220] px-5 py-4 text-[16px] leading-7 text-slate-300">
                                <B>One limit.</B> Daily highs and lows do not say which came first. A day with a wide range could have hit the low
                                before the high, or the other way round, so treat the numbers as close and not exact.
                            </div>

                            <H2>What a set of trades shows</H2>
                            <P>
                                One trade tells you little. The pattern appears when you plot MAE against the final result for many trades.
                            </P>
                            <Fig svg={FIGS} caption="Made-up trades. Each dot is one trade. Green dots finished in profit, red dots in loss." />
                            <P>
                                In this made-up set, most winners sit close to the left edge: they did not go far against you before they worked.
                                The losers spread out to the right. Your own chart will have its own shape, and that shape describes how your
                                trades behave.
                            </P>
                            <P>
                                Comparing the result with MFE shows a second thing: how much of each trade&rsquo;s best point you kept. If exits
                                often land far below the peak, that gap is the upside left behind. My post on{" "}
                                <Link to="/blogs/why-you-sell-too-early" className="font-semibold text-white underline">selling too early</Link>{" "}
                                measures that gap from the exit.
                            </P>

                            <H2>What Tradeye does with it</H2>
                            <P>
                                Tradeye measures MAE and MFE for every trade in your file, day by day over the 15 days after entry. It rolls them
                                into the Winning Conditions Matrix, which shows the average MFE and average MAE of your strongest and weakest
                                setups next to the rest of your trades. The Conviction Penalty card shows the average dip by entry score. You
                                only upload the file.
                            </P>

                            <CtaBox title="See MAE and MFE on your own trades" label="Analyze my trades free" placement="mae-mfe">
                                Upload a Zerodha, Groww or Angel One file. Tradeye measures both numbers for every trade and shows how they line
                                up with your setups. You never enter your broker password.
                            </CtaBox>

                            <P>
                                Next: <Link to="/blogs/why-you-sell-too-early" className="font-semibold text-white underline">why you sell stocks too early, and how to measure it</Link>.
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
                            <p className="mt-10 text-sm leading-6 text-slate-500">Illustrations and examples use made-up numbers. Tradeye is built by the author of this article. Not investment advice.</p>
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

const FIGM = `<svg viewBox="0 0 720 380" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="A trade bought at 500 that traded as high as 545 and as low as 480 before being sold at 520. The most favourable excursion is plus 9 percent and the most adverse excursion is minus 4 percent."><line x1="30" y1="305.0" x2="668" y2="305.0" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="235.0" x2="668" y2="235.0" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="165.0" x2="668" y2="165.0" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><line x1="30" y1="95.0" x2="668" y2="95.0" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><rect x="88" y="40" width="408" height="300" fill="#F5A524" fill-opacity="0.05"/><line x1="88" y1="235.0" x2="668" y2="235.0" stroke="#F5A524" stroke-width="1" stroke-opacity="0.9" stroke-dasharray="4 4"/><line x1="88" y1="77.5" x2="668" y2="77.5" stroke="#26D07C" stroke-width="1" stroke-opacity="0.9" stroke-dasharray="4 4"/><line x1="88" y1="305.0" x2="668" y2="305.0" stroke="#F0524F" stroke-width="1" stroke-opacity="0.9" stroke-dasharray="4 4"/><line x1="40" y1="270.2589484952948" x2="40" y2="290.11318351976536" stroke="#26D07C" stroke-width="1.5"/><rect x="35.5" y="277.0" width="9" height="7.0" fill="#26D07C"/><line x1="64" y1="251.53022411239877" x2="64" y2="286.5659329499044" stroke="#26D07C" stroke-width="1.5"/><rect x="59.5" y="256.0" width="9" height="21.0" fill="#26D07C"/><line x1="88" y1="231.45495462143214" x2="88" y2="263.0194745603655" stroke="#26D07C" stroke-width="1.5"/><rect x="83.5" y="235.0" width="9" height="21.0" fill="#26D07C"/><line x1="112" y1="225.21191420977647" x2="112" y2="260.06570253028093" stroke="#F0524F" stroke-width="1.5"/><rect x="107.5" y="235.0" width="9" height="21.0" fill="#F0524F"/><line x1="136" y1="248.62010672275198" x2="136" y2="288.3165502987854" stroke="#F0524F" stroke-width="1.5"/><rect x="131.5" y="256.0" width="9" height="24.5" fill="#F0524F"/><line x1="160" y1="276.7137296416064" x2="160" y2="305.0" stroke="#F0524F" stroke-width="1.5"/><rect x="155.5" y="280.5" width="9" height="17.5" fill="#F0524F"/><line x1="184" y1="275.5756372539437" x2="184" y2="301.5" stroke="#26D07C" stroke-width="1.5"/><rect x="179.5" y="284.0" width="9" height="14.0" fill="#26D07C"/><line x1="208" y1="250.92454241992445" x2="208" y2="288.6001001311763" stroke="#26D07C" stroke-width="1.5"/><rect x="203.5" y="259.5" width="9" height="24.5" fill="#26D07C"/><line x1="232" y1="226.33391458273425" x2="232" y2="263.77663269584616" stroke="#26D07C" stroke-width="1.5"/><rect x="227.5" y="231.5" width="9" height="28.0" fill="#26D07C"/><line x1="256" y1="196.45611663831704" x2="256" y2="241.466808504886" stroke="#26D07C" stroke-width="1.5"/><rect x="251.5" y="203.5" width="9" height="28.0" fill="#26D07C"/><line x1="280" y1="167.8670008000488" x2="280" y2="212.41946627064866" stroke="#26D07C" stroke-width="1.5"/><rect x="275.5" y="175.5" width="9" height="28.0" fill="#26D07C"/><line x1="304" y1="137.81434608603138" x2="304" y2="184.22266651847082" stroke="#26D07C" stroke-width="1.5"/><rect x="299.5" y="144.0" width="9" height="31.5" fill="#26D07C"/><line x1="328" y1="101.28831393694378" x2="328" y2="149.53824655290504" stroke="#26D07C" stroke-width="1.5"/><rect x="323.5" y="105.5" width="9" height="38.5" fill="#26D07C"/><line x1="352" y1="77.5" x2="352" y2="114.07994446568932" stroke="#26D07C" stroke-width="1.5"/><rect x="347.5" y="84.5" width="9" height="21.0" fill="#26D07C"/><line x1="376" y1="81.0" x2="376" y2="106.11398668146194" stroke="#F0524F" stroke-width="1.5"/><rect x="371.5" y="84.5" width="9" height="17.5" fill="#F0524F"/><line x1="400" y1="96.63286500141294" x2="400" y2="131.4692309109555" stroke="#F0524F" stroke-width="1.5"/><rect x="395.5" y="102.0" width="9" height="24.5" fill="#F0524F"/><line x1="424" y1="121.03170909440803" x2="424" y2="153.16657490508544" stroke="#F0524F" stroke-width="1.5"/><rect x="419.5" y="126.5" width="9" height="17.5" fill="#F0524F"/><line x1="448" y1="139.10361745237105" x2="448" y2="164.20479811755496" stroke="#F0524F" stroke-width="1.5"/><rect x="443.5" y="144.0" width="9" height="10.5" fill="#F0524F"/><line x1="472" y1="144.84438768119884" x2="472" y2="165.3835254927776" stroke="#F0524F" stroke-width="1.5"/><rect x="467.5" y="154.5" width="9" height="7.0" fill="#F0524F"/><line x1="496" y1="155.34828518390157" x2="496" y2="171.9419821573348" stroke="#F0524F" stroke-width="1.5"/><rect x="491.5" y="161.5" width="9" height="3.5" fill="#F0524F"/><path d="M560 77.5 h8 V235.0 h-8" stroke="#26D07C" stroke-width="1.5" fill="none"/><text x="578" y="154.25" fill="#26D07C" font-size="15" font-weight="700" text-anchor="start" letter-spacing="0.06em">MFE +9.0%</text><text x="578" y="172.25" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start" letter-spacing="0.06em">best it got</text><path d="M560 235.0 h8 V305.0 h-8" stroke="#F0524F" stroke-width="1.5" fill="none"/><text x="578" y="268.0" fill="#F0524F" font-size="15" font-weight="700" text-anchor="start" letter-spacing="0.06em">MAE -4.0%</text><text x="578" y="286.0" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start" letter-spacing="0.06em">worst it got</text><text x="712" y="81.5" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="end" letter-spacing="0.06em">₹545</text><text x="712" y="239.0" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="end" letter-spacing="0.06em">₹500</text><text x="712" y="309.0" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="end" letter-spacing="0.06em">₹480</text><line x1="88" y1="269.0194745603655" x2="88" y2="317.0" stroke="#F5A524" stroke-width="1"/><rect x="83.5" y="230.5" width="9" height="9" fill="#F5A524"/><text x="118" y="335.0" fill="#F5A524" font-size="14" font-weight="700" text-anchor="middle" letter-spacing="0.06em">ENTRY ₹500</text><line x1="496" y1="149.34828518390157" x2="496" y2="121.34828518390157" stroke="#F5A524" stroke-width="1"/><rect x="491.5" y="160.5" width="9" height="9" fill="#F5A524"/><text x="496" y="113.34828518390157" fill="#F5A524" font-size="14" font-weight="700" text-anchor="middle" letter-spacing="0.06em">EXIT ₹520</text><text x="94" y="32" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start" letter-spacing="0.06em">WHILE THE TRADE WAS OPEN</text></svg>`;
const FIGP = `<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Three trades with the same entry price. Straight up: MAE minus 0.8 percent, MFE plus 11 percent, result plus 8 percent. Dip then recovery: MAE minus 6 percent, MFE plus 9 percent, result plus 4 percent. Never worked: MAE minus 9 percent, MFE plus 1.5 percent, result minus 7 percent."><rect x="0" y="30" width="224" height="262" rx="6" fill="#0F1829" stroke="#26344F"/><text x="12" y="52" fill="#E9E6DF" font-size="12" font-weight="700" text-anchor="start" letter-spacing="0.06em">STRAIGHT UP</text><line x1="12" y1="140" x2="212" y2="140" stroke="#F5A524" stroke-width="1" stroke-opacity="0.9" stroke-dasharray="4 4"/><text x="212" y="134" fill="#F5A524" font-size="10" font-weight="600" text-anchor="end" letter-spacing="0.06em">ENTRY</text><path d="M12 140 L26 145 L42 138 L62 128 L87 118 L112 104 L137 84 L162 74 L187 80 L212 92" stroke="#E9E6DF" stroke-width="2" fill="none" stroke-linejoin="round"/><rect x="21.5" y="140.5" width="9" height="9" fill="#F0524F"/><rect x="157.5" y="69.5" width="9" height="9" fill="#26D07C"/><rect x="208.0" y="88.0" width="8" height="8" fill="#F5A524"/><text x="12" y="228" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">MAE</text><text x="212" y="228" fill="#F0524F" font-size="13" font-weight="700" text-anchor="end" letter-spacing="0.06em">-0.8%</text><line x1="12" y1="234" x2="212" y2="234" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="12" y="248" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">MFE</text><text x="212" y="248" fill="#26D07C" font-size="13" font-weight="700" text-anchor="end" letter-spacing="0.06em">+11.0%</text><line x1="12" y1="254" x2="212" y2="254" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="12" y="268" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">RESULT</text><text x="212" y="268" fill="#26D07C" font-size="13" font-weight="700" text-anchor="end" letter-spacing="0.06em">+8.0%</text><line x1="12" y1="274" x2="212" y2="274" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><rect x="248" y="30" width="224" height="262" rx="6" fill="#0F1829" stroke="#26344F"/><text x="260" y="52" fill="#E9E6DF" font-size="12" font-weight="700" text-anchor="start" letter-spacing="0.06em">DIP, THEN RECOVERY</text><line x1="260" y1="140" x2="460" y2="140" stroke="#F5A524" stroke-width="1" stroke-opacity="0.9" stroke-dasharray="4 4"/><text x="460" y="134" fill="#F5A524" font-size="10" font-weight="600" text-anchor="end" letter-spacing="0.06em">ENTRY</text><path d="M260 140 L285 152 L310 168 L326 176 L350 160 L375 138 L400 110 L425 86 L445 100 L460 116" stroke="#E9E6DF" stroke-width="2" fill="none" stroke-linejoin="round"/><rect x="321.5" y="171.5" width="9" height="9" fill="#F0524F"/><rect x="420.5" y="81.5" width="9" height="9" fill="#26D07C"/><rect x="456.0" y="112.0" width="8" height="8" fill="#F5A524"/><text x="260" y="228" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">MAE</text><text x="460" y="228" fill="#F0524F" font-size="13" font-weight="700" text-anchor="end" letter-spacing="0.06em">-6.0%</text><line x1="260" y1="234" x2="460" y2="234" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="260" y="248" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">MFE</text><text x="460" y="248" fill="#26D07C" font-size="13" font-weight="700" text-anchor="end" letter-spacing="0.06em">+9.0%</text><line x1="260" y1="254" x2="460" y2="254" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="260" y="268" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">RESULT</text><text x="460" y="268" fill="#26D07C" font-size="13" font-weight="700" text-anchor="end" letter-spacing="0.06em">+4.0%</text><line x1="260" y1="274" x2="460" y2="274" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><rect x="496" y="30" width="224" height="262" rx="6" fill="#0F1829" stroke="#26344F"/><text x="508" y="52" fill="#E9E6DF" font-size="12" font-weight="700" text-anchor="start" letter-spacing="0.06em">NEVER WORKED</text><line x1="508" y1="140" x2="708" y2="140" stroke="#F5A524" stroke-width="1" stroke-opacity="0.9" stroke-dasharray="4 4"/><text x="708" y="134" fill="#F5A524" font-size="10" font-weight="600" text-anchor="end" letter-spacing="0.06em">ENTRY</text><path d="M508 140 L524 131 L542 140 L568 160 L598 176 L628 190 L648 194 L678 188 L708 182" stroke="#E9E6DF" stroke-width="2" fill="none" stroke-linejoin="round"/><rect x="643.5" y="189.5" width="9" height="9" fill="#F0524F"/><rect x="519.5" y="126.5" width="9" height="9" fill="#26D07C"/><rect x="704.0" y="178.0" width="8" height="8" fill="#F5A524"/><text x="508" y="228" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">MAE</text><text x="708" y="228" fill="#F0524F" font-size="13" font-weight="700" text-anchor="end" letter-spacing="0.06em">-9.0%</text><line x1="508" y1="234" x2="708" y2="234" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="508" y="248" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">MFE</text><text x="708" y="248" fill="#26D07C" font-size="13" font-weight="700" text-anchor="end" letter-spacing="0.06em">+1.5%</text><line x1="508" y1="254" x2="708" y2="254" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="508" y="268" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">RESULT</text><text x="708" y="268" fill="#F0524F" font-size="13" font-weight="700" text-anchor="end" letter-spacing="0.06em">-7.0%</text><line x1="508" y1="274" x2="708" y2="274" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/></svg>`;
const FIGS = `<svg viewBox="0 0 720 366" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Illustrative scatter plot with made-up trades. Each dot is a trade, plotted by its MAE and its final result. Winning trades cluster near the left edge, with small adverse moves. Losing trades spread to the right."><text x="0" y="16" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">FINAL RESULT</text><line x1="70" y1="40.0" x2="690" y2="40.0" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="60" y="44.0" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="end" letter-spacing="0.06em">+15%</text><line x1="70" y1="92.0" x2="690" y2="92.0" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="60" y="96.0" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="end" letter-spacing="0.06em">+10%</text><line x1="70" y1="144.0" x2="690" y2="144.0" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="60" y="148.0" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="end" letter-spacing="0.06em">+5%</text><line x1="70" y1="196.0" x2="690" y2="196.0" stroke="#E9E6DF" stroke-width="1" stroke-opacity="0.6"/><text x="60" y="200.0" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="end" letter-spacing="0.06em">0%</text><line x1="70" y1="248.0" x2="690" y2="248.0" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="60" y="252.0" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="end" letter-spacing="0.06em">-5%</text><line x1="70" y1="300.0" x2="690" y2="300.0" stroke="#1E2A40" stroke-width="1" stroke-opacity="1"/><text x="60" y="304.0" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="end" letter-spacing="0.06em">-10%</text><text x="70.0" y="326" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="middle" letter-spacing="0.06em">0%</text><text x="194.0" y="326" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="middle" letter-spacing="0.06em">-2%</text><text x="318.0" y="326" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="middle" letter-spacing="0.06em">-4%</text><text x="442.0" y="326" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="middle" letter-spacing="0.06em">-6%</text><text x="566.0" y="326" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="middle" letter-spacing="0.06em">-8%</text><text x="690.0" y="326" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="middle" letter-spacing="0.06em">-10%</text><text x="380.0" y="352" fill="#8A94A6" font-size="11" font-weight="600" text-anchor="middle" letter-spacing="0.06em">MAE: HOW FAR THE TRADE WENT AGAINST YOU</text><rect x="70" y="40" width="248.0" height="260" fill="#F5A524" fill-opacity="0.06"/><line x1="318.0" y1="40" x2="318.0" y2="300" stroke="#F5A524" stroke-width="1" stroke-dasharray="4 4"/><text x="326.0" y="56" fill="#F5A524" font-size="11" font-weight="600" text-anchor="start" letter-spacing="0.06em">MOST WINNERS STAY INSIDE THIS LINE</text><circle cx="253.3" cy="106.4" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="290.0" cy="125.8" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="225.8" cy="84.8" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="311.8" cy="121.6" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="150.2" cy="185.2" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="198.6" cy="139.3" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="178.0" cy="86.5" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="187.0" cy="156.6" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="202.4" cy="61.1" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="220.1" cy="93.4" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="266.9" cy="181.3" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="133.5" cy="144.5" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="166.4" cy="66.8" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="200.7" cy="139.6" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="271.0" cy="170.0" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="304.2" cy="69.8" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="117.5" cy="142.8" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="225.3" cy="125.1" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="207.4" cy="77.5" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="217.5" cy="156.3" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="392.4" cy="164.8" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="466.8" cy="118.0" r="5" fill="#26D07C" fill-opacity="0.85"/><circle cx="580.7" cy="253.2" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="653.2" cy="286.6" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="570.9" cy="272.2" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="504.0" cy="263.1" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="327.9" cy="233.2" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="598.7" cy="255.0" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="635.7" cy="284.3" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="438.3" cy="242.1" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="454.3" cy="244.8" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="663.2" cy="269.3" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="291.1" cy="215.0" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="556.8" cy="278.9" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="471.5" cy="250.6" r="5" fill="#F0524F" fill-opacity="0.85"/><circle cx="492.4" cy="262.4" r="5" fill="#F0524F" fill-opacity="0.85"/></svg>`;