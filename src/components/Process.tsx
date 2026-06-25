import type { CopyType } from '../data';
import Reveal from './Reveal';

export default function Process({ t }: { t: CopyType }) {
  return (
    <section id="process" className="py-28 px-6 bg-[#0F2E20]">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-xs tracking-[0.3em] text-[#C9A45C] uppercase font-medium">
            {t.processEyebrow}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 text-[#F2E8D5]">
            {t.processTitle}
          </h2>
        </Reveal>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute top-0 bottom-0 start-[27px] md:start-1/2 w-px bg-gradient-to-b from-[#C9A45C]/40 via-[#C9A45C]/20 to-[#C9A45C]/40 md:-translate-x-1/2" />

          <div className="flex flex-col gap-16">
            {t.process.map((step, i) => {
              const leftSide = i % 2 === 0;
              return (
                <Reveal key={i} delay={i * 150}>
                  <div
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      leftSide ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Circle */}
                    <div className="flex-shrink-0 w-14 flex justify-center relative z-10">
                      <div className="w-14 h-14 rounded-full bg-[#0F2E20] border-2 border-[#C9A45C] flex items-center justify-center shadow-[0_0_20px_rgba(201,164,92,0.15)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,164,92,0.3)] hover:scale-110">
                        <span className="font-serif text-[#DDBE7E] text-lg font-semibold">
                          {i + 1}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div
                      className={`flex-1 ${
                        leftSide ? "md:pe-16 md:text-end" : "md:ps-16"
                      }`}
                    >
                      <h3 className="font-serif text-2xl mb-3 text-[#F2E8D5]">
                        {step.t}
                      </h3>
                      <p className="text-[#F2E8D5]/55 leading-relaxed text-sm max-w-md md:inline-block">
                        {step.d}
                      </p>
                    </div>

                    {/* Spacer for opposite side on desktop */}
                    <div className="hidden md:block flex-1" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
