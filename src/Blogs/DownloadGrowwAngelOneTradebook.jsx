import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "../Navbar/Navbar";
import Footer from "../LandingPage/Footer";

/* How to Download Groww P&L and Angel One Trade History
   Route: /blogs/download-groww-angel-one-tradebook   (one file, no other dependencies) */

const URL_PATH = "/blogs/download-groww-angel-one-tradebook";
const TITLE = "How to Download Groww P&L and Angel One Trade History";
const DESCRIPTION = "Step-by-step: download your Groww Stocks P&L and Angel One trade history on mobile or desktop, then turn the file into a trade review.";
const DATE = "2026-11-22";

const FAQ = [
    { q: "Which Groww report should I download?", a: "Use Profit & Loss, then choose Stocks P&L. Pick your financial year or a custom date range, tap View, then Download." },
    { q: "Can I download Angel One trade history on my phone?", a: "Yes. In the Angel One app, go to Account, then Trades and Charges, tap the Download icon at the top-right, choose Download Trades & Charges, pick the year and tap Download." },
    { q: "Which file types does Tradeye accept?", a: "Tradeye accepts CSV, XLS and XLSX files up to 10 MB." },
    { q: "Do I need to share my broker login?", a: "No. You only upload the report file you downloaded. You never enter your Groww or Angel One password in Tradeye." }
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
export default function Blog2() {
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
                            <Link to="/" className="hover:text-slate-300">Home</Link> / Blog / Download your tradebook
                        </nav>
                        <article>
                            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">{TITLE}</h1>
                            <p className="mt-5 text-xl leading-relaxed text-slate-400">Exact steps for mobile and desktop, then how to turn the file into a real trade review.</p>
                            <p className="mt-4 text-sm text-slate-500">
                                By Prathmesh Nandurkar · <time dateTime={DATE}>22 November 2026</time> · 4 min read
                            </p>

                            <Fig svg={FIGH} caption="The same three trades: as your broker lists them, and as they look on the Tradeye chart. Sample data." />

                            <P>
                                Your broker already has a record of every trade you made. The hard part is finding the right report and saving it.
                                Below are the exact steps for Groww and Angel One, on mobile and desktop. It takes about two minutes.
                            </P>

                            <Key title="The short version">
                                <ul>
                                    <li><B>Groww:</B> Profile → Reports → Profit &amp; Loss → Stocks P&amp;L → View → Download.</li>
                                    <li><B>Angel One:</B> Account → Trades and Charges → Download.</li>
                                    <li>Then upload the file to Tradeye and see every trade on a chart.</li>
                                </ul>
                            </Key>

                            <H2>How to download your Groww Stocks P&amp;L</H2>
                            <Fig svg={FIGG} caption="Groww app, simplified: the path to your Stocks P&L file." />
                            <OL>
                                <li>Open Groww and tap your <B>Profile</B> icon (top-right corner).</li>
                                <li>Inside Profile, tap <B>Reports</B> from the menu.</li>
                                <li>Go to <B>Profit &amp; Loss</B> and select <B>Stocks P&amp;L</B>.</li>
                                <li>Choose your <B>financial year</B> or a <B>custom date range</B>.</li>
                                <li>Tap <B>View</B>, then hit the <B>Download</B> button to save the file.</li>
                            </OL>
                            <P>
                                An Indian financial year runs from 1 April to 31 March. If your trades are from the last few weeks, a custom date
                                range keeps the file small and focused.
                            </P>

                            <H2>How to download your Angel One trade history</H2>
                            <Fig svg={FIGB} caption="Angel One app, simplified. The website steps are listed after the app steps." />
                            <P><B>On the Angel One app</B></P>
                            <OL>
                                <li>Open the Angel One app and go to the <B>Account</B> section.</li>
                                <li>Go to <B>Trades and Charges</B>.</li>
                                <li>Tap the <B>Download</B> icon at the top-right corner.</li>
                                <li>Select <B>Download Trades &amp; Charges</B>.</li>
                                <li>Choose the year you want, then tap <B>Download</B>.</li>
                            </OL>
                            <P><B>On the Angel One website</B></P>
                            <OL>
                                <li>Log in to your Angel One account on the website.</li>
                                <li>Go to the <B>Account</B> section.</li>
                                <li>Click <B>Trades and Charges</B>.</li>
                                <li>Click <B>Download Trade History</B> to save the file.</li>
                            </OL>

                            <div className="my-6 rounded-xl border border-white/10 bg-[#0B1220] px-5 py-4 text-[16px] leading-7 text-slate-300">
                                <B>Can&rsquo;t find a menu?</B> Brokers rename screens now and then. If a step looks different, search for
                                &ldquo;Reports&rdquo; or &ldquo;Trades&rdquo; inside the app, or check the broker&rsquo;s help page.
                            </div>

                            <H2>Tips so the file works first time</H2>
                            <UL>
                                <li><B>Download the period you actually traded.</B> A file that covers the right dates gives a better review than one with years of old trades.</li>
                                <li><B>On a phone,</B> the saved file usually sits in your Downloads folder. You can pick it from there when you upload.</li>
                                <li><B>Keep the original format.</B> Don&rsquo;t open and re-save the file in another app. Tradeye accepts CSV, XLS and XLSX files up to 10 MB.</li>
                                <li><B>Upload only the report.</B> You never enter your broker password in Tradeye.</li>
                            </UL>

                            <H2>What to do with the file</H2>
                            <P>
                                A broker report is a list of numbers. It tells you what you traded, not how well you traded it. Upload it to
                                Tradeye and every trade is plotted on the chart, scored for entry quality, and tracked for what the stock did next.
                            </P>

                            <CtaBox title="Ready? See your own trades on a chart" label="Upload my tradebook free" placement="download-guide">
                                Download the file using the steps above, then upload it to Tradeye. It works with Groww, Angel One and Zerodha files.
                            </CtaBox>

                            <P>
                                Next, read <Link to="/blogs/why-you-sell-too-early" className="font-semibold text-white underline">why you sell stocks too early and how to measure it</Link>.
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
                            <p className="mt-10 text-sm leading-6 text-slate-500">Broker menus can change. Steps are based on the Groww and Angel One apps and websites at the time of writing.</p>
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

const FIGH = `<svg viewBox="0 0 720 600" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Top: three trade rows as a broker lists them, with date, side, quantity and price. Bottom: the same three trades on a price chart, with buy and sell markers, a candle pattern note, and support and resistance lines."><text x="0" y="18" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="start" letter-spacing="0.06em">WHAT YOUR BROKER SENDS</text><text x="0" y="50" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="start" letter-spacing="0.06em">DATE</text><text x="210" y="50" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="start" letter-spacing="0.06em">SIDE</text><text x="330" y="50" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="start" letter-spacing="0.06em">QTY</text><text x="450" y="50" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="start" letter-spacing="0.06em">PRICE</text><line x1="0" y1="60" x2="720" y2="60" stroke="#E9E6DF" stroke-width="1" stroke-opacity="0.5"/><text x="0" y="88" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">14-Oct-26</text><text x="210" y="88" fill="#26D07C" font-size="15" font-weight="700" text-anchor="start" letter-spacing="0.06em">BUY</text><text x="330" y="88" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">40</text><text x="450" y="88" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">₹812.40</text><line x1="0" y1="100" x2="720" y2="100" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><text x="0" y="122" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">19-Oct-26</text><text x="210" y="122" fill="#26D07C" font-size="15" font-weight="700" text-anchor="start" letter-spacing="0.06em">BUY</text><text x="330" y="122" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">20</text><text x="450" y="122" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">₹798.10</text><line x1="0" y1="134" x2="720" y2="134" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><text x="0" y="156" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">03-Nov-26</text><text x="210" y="156" fill="#F0524F" font-size="15" font-weight="700" text-anchor="start" letter-spacing="0.06em">SELL</text><text x="330" y="156" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">60</text><text x="450" y="156" fill="#E9E6DF" font-size="15" font-weight="500" text-anchor="start" letter-spacing="0.06em">₹861.75</text><line x1="0" y1="168" x2="720" y2="168" stroke="#1B2536" stroke-width="1" stroke-opacity="1"/><text x="0" y="186" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="start" letter-spacing="0.06em">SAMPLE ROWS WITH MADE-UP NUMBERS</text><text x="0" y="214" fill="#8A94A6" font-size="12" font-weight="600" text-anchor="start" letter-spacing="0.06em">THE SAME TRADES ON THE CHART</text><rect x="0" y="226" width="720" height="368" rx="6" fill="#141B2B"/><line x1="10" y1="441.635" x2="700" y2="441.635" stroke="#222C40" stroke-width="1" stroke-opacity="1"/><text x="714" y="445.635" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="end" letter-spacing="0.06em">780</text><line x1="10" y1="365.995" x2="700" y2="365.995" stroke="#222C40" stroke-width="1" stroke-opacity="1"/><text x="714" y="369.995" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="end" letter-spacing="0.06em">820</text><line x1="10" y1="290.355" x2="700" y2="290.355" stroke="#222C40" stroke-width="1" stroke-opacity="1"/><text x="714" y="294.355" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="end" letter-spacing="0.06em">860</text><line x1="10" y1="269.554" x2="634" y2="269.554" stroke="#E5534B" stroke-width="1" stroke-opacity="0.85" stroke-dasharray="5 4"/><text x="640" y="273.554" fill="#E5534B" font-size="11.5" font-weight="600" text-anchor="start" letter-spacing="0.06em">871.0</text><line x1="10" y1="422.725" x2="634" y2="422.725" stroke="#3DD68C" stroke-width="1" stroke-opacity="0.85" stroke-dasharray="5 4"/><text x="640" y="426.725" fill="#3DD68C" font-size="11.5" font-weight="600" text-anchor="start" letter-spacing="0.06em">790.0</text><rect x="174.5" y="367.62614746869207" width="10" height="31.231875351727183" fill="#F5C518" fill-opacity="0.3"/><rect x="220.5" y="387.03060248524207" width="10" height="34.19121035219348" fill="#F5C518" fill-opacity="0.3"/><line x1="30.0" y1="438.331200687479" x2="30.0" y2="462.0187588022413" stroke="#26D07C" stroke-width="1.2"/><rect x="27.0" y="449.23074315970854" width="6" height="3.7819999999999823" fill="#26D07C"/><line x1="41.5" y1="432.79352896809644" x2="41.5" y2="459.7730052088971" stroke="#26D07C" stroke-width="1.2"/><rect x="38.5" y="443.88662142646365" width="6" height="5.34412173324489" fill="#26D07C"/><line x1="53.0" y1="433.4910225167554" x2="53.0" y2="450.4006620927037" stroke="#26D07C" stroke-width="1.2"/><rect x="50.0" y="439.53306174012215" width="6" height="4.353559686341498" fill="#26D07C"/><line x1="64.5" y1="428.7224454908915" x2="64.5" y2="444.41715098388795" stroke="#26D07C" stroke-width="1.2"/><rect x="61.5" y="433.7597371070208" width="6" height="5.7733246331013675" fill="#26D07C"/><line x1="76.0" y1="429.00359756936075" x2="76.0" y2="439.8212173452411" stroke="#26D07C" stroke-width="1.2"/><rect x="73.0" y="433.2783143613344" width="6" height="2" fill="#26D07C"/><line x1="87.5" y1="418.6290184300541" x2="87.5" y2="437.085904276282" stroke="#26D07C" stroke-width="1.2"/><rect x="84.5" y="426.9729424504455" width="6" height="6.305371910888937" fill="#26D07C"/><line x1="99.0" y1="418.0630477868667" x2="99.0" y2="443.27931076787866" stroke="#F0524F" stroke-width="1.2"/><rect x="96.0" y="426.9729424504455" width="6" height="9.968516456080067" fill="#F0524F"/><line x1="110.5" y1="420.66416368992196" x2="110.5" y2="446.914729623156" stroke="#26D07C" stroke-width="1.2"/><rect x="107.5" y="426.790685484568" width="6" height="10.150773421957581" fill="#26D07C"/><line x1="122.0" y1="408.59954299358003" x2="122.0" y2="432.9613445371904" stroke="#26D07C" stroke-width="1.2"/><rect x="119.0" y="416.01789958524955" width="6" height="10.772785899318421" fill="#26D07C"/><line x1="133.5" y1="404.577697086649" x2="133.5" y2="425.1300169158915" stroke="#26D07C" stroke-width="1.2"/><rect x="130.5" y="411.9996329601446" width="6" height="4.018266625104957" fill="#26D07C"/><line x1="145.0" y1="395.50366232978774" x2="145.0" y2="423.1572860557675" stroke="#26D07C" stroke-width="1.2"/><rect x="142.0" y="399.71681736079654" width="6" height="12.282815599348055" fill="#26D07C"/><line x1="156.5" y1="395.7618622403531" x2="156.5" y2="412.61482971533843" stroke="#F0524F" stroke-width="1.2"/><rect x="153.5" y="399.71681736079654" width="6" height="3.4445628059307865" fill="#F0524F"/><line x1="168.0" y1="379.13352439781966" x2="168.0" y2="407.08004300433043" stroke="#26D07C" stroke-width="1.2"/><rect x="165.0" y="389.30620344515137" width="6" height="13.855176721575958" fill="#26D07C"/><line x1="179.5" y1="370.62614746869207" x2="179.5" y2="395.85802282041925" stroke="#26D07C" stroke-width="1.2"/><rect x="176.5" y="380.36660000000006" width="6" height="8.939603445151306" fill="#26D07C"/><line x1="191.0" y1="372.20868357701397" x2="191.0" y2="394.8114401060301" stroke="#F0524F" stroke-width="1.2"/><rect x="188.0" y="380.36660000000006" width="6" height="10.594171188127007" fill="#F0524F"/><line x1="202.5" y1="386.82532726228817" x2="202.5" y2="398.37571072834066" stroke="#F0524F" stroke-width="1.2"/><rect x="199.5" y="390.96077118812707" width="6" height="2.26446453335177" fill="#F0524F"/><line x1="214.0" y1="382.2182549609712" x2="214.0" y2="404.79748262478427" stroke="#F0524F" stroke-width="1.2"/><rect x="211.0" y="393.22523572147884" width="6" height="6.3037569875449435" fill="#F0524F"/><line x1="225.5" y1="390.03060248524207" x2="225.5" y2="418.22181283743555" stroke="#F0524F" stroke-width="1.2"/><rect x="222.5" y="399.5289927090238" width="6" height="7.878907290976144" fill="#F0524F"/><line x1="237.0" y1="394.826909014108" x2="237.0" y2="413.794804033933" stroke="#26D07C" stroke-width="1.2"/><rect x="234.0" y="405.7345285398991" width="6" height="2" fill="#26D07C"/><line x1="248.5" y1="387.1495957755248" x2="248.5" y2="413.48537311162175" stroke="#26D07C" stroke-width="1.2"/><rect x="245.5" y="393.6152515785829" width="6" height="12.119276961316189" fill="#26D07C"/><line x1="260.0" y1="373.9782895638007" x2="260.0" y2="398.2145634801893" stroke="#26D07C" stroke-width="1.2"/><rect x="257.0" y="383.62695076698384" width="6" height="9.98830081159906" fill="#26D07C"/><line x1="271.5" y1="355.5106243160303" x2="271.5" y2="393.43917335628475" stroke="#26D07C" stroke-width="1.2"/><rect x="268.5" y="364.95350721528024" width="6" height="18.6734435517036" fill="#26D07C"/><line x1="283.0" y1="347.90837753741954" x2="283.0" y2="369.01258848596774" stroke="#26D07C" stroke-width="1.2"/><rect x="280.0" y="358.1931053677544" width="6" height="6.760401847525827" fill="#26D07C"/><line x1="294.5" y1="347.25707276809544" x2="294.5" y2="365.02659196804296" stroke="#F0524F" stroke-width="1.2"/><rect x="291.5" y="358.1931053677544" width="6" height="2.3618021076932223" fill="#F0524F"/><line x1="306.0" y1="337.7431989030748" x2="306.0" y2="368.95720697358024" stroke="#26D07C" stroke-width="1.2"/><rect x="303.0" y="344.10256031362866" width="6" height="16.452347161818977" fill="#26D07C"/><line x1="317.5" y1="333.37614884225457" x2="317.5" y2="353.60838035385945" stroke="#F0524F" stroke-width="1.2"/><rect x="314.5" y="344.10256031362866" width="6" height="3.152366180832871" fill="#F0524F"/><line x1="329.0" y1="322.43314747703687" x2="329.0" y2="355.1603959910725" stroke="#26D07C" stroke-width="1.2"/><rect x="326.0" y="333.20577827038863" width="6" height="14.049148224072894" fill="#26D07C"/><line x1="340.5" y1="327.06040367667885" x2="340.5" y2="340.0005691015374" stroke="#F0524F" stroke-width="1.2"/><rect x="337.5" y="333.20577827038863" width="6" height="2" fill="#F0524F"/><line x1="352.0" y1="322.36185799068016" x2="352.0" y2="338.19577031049596" stroke="#26D07C" stroke-width="1.2"/><rect x="349.0" y="327.48629988459993" width="6" height="6.3359941253796705" fill="#26D07C"/><line x1="363.5" y1="301.1966511322807" x2="363.5" y2="336.48121646330685" stroke="#26D07C" stroke-width="1.2"/><rect x="360.5" y="306.1046890218109" width="6" height="21.381610862789046" fill="#26D07C"/><line x1="375.0" y1="294.7834473966552" x2="375.0" y2="312.8966027145216" stroke="#F0524F" stroke-width="1.2"/><rect x="372.0" y="306.1046890218109" width="6" height="2" fill="#F0524F"/><line x1="386.5" y1="295.42655230688774" x2="386.5" y2="319.13818590445817" stroke="#26D07C" stroke-width="1.2"/><rect x="383.5" y="299.57580087196834" width="6" height="8.316992973645597" fill="#26D07C"/><line x1="398.0" y1="279.2281234723466" x2="398.0" y2="306.4279378645475" stroke="#26D07C" stroke-width="1.2"/><rect x="395.0" y="287.04575" width="6" height="12.530050871968342" fill="#26D07C"/><line x1="409.5" y1="277.3446479655561" x2="409.5" y2="295.3204651093241" stroke="#26D07C" stroke-width="1.2"/><rect x="406.5" y="282.9218620371099" width="6" height="4.12388796289008" fill="#26D07C"/><line x1="421.0" y1="272.88976278586506" x2="421.0" y2="294.9889732950046" stroke="#F0524F" stroke-width="1.2"/><rect x="418.0" y="282.9218620371099" width="6" height="4.8384604302193" fill="#F0524F"/><line x1="432.5" y1="280.78815038694995" x2="432.5" y2="303.95904663195387" stroke="#F0524F" stroke-width="1.2"/><rect x="429.5" y="287.7603224673292" width="6" height="11.995354669280971" fill="#F0524F"/><line x1="444.0" y1="282.0500767172622" x2="444.0" y2="303.7851804444579" stroke="#26D07C" stroke-width="1.2"/><rect x="441.0" y="292.7612252688774" width="6" height="6.994451867732778" fill="#26D07C"/><line x1="455.5" y1="285.2459056720221" x2="455.5" y2="312.44714930282095" stroke="#F0524F" stroke-width="1.2"/><rect x="452.5" y="292.7612252688774" width="6" height="9.562044951187659" fill="#F0524F"/><line x1="467.0" y1="297.5536249194789" x2="467.0" y2="312.7169116671456" stroke="#F0524F" stroke-width="1.2"/><rect x="464.0" y="302.32327022006507" width="6" height="2" fill="#F0524F"/><line x1="478.5" y1="292.4343256410523" x2="478.5" y2="322.28143575960996" stroke="#F0524F" stroke-width="1.2"/><rect x="475.5" y="303.4006019687244" width="6" height="10.330493535408323" fill="#F0524F"/><text x="60" y="490" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="middle" letter-spacing="0.06em">Sep</text><text x="200" y="490" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="middle" letter-spacing="0.06em">Oct</text><text x="400" y="490" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="middle" letter-spacing="0.06em">Nov</text><line x1="179.5" y1="504" x2="179.5" y2="401.85802282041925" stroke="#D5DAE3" stroke-width="1"/><path d="M179.5 397.85802282041925 l-4 7 h8 z" fill="#D5DAE3"/><circle cx="179.5" cy="514" r="10" fill="#4CAF50"/><text x="179.5" y="518" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="0.06em">B</text><text x="163.5" y="510" fill="#D5DAE3" font-size="13" font-weight="700" text-anchor="end" letter-spacing="0.06em">BUY</text><text x="163.5" y="527" fill="#D5DAE3" font-size="12" font-weight="600" text-anchor="end" letter-spacing="0.06em">40 Qty @ ₹812.40</text><text x="149.5" y="543" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="end" letter-spacing="0.06em">Notes</text><path d="M153.5 543 l1 -3.5 l5.5 -5.5 l2.2 2.2 l-5.5 5.5 z" fill="#8A94A6"/><line x1="225.5" y1="504" x2="225.5" y2="424.22181283743555" stroke="#D5DAE3" stroke-width="1"/><path d="M225.5 420.22181283743555 l-4 7 h8 z" fill="#D5DAE3"/><circle cx="225.5" cy="514" r="10" fill="#4CAF50"/><text x="225.5" y="518" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="0.06em">B</text><text x="241.5" y="510" fill="#D5DAE3" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">BUY</text><text x="241.5" y="527" fill="#D5DAE3" font-size="12" font-weight="600" text-anchor="start" letter-spacing="0.06em">20 Qty @ ₹798.10</text><text x="241.5" y="543" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="start" letter-spacing="0.06em">Notes</text><path d="M279.5 543 l1 -3.5 l5.5 -5.5 l2.2 2.2 l-5.5 5.5 z" fill="#8A94A6"/><line x1="406.0" y1="287.04575" x2="550" y2="287.04575" stroke="#D5DAE3" stroke-width="1" stroke-opacity="1"/><path d="M403.0 287.04575 l8 -4 v8 z" fill="#D5DAE3"/><circle cx="560" cy="287.04575" r="10" fill="#F0392B"/><text x="560" y="291.04575" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="0.06em">S</text><text x="560" y="321.04575" fill="#D5DAE3" font-size="13" font-weight="700" text-anchor="middle" letter-spacing="0.06em">SELL</text><text x="560" y="338.04575" fill="#D5DAE3" font-size="12" font-weight="600" text-anchor="middle" letter-spacing="0.06em">60 Qty @ ₹861.75</text><text x="553" y="354.04575" fill="#8A94A6" font-size="11" font-weight="400" text-anchor="middle" letter-spacing="0.06em">Notes</text><path d="M574 354.04575 l1 -3.5 l5.5 -5.5 l2.2 2.2 l-5.5 5.5 z" fill="#8A94A6"/><rect x="14" y="238" width="262" height="114" rx="8" fill="#0E1524" stroke="#26344F"/><text x="30" y="262" fill="#E9E6DF" font-size="14" font-weight="700" text-anchor="start" letter-spacing="0.06em">Candle Pattern</text><text x="30" y="284" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start" letter-spacing="0.06em">Doji-like candle — market was very</text><text x="30" y="301" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start" letter-spacing="0.06em">indecisive at entry</text><text x="30" y="325" fill="#F5C518" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">NEAR_DOJI</text><text x="30" y="344" fill="#8A94A6" font-size="12" font-weight="400" text-anchor="start" letter-spacing="0.06em">Score:</text><text x="76" y="344" fill="#F5C518" font-size="14" font-weight="700" text-anchor="start" letter-spacing="0.06em">55/100</text><line x1="179.5" y1="352" x2="179.5" y2="360.62614746869207" stroke="#D5DAE3" stroke-width="1"/><path d="M179.5 366.62614746869207 l-4 -7 h8 z" fill="#D5DAE3" transform="rotate(180 179.5 363.12614746869207)"/></svg>`;
const FIGG = `<svg viewBox="0 0 720 395" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Simplified Groww app screens: tap Profile at the top-right, tap Reports, open Profit and Loss then Stocks P&amp;L, pick the year, tap View, then Download."><rect x="2" y="1" width="140" height="262" rx="16" fill="#0F1829" stroke="#2A3750" stroke-width="1.5"/><rect x="56" y="9" width="32" height="5" rx="2.5" fill="#2A3750"/><text x="12" y="42" fill="#E9E6DF" font-size="12" font-weight="700" text-anchor="start" letter-spacing="0.01em">Stocks</text><rect x="12" y="66" width="120" height="30" rx="5" fill="#141E33"/><rect x="20" y="74" width="46" height="7" rx="3" fill="#22304A"/><rect x="20" y="85" width="26" height="5" rx="3" fill="#22304A"/><rect x="92" y="74" width="32" height="7" rx="3" fill="#22304A"/><rect x="102" y="85" width="22" height="5" rx="2" fill="#26D07C" fill-opacity="0.7"/><rect x="12" y="106" width="120" height="30" rx="5" fill="#141E33"/><rect x="20" y="114" width="46" height="7" rx="3" fill="#22304A"/><rect x="20" y="125" width="26" height="5" rx="3" fill="#22304A"/><rect x="92" y="114" width="32" height="7" rx="3" fill="#22304A"/><rect x="102" y="125" width="22" height="5" rx="2" fill="#F0524F" fill-opacity="0.7"/><rect x="12" y="146" width="120" height="30" rx="5" fill="#141E33"/><rect x="20" y="154" width="46" height="7" rx="3" fill="#22304A"/><rect x="20" y="165" width="26" height="5" rx="3" fill="#22304A"/><rect x="92" y="154" width="32" height="7" rx="3" fill="#22304A"/><rect x="102" y="165" width="22" height="5" rx="2" fill="#26D07C" fill-opacity="0.7"/><rect x="12" y="186" width="120" height="30" rx="5" fill="#141E33"/><rect x="20" y="194" width="46" height="7" rx="3" fill="#22304A"/><rect x="20" y="205" width="26" height="5" rx="3" fill="#22304A"/><rect x="92" y="194" width="32" height="7" rx="3" fill="#22304A"/><rect x="102" y="205" width="22" height="5" rx="2" fill="#F0524F" fill-opacity="0.7"/><line x1="8" y1="222" x2="136" y2="222" stroke="#1E2A40"/><rect x="21.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><rect x="51.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><rect x="81.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><rect x="111.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><circle cx="122" cy="38" r="10" fill="#22304A"/><circle cx="122" cy="36" r="3.5" fill="#8A94A6"/><path d="M116 44 a6 5 0 0 1 12 0z" fill="#8A94A6"/><circle cx="122" cy="38" r="14.5" fill="none" stroke="#F5A524" stroke-width="1.6"/><circle cx="131" cy="49" r="11" fill="#F5A524" fill-opacity="0.25"/><circle cx="131" cy="49" r="4.5" fill="#F5A524"/><text x="2" y="296" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">01</text><text x="2" y="318" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">Tap Profile,</text><text x="2" y="337" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">top-right</text><rect x="194" y="1" width="140" height="262" rx="16" fill="#0F1829" stroke="#2A3750" stroke-width="1.5"/><rect x="248" y="9" width="32" height="5" rx="2.5" fill="#2A3750"/><text x="204" y="34" fill="#E9E6DF" font-size="11.5" font-weight="700" text-anchor="start" letter-spacing="0.01em">Profile</text><circle cx="218" cy="62" r="11" fill="#22304A"/><rect x="236" y="56" width="56" height="7" rx="3" fill="#22304A"/><rect x="236" y="68" width="36" height="5" rx="3" fill="#22304A"/><rect x="204" y="90" width="120" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><rect x="212" y="100.5" width="60.0" height="7" rx="3" fill="#22304A"/><rect x="204" y="122" width="120" height="28" rx="5" fill="#141E33" stroke="#F5A524" stroke-width="1.6"/><text x="212" y="140.0" fill="#E9E6DF" font-size="10" font-weight="600" text-anchor="start" letter-spacing="0.01em">Reports</text><circle cx="310" cy="136.0" r="11" fill="#F5A524" fill-opacity="0.25"/><circle cx="310" cy="136.0" r="4.5" fill="#F5A524"/><rect x="204" y="154" width="120" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><rect x="212" y="164.5" width="60.0" height="7" rx="3" fill="#22304A"/><rect x="204" y="186" width="120" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><rect x="212" y="196.5" width="60.0" height="7" rx="3" fill="#22304A"/><line x1="200" y1="222" x2="328" y2="222" stroke="#1E2A40"/><rect x="213.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><rect x="243.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><rect x="273.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><rect x="303.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><text x="194" y="296" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">02</text><text x="194" y="318" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">Tap Reports</text><rect x="386" y="1" width="140" height="262" rx="16" fill="#0F1829" stroke="#2A3750" stroke-width="1.5"/><rect x="440" y="9" width="32" height="5" rx="2.5" fill="#2A3750"/><text x="396" y="34" fill="#E9E6DF" font-size="11.5" font-weight="700" text-anchor="start" letter-spacing="0.01em">Reports</text><rect x="396" y="46" width="120" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><text x="404" y="64.0" fill="#8A94A6" font-size="10" font-weight="500" text-anchor="start" letter-spacing="0.01em">Profit &amp; Loss</text><rect x="406" y="80" width="110" height="28" rx="5" fill="#141E33" stroke="#F5A524" stroke-width="1.6"/><text x="414" y="98.0" fill="#E9E6DF" font-size="10" font-weight="600" text-anchor="start" letter-spacing="0.01em">Stocks P&amp;L</text><circle cx="502" cy="94.0" r="11" fill="#F5A524" fill-opacity="0.25"/><circle cx="502" cy="94.0" r="4.5" fill="#F5A524"/><rect x="406" y="112" width="110" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><rect x="414" y="122.5" width="55.0" height="7" rx="3" fill="#22304A"/><rect x="406" y="144" width="110" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><rect x="414" y="154.5" width="55.0" height="7" rx="3" fill="#22304A"/><rect x="396" y="182" width="120" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><rect x="404" y="192.5" width="60.0" height="7" rx="3" fill="#22304A"/><text x="386" y="296" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">03</text><text x="386" y="318" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">Profit &amp; Loss,</text><text x="386" y="337" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">then Stocks P&amp;L</text><rect x="578" y="1" width="140" height="262" rx="16" fill="#0F1829" stroke="#2A3750" stroke-width="1.5"/><rect x="632" y="9" width="32" height="5" rx="2.5" fill="#2A3750"/><text x="588" y="34" fill="#E9E6DF" font-size="11.5" font-weight="700" text-anchor="start" letter-spacing="0.01em">Stocks P&amp;L</text><text x="588" y="58" fill="#8A94A6" font-size="10" font-weight="400" text-anchor="start" letter-spacing="0.01em">Financial year</text><rect x="588" y="64" width="120" height="26" rx="5" fill="#141E33" stroke="#2A3750"/><text x="596" y="81" fill="#E9E6DF" font-size="11" font-weight="500" text-anchor="start" letter-spacing="0.01em">FY 2025-26</text><path d="M692 74 l4 5 l4 -5" stroke="#8A94A6" stroke-width="1.5" fill="none"/><rect x="588" y="100" width="120" height="28" rx="6" fill="none" fill-opacity="0.16" stroke="#3A4A66" stroke-width="1"/><text x="648.0" y="118.0" fill="#E9E6DF" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="0.01em">View</text><rect x="588" y="146" width="96.0" height="8" rx="3" fill="#22304A"/><rect x="588" y="164" width="66.0" height="8" rx="3" fill="#22304A"/><rect x="588" y="182" width="84.0" height="8" rx="3" fill="#22304A"/><rect x="588" y="212" width="120" height="30" rx="6" fill="#F5A524" fill-opacity="0.16" stroke="#F5A524" stroke-width="1.6"/><text x="648.0" y="231.0" fill="#E9E6DF" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="0.01em">Download</text><circle cx="694" cy="227.0" r="11" fill="#F5A524" fill-opacity="0.25"/><circle cx="694" cy="227.0" r="4.5" fill="#F5A524"/><text x="578" y="296" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">04</text><text x="578" y="318" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">Pick the year,</text><text x="578" y="337" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">tap View, then</text><text x="578" y="356" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">Download</text></svg>`;
const FIGB = `<svg viewBox="0 0 720 395" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" role="img" aria-label="Simplified Angel One app screens: tap Account, tap Trades and Charges, tap the download icon then Download Trades and Charges, choose the year and tap Download."><rect x="2" y="1" width="140" height="262" rx="16" fill="#0F1829" stroke="#2A3750" stroke-width="1.5"/><rect x="56" y="9" width="32" height="5" rx="2.5" fill="#2A3750"/><text x="12" y="42" fill="#E9E6DF" font-size="12" font-weight="700" text-anchor="start" letter-spacing="0.01em">Home</text><rect x="12" y="60" width="120" height="30" rx="5" fill="#141E33"/><rect x="20" y="68" width="46" height="7" rx="3" fill="#22304A"/><rect x="20" y="79" width="26" height="5" rx="3" fill="#22304A"/><rect x="92" y="68" width="32" height="7" rx="3" fill="#22304A"/><rect x="102" y="79" width="22" height="5" rx="2" fill="#26D07C" fill-opacity="0.7"/><rect x="12" y="100" width="120" height="30" rx="5" fill="#141E33"/><rect x="20" y="108" width="46" height="7" rx="3" fill="#22304A"/><rect x="20" y="119" width="26" height="5" rx="3" fill="#22304A"/><rect x="92" y="108" width="32" height="7" rx="3" fill="#22304A"/><rect x="102" y="119" width="22" height="5" rx="2" fill="#F0524F" fill-opacity="0.7"/><rect x="12" y="140" width="120" height="30" rx="5" fill="#141E33"/><rect x="20" y="148" width="46" height="7" rx="3" fill="#22304A"/><rect x="20" y="159" width="26" height="5" rx="3" fill="#22304A"/><rect x="92" y="148" width="32" height="7" rx="3" fill="#22304A"/><rect x="102" y="159" width="22" height="5" rx="2" fill="#26D07C" fill-opacity="0.7"/><rect x="12" y="180" width="120" height="30" rx="5" fill="#141E33"/><rect x="20" y="188" width="46" height="7" rx="3" fill="#22304A"/><rect x="20" y="199" width="26" height="5" rx="3" fill="#22304A"/><rect x="92" y="188" width="32" height="7" rx="3" fill="#22304A"/><rect x="102" y="199" width="22" height="5" rx="2" fill="#F0524F" fill-opacity="0.7"/><line x1="8" y1="222" x2="136" y2="222" stroke="#1E2A40"/><rect x="21.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><rect x="51.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><rect x="81.0" y="230" width="12" height="12" rx="3" fill="#22304A"/><rect x="111.0" y="230" width="12" height="12" rx="3" fill="#F5A524"/><text x="117.0" y="254" fill="#F5A524" font-size="9.5" font-weight="600" text-anchor="middle" letter-spacing="0.01em">Account</text><text x="2" y="296" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">01</text><text x="2" y="318" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">Open the app,</text><text x="2" y="337" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">tap Account</text><rect x="194" y="1" width="140" height="262" rx="16" fill="#0F1829" stroke="#2A3750" stroke-width="1.5"/><rect x="248" y="9" width="32" height="5" rx="2.5" fill="#2A3750"/><text x="204" y="34" fill="#E9E6DF" font-size="11.5" font-weight="700" text-anchor="start" letter-spacing="0.01em">Account</text><rect x="204" y="48" width="120" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><rect x="212" y="58.5" width="60.0" height="7" rx="3" fill="#22304A"/><rect x="204" y="80" width="120" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><rect x="212" y="90.5" width="60.0" height="7" rx="3" fill="#22304A"/><rect x="204" y="112" width="120" height="28" rx="5" fill="#141E33" stroke="#F5A524" stroke-width="1.6"/><text x="212" y="130.0" fill="#E9E6DF" font-size="10" font-weight="600" text-anchor="start" letter-spacing="0.01em">Trades &amp; Charges</text><circle cx="310" cy="126.0" r="11" fill="#F5A524" fill-opacity="0.25"/><circle cx="310" cy="126.0" r="4.5" fill="#F5A524"/><rect x="204" y="144" width="120" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><rect x="212" y="154.5" width="60.0" height="7" rx="3" fill="#22304A"/><rect x="204" y="176" width="120" height="28" rx="5" fill="#141E33" stroke="#1E2A40" stroke-width="1"/><rect x="212" y="186.5" width="60.0" height="7" rx="3" fill="#22304A"/><text x="194" y="296" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">02</text><text x="194" y="318" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">Tap Trades</text><text x="194" y="337" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">and Charges</text><rect x="386" y="1" width="140" height="262" rx="16" fill="#0F1829" stroke="#2A3750" stroke-width="1.5"/><rect x="440" y="9" width="32" height="5" rx="2.5" fill="#2A3750"/><text x="396" y="34" fill="#E9E6DF" font-size="10.5" font-weight="700" text-anchor="start" letter-spacing="0.01em">Trades &amp; Charges</text><path d="M508 30 v9 m-4 -4 l4 4 l4 -4 M501 43 h14" stroke="#E9E6DF" stroke-width="1.6" fill="none"/><circle cx="508" cy="36" r="13" fill="none" stroke="#F5A524" stroke-width="1.6"/><rect x="396" y="128" width="120" height="26" rx="5" fill="#141E33"/><rect x="404" y="136" width="50" height="7" rx="3" fill="#22304A"/><rect x="476" y="136" width="30" height="7" rx="3" fill="#22304A"/><rect x="396" y="162" width="120" height="26" rx="5" fill="#141E33"/><rect x="404" y="170" width="50" height="7" rx="3" fill="#22304A"/><rect x="476" y="170" width="30" height="7" rx="3" fill="#22304A"/><rect x="396" y="196" width="120" height="26" rx="5" fill="#141E33"/><rect x="404" y="204" width="50" height="7" rx="3" fill="#22304A"/><rect x="476" y="204" width="30" height="7" rx="3" fill="#22304A"/><rect x="400" y="58" width="116" height="42" rx="6" fill="#0A1220" stroke="#2A3750"/><rect x="404" y="62" width="108" height="34" rx="4" fill="#F5A524" fill-opacity="0.12" stroke="#F5A524" stroke-width="1.5"/><text x="411" y="76" fill="#E9E6DF" font-size="9.5" font-weight="700" text-anchor="start" letter-spacing="0.01em">Download Trades</text><text x="411" y="90" fill="#E9E6DF" font-size="9.5" font-weight="700" text-anchor="start" letter-spacing="0.01em">&amp; Charges</text><text x="386" y="296" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">03</text><text x="386" y="318" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">Tap the download</text><text x="386" y="337" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">icon, then</text><text x="386" y="356" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">Download Trades</text><text x="386" y="375" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">&amp; Charges</text><rect x="578" y="1" width="140" height="262" rx="16" fill="#0F1829" stroke="#2A3750" stroke-width="1.5"/><rect x="632" y="9" width="32" height="5" rx="2.5" fill="#2A3750"/><text x="588" y="34" fill="#E9E6DF" font-size="11.5" font-weight="700" text-anchor="start" letter-spacing="0.01em">Download</text><text x="588" y="58" fill="#8A94A6" font-size="10" font-weight="400" text-anchor="start" letter-spacing="0.01em">Select year</text><rect x="588" y="64" width="120" height="26" rx="5" fill="#141E33" stroke="#2A3750"/><text x="596" y="81" fill="#E9E6DF" font-size="11" font-weight="500" text-anchor="start" letter-spacing="0.01em">2025-26</text><path d="M692 74 l4 5 l4 -5" stroke="#8A94A6" stroke-width="1.5" fill="none"/><rect x="588" y="112" width="96.0" height="8" rx="3" fill="#22304A"/><rect x="588" y="130" width="72.0" height="8" rx="3" fill="#22304A"/><rect x="588" y="148" width="84.0" height="8" rx="3" fill="#22304A"/><rect x="588" y="212" width="120" height="30" rx="6" fill="#F5A524" fill-opacity="0.16" stroke="#F5A524" stroke-width="1.6"/><text x="648.0" y="231.0" fill="#E9E6DF" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="0.01em">Download</text><circle cx="694" cy="227.0" r="11" fill="#F5A524" fill-opacity="0.25"/><circle cx="694" cy="227.0" r="4.5" fill="#F5A524"/><text x="578" y="296" fill="#F5A524" font-size="13" font-weight="700" text-anchor="start" letter-spacing="0.06em">04</text><text x="578" y="318" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">Choose the year,</text><text x="578" y="337" fill="#E9E6DF" font-size="13" font-weight="500" text-anchor="start" letter-spacing="0.06em">tap Download</text></svg>`;