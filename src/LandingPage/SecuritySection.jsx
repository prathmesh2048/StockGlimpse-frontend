
import React from "react";
import {
  UploadCloud,
  FileCheck2,
  ShieldCheck,
  Trash2
} from "lucide-react";

const securityFeatures = [
  {
    icon: UploadCloud,
    title: "No broker credentials",
    description:
      "We never ask for your broker password or API keys. You export your tradebook yourself."
  },
  {
    icon: FileCheck2,
    title: "You choose what to share",
    description:
      "Tradeye analyzes the tradebook you upload. No automatic broker access."
  },
  {
    icon: ShieldCheck,
    title: "Encrypted in transit",
    description:
      "Your uploads are protected in transit using TLS."
  },
  {
    icon: Trash2,
    title: "Your data, your control",
    description:
      "You can request deletion of your uploaded data through our contact form."
  }
];

export default function SecuritySection() {
  return (
    <section className="w-full bg-[#020617] text-white py-24 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-12 gap-12 md:gap-20">

          <div className="md:col-span-5">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-blue-500">
              Your data. Your control.
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl leading-[1.1] font-semibold tracking-[-0.045em]">
              Your broker stays yours.
              <span className="text-slate-500"> We only need your tradebook.</span>
            </h2>

            <p className="mt-6 text-[15px] leading-7 text-slate-400 max-w-md">
              No broker login. No API connection. You decide which tradebook
              to share with Tradeye.
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="grid sm:grid-cols-2 border-t border-slate-800/70">
              {securityFeatures.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`py-7 ${
                      index % 2 === 0
                        ? "sm:pr-8 sm:border-r border-slate-800/70"
                        : "sm:pl-8"
                    } ${
                      index < 2 ? "border-b border-slate-800/70" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Icon
                        size={19}
                        strokeWidth={1.7}
                        className="text-blue-400"
                      />

                      <h3 className="font-semibold text-[15px] text-white">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-6 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
