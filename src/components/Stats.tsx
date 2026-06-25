import { useRef, useState, useEffect } from 'react';
import type { CopyType } from '../data';
import Reveal from './Reveal';

function AnimatedNumber({ target, suffix = "" }: { target: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayed, setDisplayed] = useState("0");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const numericPart = parseInt(target.replace(/[^0-9]/g, ""), 10);
    if (isNaN(numericPart)) {
      setDisplayed(target);
      return;
    }
    const prefix = target.startsWith("+") ? "+" : "";
    const hasSuffix = target.endsWith("+") ? "+" : target.endsWith("%") ? "%" : "";
    const duration = 1500;
    const steps = 40;
    const stepTime = duration / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(numericPart * eased);
      setDisplayed(`${prefix}${current}${hasSuffix}`);
      if (step >= steps) {
        clearInterval(interval);
        setDisplayed(target);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [started, target]);

  return <span ref={ref}>{displayed}{suffix}</span>;
}

export default function Stats({ t }: { t: CopyType }) {
  return (
    <section className="bg-[#0F2E20] py-16 border-t border-b border-[#C9A45C]/10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {t.stats.map((s, i) => (
          <Reveal key={i} delay={i * 120}>
            <div className="group">
              <div className="font-serif text-[#DDBE7E] text-4xl md:text-5xl mb-2 transition-transform group-hover:scale-110 duration-300">
                <AnimatedNumber target={s.n} />
              </div>
              <div className="text-[#F2E8D5]/60 text-sm tracking-wide">{s.l}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
