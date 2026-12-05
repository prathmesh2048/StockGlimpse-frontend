import React from "react";

const ProductDemo = ({ youtubeVideoId }) => {
    return (
        <section className="relative py-24 px-6 lg:px-10">
            <div className="max-w-6xl mx-auto">

                <div className="flex flex-col items-center text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-700/50 bg-[#0A0E1A]/50 backdrop-blur-sm text-[11px] font-semibold text-slate-400 mb-6 uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0052FF]" />
                        Product Demo
                    </div>

                    <p className="text-lg text-slate-400 max-w-xl">
                        Discover what your broker's P&L doesn't tell you.
                        See your trades through a completely different lens.
                    </p>
                </div>

                <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-[#0A0E1A] shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_20px_60px_-20px_rgba(0,82,255,0.15)]">

                    <iframe
                        className="absolute inset-0 w-full h-full"
                        src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?rel=0&playsinline=1`}
                        title="Tradeye - Trade Intelligence Platform Demo"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        loading="lazy"
                    />

                </div>
            </div>
        </section>
    );
};

export default ProductDemo;
