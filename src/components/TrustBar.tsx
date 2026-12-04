import React from 'react';
import { Layers, ShieldCheck, Briefcase, Globe } from 'lucide-react';

const trustPillars = [
  {
    step: '01 / RANGE',
    icon: Layers,
    title: '100% Cotton Collections',
    subtitle: 'Calibrated 400 & 500 GSM',
    description:
      'Pure ring-spun & combed natural cotton towels, luxury satin dobby borders, and high-frequency hospitality linens.',
    highlight: 'Natural Long-Staple Fibers',
  },
  {
    step: '02 / STANDARDS',
    icon: ShieldCheck,
    title: 'Documented Quality Protocols',
    subtitle: '±3% GSM Precision Audit',
    description:
      'Rigorous electronic scale weight verification, double-needle lockstitched hem durability, and Azo-free reactive dye fastness.',
    highlight: 'Rigorous Batch Inspection',
  },
  {
    step: '03 / SOURCING',
    icon: Briefcase,
    title: 'Direct B2B Supply Desk',
    subtitle: 'Wholesale & Private Label',
    description:
      'Structured for international commercial distributors, institutional hotel procurement, bespoke packaging, and courier samples.',
    highlight: 'Sample Dispatch & Custom Specs',
  },
  {
    step: '04 / LOGISTICS',
    icon: Globe,
    title: 'Export Shipping & Incoterms',
    subtitle: 'FCL & LCL Ocean Freight',
    description:
      'End-to-end container logistics, Bills of Lading, COO, and commercial documentation from Nhava Sheva (JNPT) & Mundra ports.',
    highlight: 'FOB & CIF International Trade',
  },
];

export default function TrustBar() {
  return (
    <section className="bg-[#0C0D0C] border-y border-[#C5A265]/20 py-10 sm:py-14 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#2C2E2C]">
          {trustPillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col justify-between lg:px-7 first:lg:pl-0 last:lg:pr-0 space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#C5A265]">
                      {item.step}
                    </span>
                    <div className="w-8 h-8 rounded-sm bg-[#161716] border border-[#C5A265]/30 flex items-center justify-center text-[#C5A265]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-serif text-base sm:text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-[11px] font-semibold text-[#C5A265] tracking-wide mt-0.5">
                    {item.subtitle}
                  </p>

                  <p className="text-xs text-[#9E9E9E] mt-2.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#222422] flex items-center gap-2 text-[10px] font-semibold tracking-wider uppercase text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A265] shadow-[0_0_6px_#C5A265]" />
                  <span>{item.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}