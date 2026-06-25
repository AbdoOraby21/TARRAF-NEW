import { useState, useEffect } from 'react';
import type { CopyType } from '../data';
import { LOGO_SRC, COPY } from '../data';

export default function Nav({
  t,
  lang,
  setLang,
  activeSection,
}: {
  t: CopyType;
  lang: string;
  setLang: (l: string) => void;
  activeSection: string;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const links: [string, string][] = [
    ["home", t.nav.home],
    ["services", t.nav.services],
    ["process", t.nav.process],
    ["projects", t.nav.projects],
    ["gallery", t.nav.gallery],
    ["about", t.nav.about],
    ["contact", t.nav.contact],
  ];

  const goTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0F2E20]/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <button
          onClick={() => goTo("home")}
          className="flex items-center gap-3 rounded-sm outline-none focus:ring-2 focus:ring-[#C9A45C] focus:ring-offset-2 focus:ring-offset-[#0F2E20]"
          aria-label="Home"
        >
          <img
            src={LOGO_SRC}
            alt="Ahmed Tarraf Logo"
            className="h-11 w-11 object-cover rounded-full border border-[#C9A45C]/40"
          />
          <span className="font-serif text-[#F2E8D5] text-lg tracking-wide hidden sm:block">
            TARRAF
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(([id, label]) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              className={`text-[14px] tracking-wide transition-all duration-300 rounded-sm outline-none focus:ring-2 focus:ring-[#C9A45C] relative pb-1 ${
                activeSection === id
                  ? "text-[#DDBE7E]"
                  : "text-[#F2E8D5]/75 hover:text-[#DDBE7E]"
              }`}
            >
              {label}
              {activeSection === id && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#C9A45C] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="text-xs tracking-[0.2em] border border-[#C9A45C]/50 text-[#DDBE7E] px-3.5 py-1.5 hover:bg-[#C9A45C] hover:text-[#0F2E20] transition-all duration-300 outline-none focus:ring-2 focus:ring-[#C9A45C]"
          >
            {COPY[lang as keyof typeof COPY].langSwitch}
          </button>

          <button
            className="lg:hidden text-[#F2E8D5] p-2 outline-none focus:ring-2 focus:ring-[#C9A45C] rounded"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#0F2E20]/98 backdrop-blur-md border-t border-[#C9A45C]/15 px-6 py-6 flex flex-col gap-4">
          {links.map(([id, label]) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              className={`text-start py-2 text-base transition-colors outline-none focus:ring-2 focus:ring-[#C9A45C] rounded px-2 ${
                activeSection === id
                  ? "text-[#DDBE7E] bg-[#C9A45C]/10"
                  : "text-[#F2E8D5]/80 hover:text-[#DDBE7E]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
