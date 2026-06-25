import { useState, useEffect } from 'react';
import { COPY } from './data';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Process from './components/Process';
import Gallery from './components/Gallery';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFab from './components/WhatsAppFab';

function RooflineDivider({ flip, tone = "rgba(201,164,92,0.45)" }: { flip?: boolean; tone?: string }) {
  return (
    <div className="h-10 w-full bg-[#FAF7F1]" style={{ transform: flip ? "scaleY(-1)" : "none" }}>
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-full block">
        <polyline
          points="0,32 220,32 300,4 380,32 600,32 680,4 760,32 1000,32 1080,4 1200,32"
          fill="none"
          stroke={tone}
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("ar");
  const t = COPY[lang as keyof typeof COPY];
  const [activeSection, setActiveSection] = useState("home");

  // Update document direction and language
  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  // Track active section for nav highlighting
  useEffect(() => {
    const sections = [
      "home",
      "services",
      "process",
      "projects",
      "gallery",
      "about",
      "contact",
    ];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const goTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div dir={t.dir} className="font-sans">
      <Nav t={t} lang={lang} setLang={setLang} activeSection={activeSection} />
      <Hero t={t} goTo={goTo} />
      <Stats t={t} />
      <Services t={t} />
      <RooflineDivider tone="rgba(201,164,92,0.25)" />
      <Process t={t} />
      <Gallery t={t} lang={lang} />
      <Projects t={t} lang={lang} />
      <About t={t} />
      <Contact t={t} lang={lang} />
      <Footer t={t} />
      <WhatsAppFab lang={lang} />
    </div>
  );
}
