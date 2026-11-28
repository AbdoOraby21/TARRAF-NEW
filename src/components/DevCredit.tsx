import React from 'react';

const PORTFOLIO_URL = 'https://abdo-oraby.myftp.org';
const PORTFOLIO_LABEL = 'abdo-oraby.myftp.org';

/** Developer signature. English only, script typeface, always LTR. */
const DevCredit: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    dir="ltr"
    className={`flex flex-col items-center gap-1 text-center ${className}`}
    style={{ color: 'rgba(242, 232, 213, 0.55)', direction: 'ltr' }}
  >
    <span
      style={{
        fontFamily: '"Inter", sans-serif',
        fontSize: 10.5,
        letterSpacing: '0.32em',
        textTransform: 'uppercase',
        fontWeight: 500,
      }}
    >
      Designed &amp; Developed by
    </span>
    <a
      href={PORTFOLIO_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abdelrahman Oraby — portfolio"
      className="group inline-flex flex-col items-center"
    >
      <span
        className="text-[32px] sm:text-[38px]"
        style={{
          fontFamily: '"Great Vibes", "Playfair Display", cursive',
          lineHeight: 1.1,
          background: 'linear-gradient(90deg, var(--color-gold) 0%, var(--color-gold-light) 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          paddingInline: 6,
        }}
      >
        Abdelrahman Oraby
      </span>
      <span
        className="transition-opacity group-hover:opacity-70"
        style={{
          fontFamily: '"Playfair Display", serif',
          fontStyle: 'italic',
          fontSize: 13,
          letterSpacing: '0.04em',
          borderBottom: '1px solid var(--color-gold)',
          paddingBottom: 1,
        }}
      >
        {PORTFOLIO_LABEL}
      </span>
    </a>
  </div>
);

export default DevCredit;
