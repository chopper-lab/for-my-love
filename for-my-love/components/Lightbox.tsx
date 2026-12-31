"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  src: string;
  caption: string;
  sub?: string;
}

export default function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const current = items[index];
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const latestRef = useRef({ index, length: items.length, onClose, onNavigate });

  useEffect(() => {
    latestRef.current = { index, length: items.length, onClose, onNavigate };
  }, [index, items.length, onClose, onNavigate]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const { index: idx, length, onClose: close, onNavigate: navigate } = latestRef.current;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
      if (e.key === "ArrowRight" && length > 1) navigate((idx + 1) % length);
      if (e.key === "ArrowLeft" && length > 1) navigate((idx - 1 + length) % length);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!current) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || "Photo viewer"}
      onClick={onClose}
    >
      <div className="lightbox-shell" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-topbar">
          <span className="lightbox-counter">
            {index + 1} / {items.length}
          </span>
          <button ref={closeBtnRef} type="button" className="icon-btn lightbox-close" onClick={onClose} aria-label="Close photo viewer">
            <X size={22} />
          </button>
        </div>

        <div className="lightbox-stage">
          {items.length > 1 && (
            <button
              type="button"
              className="icon-btn lightbox-nav lightbox-prev"
              onClick={() => onNavigate((index - 1 + items.length) % items.length)}
              aria-label="Previous photo"
            >
              <ChevronLeft size={26} />
            </button>
          )}

          <div className="lightbox-image-wrap">
            <Image
              key={current.src}
              src={current.src}
              alt={current.caption || "Photo of us"}
              width={1400}
              height={1000}
              unoptimized
              className="lightbox-image"
            />
          </div>

          {items.length > 1 && (
            <button
              type="button"
              className="icon-btn lightbox-nav lightbox-next"
              onClick={() => onNavigate((index + 1) % items.length)}
              aria-label="Next photo"
            >
              <ChevronRight size={26} />
            </button>
          )}
        </div>

        <div className="lightbox-caption">
          {current.caption && <p className="lightbox-hand">{current.caption}</p>}
          {current.sub && <p className="lightbox-sub">{current.sub}</p>}
          {items.length > 1 && <span className="lightbox-hint">Use ← → keys to flip through</span>}
        </div>
      </div>
    </div>
  );
}
