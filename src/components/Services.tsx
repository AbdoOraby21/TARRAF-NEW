import type { CopyType } from '../data';
import Reveal from './Reveal';
import { getServiceIcon } from './ServiceIcons';

export default function Services({ t }: { t: CopyType }) {
  return (
    <section id="services" className="bg-[#FAF7F1] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs tracking-[0.3em] text-[#C9A45C] uppercase font-medium">
            {t.servicesEyebrow}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-5 text-[#0F2E20]">
            {t.servicesTitle}
          </h2>
          <p className="text-[#1A1A1A]/55 leading-relaxed text-lg">{t.servicesSub}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-[#0F2E20]/8 rounded-sm overflow-hidden">
          {t.services.map((s, i) => (
            <Reveal
              key={i}
              delay={(i % 3) * 120}
              className="bg-[#FAF7F1] p-10 group hover:bg-[#0F2E20] transition-all duration-500 cursor-default"
            >
              <div className="mb-6 text-[#C9A45C] group-hover:text-[#DDBE7E] transition-colors duration-500 group-hover:scale-110 transform">
                {getServiceIcon(s.icon, "w-10 h-10")}
              </div>
              <h3 className="font-serif text-xl mb-3 text-[#0F2E20] group-hover:text-[#F2E8D5] transition-colors duration-500">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#1A1A1A]/50 group-hover:text-[#F2E8D5]/60 transition-colors duration-500">
                {s.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
