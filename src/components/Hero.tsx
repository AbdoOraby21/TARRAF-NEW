import type { CopyType } from '../data';
import { WHATSAPP_NUMBER } from '../data';
import Reveal from './Reveal';

export default function Hero({
  t,
  goTo,
}: {
  t: CopyType;
  goTo: (id: string) => void;
}) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 120% 80% at 50% -10%, #1B4A33 0%, #0F2E20 45%, #0A2018 100%)",
      }}
    >
      {/* Background decorative elements */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.05]"
        preserveAspectRatio="none"
        viewBox="0 0 1200 800"
      >
        <polyline
          points="-50,650 250,650 350,500 450,650 750,650 850,500 950,650 1250,650"
          fill="none"
          stroke="#C9A45C"
          strokeWidth="1.5"
        />
        <line x1="0" y1="780" x2="1200" y2="780" stroke="#C9A45C" strokeWidth="1" />
        {/* Extra decorative lines */}
        <polyline
          points="-50,200 300,200 400,100 500,200 800,200 900,100 1000,200 1250,200"
          fill="none"
          stroke="#C9A45C"
          strokeWidth="0.5"
          opacity="0.5"
        />
      </svg>

      {/* Floating geometric elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-[#C9A45C]/10 rotate-45 animate-float" />
      <div
        className="absolute bottom-40 right-16 w-20 h-20 border border-[#C9A45C]/8 rotate-12 animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-28 pb-20">
        <Reveal>
          <span className="inline-block text-[12px] tracking-[0.3em] text-[#DDBE7E] border border-[#C9A45C]/40 px-6 py-2.5 mb-10 uppercase">
            {t.badge}
          </span>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="font-serif text-[#F2E8D5] leading-[1.1] mb-7 text-4xl md:text-6xl lg:text-7xl xl:text-8xl">
            {t.heroTitle1}
            <br />
            <span className="text-gradient-gold">{t.heroTitle2}</span>
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="text-[#F2E8D5]/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            {t.heroSub}
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "مرحباً، أريد الاستفسار عن خدمات التشطيب"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-[#C9A45C] text-[#0F2E20] px-10 py-4 text-[15px] tracking-wide font-semibold hover:bg-[#DDBE7E] transition-all duration-300 outline-none focus:ring-2 focus:ring-[#C9A45C] focus:ring-offset-2 focus:ring-offset-[#0F2E20] inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {t.heroCta}
            </a>
            <button
              onClick={() => goTo("projects")}
              className="text-[#F2E8D5] px-10 py-4 text-[15px] tracking-wide border border-[#F2E8D5]/25 hover:border-[#C9A45C] hover:text-[#DDBE7E] transition-all duration-300 outline-none focus:ring-2 focus:ring-[#C9A45C]"
            >
              {t.heroCta2}
            </button>
          </div>
        </Reveal>

        {/* Scroll indicator */}
        <Reveal delay={600}>
          <div className="mt-16 flex justify-center">
            <button
              onClick={() => goTo("services")}
              className="text-[#C9A45C]/50 hover:text-[#C9A45C] transition-colors animate-bounce"
              aria-label="Scroll down"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
          </div>
        </Reveal>
      </div>

      {/* Bottom roofline divider */}
      <div className="absolute bottom-0 inset-x-0 h-10">
        <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-full block">
          <polyline
            points="0,32 220,32 300,4 380,32 600,32 680,4 760,32 1000,32 1080,4 1200,32"
            fill="none"
            stroke="#C9A45C"
            strokeWidth="1"
            opacity="0.45"
          />
        </svg>
      </div>
    </section>
  );
}
