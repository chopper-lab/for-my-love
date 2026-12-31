"use client";

import { useId, type ReactNode } from "react";
import { Heart } from "lucide-react";

export function BotanicalSprig({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`botanical-sprig ${className}`}
      viewBox="0 0 140 180"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M70 172 C68 125 74 78 62 14"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M68 136 C46 130 30 114 32 98 C48 100 62 114 68 136 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M71 118 C94 110 108 94 105 79 C90 83 76 98 71 118 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M71 96 C49 88 37 72 40 58 C54 61 67 76 71 96 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M69 76 C89 66 99 52 95 38 C82 43 72 58 69 76 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M66 52 C50 43 45 30 49 20 C60 24 66 36 66 52 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M63 26 C72 18 73 10 67 5 C61 9 60 18 63 26 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="91" cy="126" r="4" fill="currentColor" fillOpacity="0.5" />
      <circle cx="39" cy="114" r="3.5" fill="currentColor" fillOpacity="0.5" />
      <circle cx="88" cy="64" r="3.2" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

export function WaxSealSvg({
  size = 88,
  label = "♥",
  className = "",
}: {
  size?: number;
  label?: string;
  className?: string;
}) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg
      className={`wax-seal-svg ${className}`}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`wax-${rawId}`} cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#C64D42" />
          <stop offset="55%" stopColor="#9E352C" />
          <stop offset="100%" stopColor="#6E1E19" />
        </radialGradient>
        <radialGradient id={`wax-inner-${rawId}`} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#B54137" />
          <stop offset="100%" stopColor="#7E261F" />
        </radialGradient>
      </defs>
      <path
        d="M60 9 C75 7 92 14 102 27 C113 41 114 61 108 77 C102 95 88 107 70 110 C51 113 31 108 19 94 C7 80 6 60 11 43 C16 25 36 11 60 9 Z"
        fill={`url(#wax-${rawId})`}
      />
      <circle cx="60" cy="60" r="40" fill={`url(#wax-inner-${rawId})`} stroke="#E08679" strokeOpacity="0.35" strokeWidth="2" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#5D1612" strokeOpacity="0.45" strokeWidth="1.5" />
      <text
        x="60"
        y={label.length > 2 ? "67" : "72"}
        textAnchor="middle"
        fill="#F6D7CF"
        fontFamily="Georgia, serif"
        fontSize={label.length > 2 ? "20" : "36"}
        fontWeight="bold"
      >
        {label}
      </text>
    </svg>
  );
}

export function RotatingStamp({ text = "HAPPY NEW YEAR • FOREVER US • " }: { text?: string }) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div className="rotating-stamp" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="rotating-stamp-ring">
        <defs>
          <path id={`circle-${rawId}`} d="M 60, 60 m -45, 0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0" />
        </defs>
        <circle cx="60" cy="60" r="56" fill="#FAF5EC" stroke="#C48B45" strokeWidth="1.2" />
        <circle cx="60" cy="60" r="32" fill="none" stroke="#C48B45" strokeWidth="1" strokeDasharray="3 3" />
        <text fill="#8F322A" fontSize="10.5" letterSpacing="1.6" fontFamily="var(--font-ui), sans-serif" fontWeight="700">
          <textPath href={`#circle-${rawId}`}>{text}</textPath>
        </text>
      </svg>
      <Heart className="rotating-stamp-heart" size={22} fill="#9E3B32" stroke="#9E3B32" />
    </div>
  );
}

function seeded(index: number, salt: number): number {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function StarField({ count = 44 }: { count?: number }) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    const left = seeded(i, 1) * 100;
    const top = seeded(i, 2) * 100;
    const delay = seeded(i, 3) * 6;
    const duration = 2.8 + seeded(i, 4) * 4;
    const size = 1.5 + seeded(i, 5) * 2.5;
    stars.push(
      <span
        key={i}
        className="star-dot"
        style={{
          left: `${left.toFixed(2)}%`,
          top: `${top.toFixed(2)}%`,
          animationDelay: `${delay.toFixed(2)}s`,
          animationDuration: `${duration.toFixed(2)}s`,
          width: `${size.toFixed(1)}px`,
          height: `${size.toFixed(1)}px`,
        }}
      />
    );
  }
  return (
    <div className="star-field" aria-hidden="true">
      {stars}
    </div>
  );
}

export function HiddenHeart({
  id,
  found,
  onFind,
  className = "",
}: {
  id: string;
  found: boolean;
  onFind: (id: string) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`hidden-heart ${found ? "is-found" : ""} ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        onFind(id);
      }}
      aria-label={found ? "Found hidden heart" : "A little hidden heart"}
      title={found ? "You found this heart ♥" : undefined}
    >
      <Heart size={found ? 20 : 17} fill={found ? "currentColor" : "none"} strokeWidth={1.8} />
    </button>
  );
}

export function SectionHeading({
  numeral,
  title,
  subtitle,
  dark = false,
  action,
}: {
  numeral: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className={`section-heading ${dark ? "section-heading-dark" : ""}`}>
      <div className="section-heading-meta">
        <span className="section-rule" />
        <span className="section-numeral">{numeral}</span>
        <span className="section-star">✦</span>
        <span className="section-rule" />
      </div>
      <h2 className="section-title">{title}</h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
      {action ? <div className="section-heading-action">{action}</div> : null}
    </div>
  );
}
