"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Heart, Sparkles, X } from "lucide-react";
import { SectionHeading, StarField } from "./Decorative";
import { interpolate } from "@/lib/content";
import type { LoveSiteContent } from "@/lib/types";

type FloatingLantern = { key: number; label: string };

export default function WishesSection({
  content,
  renderHeart,
  releasedWishes,
  onReleaseWish,
  onRemoveWish,
  onWishSound,
}: {
  content: LoveSiteContent;
  renderHeart: (id: string, className?: string) => ReactNode;
  releasedWishes: string[];
  onReleaseWish: (wish: string) => void;
  onRemoveWish: (index: number) => void;
  onWishSound: () => void;
}) {
  const [wishText, setWishText] = useState("");
  const [lanterns, setLanterns] = useState<FloatingLantern[]>([]);

  const submitWish = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = wishText.trim();
    const entry = trimmed || `A secret wish, kept safe in the stars ✨`;
    onReleaseWish(entry);
    setLanterns((prev) => [
      ...prev.slice(-2),
      { key: Date.now() + Math.floor(Math.random() * 1000), label: trimmed || "My quiet wish ✨" },
    ]);
    setWishText("");
    onWishSound();
  };

  return (
    <section className="section wishes-section" id="wishes">
      <div className="container">
        <SectionHeading
          numeral="V"
          title={interpolate(content.promisesHeading, content)}
          subtitle={interpolate(content.promisesSubheading, content)}
        />

        {content.promises.length > 0 && (
          <div className="promises-grid">
            {content.promises.map((p, index) => (
              <article key={p.id} className="promise-card-item">
                <div className="promise-card-top">
                  <span className="promise-card-num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="promise-card-year">{content.targetYear}</span>
                </div>
                <h3 className="promise-card-title">{interpolate(p.title, content)}</h3>
                <p className="promise-card-text">{interpolate(p.text, content)}</p>
                <span className="promise-card-heart" aria-hidden="true">
                  <Heart size={14} fill="currentColor" />
                </span>
              </article>
            ))}
          </div>
        )}

        <div className="wish-sky">
          <StarField count={56} />
          <div className="wish-lanterns-layer" aria-hidden="true">
            {lanterns.map((l) => (
              <div
                key={l.key}
                className="wish-lantern"
                onAnimationEnd={() => setLanterns((prev) => prev.filter((x) => x.key !== l.key))}
              >
                <span className="lantern-body" />
                <span className="lantern-glow" />
              </div>
            ))}
          </div>

          <div className="wish-sky-content">
            <p className="wish-kicker">A LITTLE NEW YEAR RITUAL</p>
            <h3 className="wish-title">{interpolate(content.wishHeading, content)}</h3>
            <p className="wish-subtitle">{interpolate(content.wishSubheading, content)}</p>

            <form className="wish-form" onSubmit={submitWish}>
              <textarea
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                rows={2}
                maxLength={180}
                placeholder="I wish for… (or leave blank to wish in silence)"
                aria-label={`Your wish for ${content.targetYear}`}
              />
              <button type="submit" className="btn btn-gold wish-submit-btn">
                <Sparkles size={17} />
                Release my wish into the sky
              </button>
            </form>

            {releasedWishes.length > 0 && (
              <div className="wish-released-area">
                <p className="wish-confirmation">“{interpolate(content.wishConfirmation, content)}”</p>
                <p className="wish-count-label">
                  Wishes twinkling in your sky · {releasedWishes.length}
                </p>
                <div className="wish-chips">
                  {releasedWishes.map((w, i) => (
                    <span key={`${i}-${w.slice(0, 10)}`} className="wish-chip">
                      <span className="wish-chip-star">✦</span>
                      <span>{w}</span>
                      <button
                        type="button"
                        className="wish-chip-remove"
                        onClick={() => onRemoveWish(i)}
                        aria-label="Remove this wish"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {renderHeart("wish-heart", "pos-wish-heart")}
      </div>
    </section>
  );
}
