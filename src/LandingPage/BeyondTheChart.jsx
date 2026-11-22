
import React from 'react';
import {
    BrainCircuit,
    ScanSearch,
    ChartNoAxesCombined
} from 'lucide-react';

const analysisFeatures = [
    {
        icon: BrainCircuit,
        title: "Every trade. Reconstructed and evaluated.",
        description: "Tradeye evaluates every entry against trends, momentum, volume, volatility, support and resistance, bringing market context back to each trade instead of judging it by profit or loss alone."
    },
    {
        icon: ScanSearch,
        title: "Understand the reasoning",
        description: "Every trade receives a score out of 100, with clear explanations of the factors behind its verdict. Understand what strengthened your entry, what worked against it, and why it received that score."
    },
    {
        icon: ChartNoAxesCombined,
        title: "Discover recurring patterns",
        description: "Uncover the setups that consistently work, the mistakes you repeatedly make, and the trading habits costing you money. Find out where your decisions perform best and where they need improvement."
    }
];

export default function BeyondTheChart() {
    return (
        <div className="w-full bg-[#020617] py-8 px-4">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-blue-500 font-mono text-xs tracking-widest uppercase mb-3 block">
                        Beyond the chart
                    </span>

                    <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight mb-3">
                        The journal writes itself and the reasoning comes with it.
                    </h2>

                    <div className="max-w-3xl mx-auto mt-10 text-left border-l-2 border-blue-500/70 pl-6 md:pl-8 relative">
                        
                        <p className="text-slate-300 text-base md:text-lg leading-8 italic tracking-[0.01em]">
                        <span className="text-blue-400 text-3xl font-serif leading-none">
                            “ &nbsp;
                        </span>
                            For Indian equity traders looking to uncover costly trading mistakes,
                            Tradeye is an automated trade forensics engine that transforms broker
                            tradebooks into evidence backed, market-context-aware trade reviews.
                            It reconstructs market conditions, grades every decision, explains
                            each verdict, and uncovers recurring patterns behind wins and losses,
                            without manual journaling.
                            <span className="text-blue-400 text-2xl font-serif not-italic ml-1">
                            &nbsp; ”
                            </span>
                        </p>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-slate-800/60">
                    {analysisFeatures.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={index}
                                className={`flex flex-col items-start ${index !== 0
                                    ? 'pt-8 md:pt-0 md:pl-8 lg:pl-10'
                                    : ''
                                    }`}
                            >
                                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-5 shadow-lg shadow-blue-500/5">
                                    <Icon className="w-6 h-6" />
                                </div>

                                <h3 className="text-white font-semibold text-lg mb-2">
                                    {item.title}
                                </h3>

                                <p className="text-slate-400 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}
