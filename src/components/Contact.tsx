import type { CopyType } from '../data';
import { WHATSAPP_NUMBER, PHONE_NUMBERS } from '../data';
import Reveal from './Reveal';

export default function Contact({ t, lang }: { t: CopyType; lang: string }) {
  const whatsappMessage =
    lang === "ar"
      ? "مرحباً، جاهز أبدأ تشطيب بيتي وعايز استفسر عن الخدمات والأسعار"
      : "Hello, I'm ready to start finishing my home and would like to inquire about services and prices";

  return (
    <section id="contact" className="bg-[#0F2E20] py-28 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="none">
          <polyline
            points="0,350 200,350 300,200 400,350 600,350 700,200 800,350"
            fill="none"
            stroke="#C9A45C"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <Reveal>
          <span className="text-xs tracking-[0.3em] text-[#C9A45C] uppercase font-medium">
            {t.contactEyebrow}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-5 text-[#F2E8D5]">
            {t.contactTitle}
          </h2>
          <p className="text-[#F2E8D5]/55 mb-12 text-lg">{t.contactSub}</p>
        </Reveal>

        <Reveal delay={150}>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-12 py-5 text-lg font-semibold hover:bg-[#20bd5a] transition-all duration-300 rounded-xl shadow-[0_8px_30px_rgba(37,211,102,0.3)] hover:shadow-[0_12px_40px_rgba(37,211,102,0.4)] hover:-translate-y-1 animate-pulse-gold"
          >
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {t.contactWhatsapp}
          </a>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-14 flex flex-wrap justify-center gap-8 text-[#F2E8D5]/70">
            {PHONE_NUMBERS.map((phone, i) => (
              <a
                key={i}
                href={`tel:${phone}`}
                className="flex items-center gap-2.5 hover:text-[#DDBE7E] transition-colors group"
              >
                <div className="w-10 h-10 rounded-full border border-[#C9A45C]/30 flex items-center justify-center group-hover:border-[#C9A45C] group-hover:bg-[#C9A45C]/10 transition-all">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="text-sm tracking-wide">{phone}</span>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={350}>
          <p className="text-[#F2E8D5]/35 text-sm mt-10">{t.formNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
