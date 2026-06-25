import type { CopyType } from '../data';
import { LOGO_SRC } from '../data';
import Reveal from './Reveal';

export default function About({ t }: { t: CopyType }) {
  return (
    <section id="about" className="py-28 px-6 bg-[#FAF7F1]">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <span className="text-xs tracking-[0.3em] text-[#C9A45C] uppercase font-medium">
            {t.aboutEyebrow}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-7 text-[#0F2E20]">
            {t.aboutTitle}
          </h2>
          <p className="text-[#1A1A1A]/60 leading-relaxed mb-9 text-lg">
            {t.aboutBody}
          </p>
          <ul className="flex flex-col gap-5">
            {t.aboutPoints.map((pt, i) => (
              <li
                key={i}
                className="flex items-start gap-4 text-[#1A1A1A]/80 text-[15px]"
              >
                <span className="mt-2 w-2 h-2 rounded-full bg-[#C9A45C] flex-shrink-0" />
                {pt}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={200}>
          <div className="relative aspect-square max-w-md mx-auto">
            {/* Decorative frame */}
            <div
              className="absolute inset-0 border border-[#C9A45C]/30"
              style={{ transform: "translate(16px, 16px)" }}
            />
            <div
              className="absolute inset-0 border border-[#C9A45C]/15"
              style={{ transform: "translate(32px, 32px)" }}
            />
            {/* Main content */}
            <div className="relative w-full h-full bg-gradient-to-br from-[#1B4A33] to-[#0A2018] flex flex-col items-center justify-center overflow-hidden">
              {/* Background pattern */}
              <svg
                className="absolute inset-0 w-full h-full opacity-[0.06]"
                viewBox="0 0 400 400"
                preserveAspectRatio="none"
              >
                <polyline
                  points="0,300 100,300 150,200 200,300 350,300 400,200"
                  fill="none"
                  stroke="#C9A45C"
                  strokeWidth="2"
                />
                <polyline
                  points="0,350 100,350 150,250 200,350 350,350 400,250"
                  fill="none"
                  stroke="#C9A45C"
                  strokeWidth="1"
                />
              </svg>

              <img
                src={LOGO_SRC}
                alt="Ahmed Tarraf"
                className="w-36 h-36 object-cover rounded-full border-2 border-[#C9A45C]/40 mb-6 shadow-lg"
              />
              <p className="font-serif text-[#F2E8D5] text-2xl mb-1">
                م. أحمد طراف
              </p>
              <p className="text-[#DDBE7E] text-sm tracking-wide">
                التصميم الداخلي
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
