import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import PrecisionGridBackground from './TopologyBackground.jsx';

const faqs = [
    {
        q: "What is Tradeye, and how does its automatic trading journal work?",
        a: "Tradeye is a trading journal that writes itself. Upload your broker's tradebook CSV, and it plots your trades on charts, scores them, explains each verdict, and finds recurring trading patterns. No manual input required"
    },
    {

        q: "What can Tradeye tell me beyond my profit and loss?",
        a: "Profit and loss tell you the outcome. Tradeye looks at the trade itself, using technical and market conditions to explain its score and verdict. Across your trades, it finds recurring patterns in your entries and exits, without you having to write notes or tag anything."

    },
    {
        q: "Can Tradeye find my trading mistakes without manual journaling?",
        a: "Yes. Tradeye looks for recurring patterns using your trade history and technical and market conditions. You don't need to write explanations or categorize each trade. It assesses what the data shows, without guessing your emotions or why you chose to trade."
    },
    {
        q: "How does Tradeye score trades and explain its verdicts?",
        a: "Every trade is scored out of 100 using five factors: trend, momentum, volume, support and resistance placement, and entry candle pattern. You also get the reasoning behind the score and a verdict, so you can understand the assessment rather than just look at a number."
    },
    {
        q: "Which brokers does Tradeye support, and can I analyze F&O or options?",
        a: "Tradeye currently supports tradebook CSVs from Zerodha, Groww, and Angel One. It works with equity and stock trades only, not F&O or options. More brokers are being added based on demand."
    },
    {
        q: "Where does Tradeye get the market data for my trade charts?",
        a: "Charts use historical OHLC data, meaning the open, high, low, and close prices for the stock you traded. Your buys and sells are plotted against actual market candles, giving you context around your entries and exits."
    },
    {
        q: "Do I need to connect my broker account, and can I delete my data?",
        a: "No broker connection is needed. You export your tradebook CSV and upload it yourself. Tradeye never asks for your broker password or API keys, and nothing is pulled from your account automatically. You can delete your uploaded data at any time with one click."
    },
    {
        q: "Is Tradeye free, and how much does the paid plan cost?",
        a: "The free plan includes 10 trades, with no card required with every feature enabled. The paid plan is currently available at a launch price of ₹99 per month for unlimited trades, unlimited entries, and full access to AI scoring and analytics."
    }
];

function FaqItem({ item, isOpen, onClick }) {
    return (
        <div className="border-b border-slate-800">
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between gap-4 py-6 text-left group"
            >
                <span className="text-white font-medium text-base md:text-lg group-hover:text-blue-400 transition-colors">
                    {item.q}
                </span>
                <Plus
                    size={20}
                    className={`flex-shrink-0 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-45 text-blue-400' : ''}`}
                />
            </button>
            <div
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <p className="text-slate-400 text-sm leading-relaxed pb-6 pr-8">
                        {item.a}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="w-full bg-[#020617] py-24 px-4 relative overflow-hidden">
            <PrecisionGridBackground />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-900/10 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="max-w-3xl mx-auto relative z-10">
                <div className="text-center mb-14">
                    <span className="text-blue-500 font-mono text-sm tracking-widest uppercase mb-3 block">
                        FAQ
                    </span>
                    <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight mb-3">
                        Questions traders actually ask
                    </h2>
                    <p className="text-slate-400 text-base">
                        Still unsure? Here's everything you need to know before uploading your first CSV.
                    </p>
                </div>

                <div>
                    {faqs.map((item, idx) => (
                        <FaqItem
                            key={idx}
                            item={item}
                            isOpen={openIndex === idx}
                            onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}