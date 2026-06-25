import type { CopyType } from '../data';
import { PROJECTS } from '../data';
import Reveal from './Reveal';

export default function Projects({ t, lang }: { t: CopyType; lang: string }) {
  return (
    <section id="projects" className="bg-[#0F2E20] py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs tracking-[0.3em] text-[#C9A45C] uppercase font-medium">
            {t.projectsEyebrow}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-5 text-[#F2E8D5]">
            {t.projectsTitle}
          </h2>
          <p className="text-[#F2E8D5]/55 text-lg">{t.projectsSub}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 120}>
              <div className="group relative w-full aspect-[4/5] overflow-hidden cursor-pointer">
                {/* Background image */}
                <img
                  src={p.img}
                  alt={p.area[lang as keyof typeof p.area]}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 group-hover:from-black/90 group-hover:via-black/40 transition-all duration-500" />

                {/* Project number */}
                <div className="absolute top-5 start-5 w-10 h-10 border border-[#C9A45C]/40 flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity">
                  <span className="font-serif text-[#DDBE7E] text-sm">
                    {String(p.id).padStart(2, "0")}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 inset-x-0 p-6 md:p-7">
                  <p className="text-[#DDBE7E] text-xs tracking-wider mb-2 uppercase">
                    {p.type[lang as keyof typeof p.type]}
                  </p>
                  <h3 className="font-serif text-[#F2E8D5] text-xl md:text-2xl mb-4">
                    {p.area[lang as keyof typeof p.area]}
                  </h3>
                  <span className="inline-flex items-center gap-2 text-[#F2E8D5]/0 group-hover:text-[#F2E8D5]/85 text-xs tracking-wide transition-all duration-500 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100">
                    {t.viewProject}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      {lang === "ar" ? (
                        <path d="M19 12H5m0 0l7 7m-7-7l7-7" />
                      ) : (
                        <path d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                      )}
                    </svg>
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
