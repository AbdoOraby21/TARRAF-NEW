import { useState } from 'react';
import type { CopyType } from '../data';
import { GALLERY_ITEMS } from '../data';
import Reveal from './Reveal';

function Lightbox({
  item,
  lang,
  onClose,
  onPrev,
  onNext,
}: {
  item: (typeof GALLERY_ITEMS)[0];
  lang: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 lightbox-overlay animate-fadeIn"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 end-6 text-white/80 hover:text-white transition-colors z-10 p-2"
        aria-label="Close"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute start-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-black/30 hover:bg-black/50 p-3 rounded-full transition-all z-10"
        aria-label="Previous"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute end-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-black/30 hover:bg-black/50 p-3 rounded-full transition-all z-10"
        aria-label="Next"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div
        className="max-w-4xl max-h-[85vh] mx-4 animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.title[lang as keyof typeof item.title]}
          className="w-full h-auto max-h-[80vh] object-contain rounded-sm"
        />
        <p className="text-center text-white/70 text-sm mt-4 font-medium">
          {item.title[lang as keyof typeof item.title]}
        </p>
      </div>
    </div>
  );
}

export default function Gallery({ t, lang }: { t: CopyType; lang: string }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prevItem = () =>
    setLightboxIdx((prev) =>
      prev !== null ? (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length : null
    );
  const nextItem = () =>
    setLightboxIdx((prev) =>
      prev !== null ? (prev + 1) % GALLERY_ITEMS.length : null
    );

  return (
    <>
      <section id="gallery" className="bg-[#FAF7F1] py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-xs tracking-[0.3em] text-[#C9A45C] uppercase font-medium">
              {t.galleryEyebrow}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-5 text-[#0F2E20]">
              {t.galleryTitle}
            </h2>
            <p className="text-[#1A1A1A]/55 text-lg">{t.gallerySub}</p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {GALLERY_ITEMS.map((item, i) => (
              <Reveal key={item.id} delay={(i % 4) * 80}>
                <button
                  onClick={() => openLightbox(i)}
                  className={`relative overflow-hidden group cursor-pointer outline-none focus:ring-2 focus:ring-[#C9A45C] w-full ${
                    i === 0 || i === 5
                      ? "md:col-span-1 md:row-span-1 aspect-square"
                      : "aspect-square"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.title[lang as keyof typeof item.title]}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 inset-x-0 p-3 md:p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white text-xs md:text-sm font-medium">
                      {item.title[lang as keyof typeof item.title]}
                    </p>
                  </div>
                  <div className="absolute top-3 end-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <Lightbox
          item={GALLERY_ITEMS[lightboxIdx]}
          lang={lang}
          onClose={closeLightbox}
          onPrev={prevItem}
          onNext={nextItem}
        />
      )}
    </>
  );
}
