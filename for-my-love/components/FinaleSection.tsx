"use client";

import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { StarField } from "./Decorative";
import { interpolate } from "@/lib/content";
import type { LoveSiteContent } from "@/lib/types";

export default function FinaleSection({
  content,
  onFireworks,
  heartsFound,
  totalHearts,
  onHeartsBadgeClick,
}: {
  content: LoveSiteContent;
  onFireworks: () => void;
  heartsFound: number;
  totalHearts: number;
  onHeartsBadgeClick: () => void;
}) {
  const [lit, setLit] = useState(false);

  return (
    <section className="finale-section" id="midnight">
      <StarField count={72} />
      <div className="finale-glow" aria-hidden="true" />

      <div className="container finale-inner">
        <p className="finale-eyebrow">AT MIDNIGHT, I CHOOSE YOU ALL OVER AGAIN</p>
        <h2 className="finale-title">{interpolate(content.finaleTitle, content)}</h2>
        <p className="finale-subtitle">{interpolate(content.finaleSubtitle, content)}</p>

        <button
          type="button"
          className="btn btn-fireworks"
          onClick={() => {
            onFireworks();
            setLit(true);
          }}
        >
          <Sparkles size={20} />
          {lit ? `More fireworks for you` : `Light up the sky for you`}
        </button>

        {lit && <p className="finale-after-note">Every single spark in that sky is for you, {content.herName}. ✨</p>}

        <div className="finale-note-card">
          <p className="finale-note-text">{interpolate(content.finaleMessage, content)}</p>
          <div className="finale-sign">
            <span className="finale-sign-pre">{interpolate(content.letter.signature, content)}</span>
            <span className="finale-sign-name">{interpolate(content.letter.signerName, content)}</span>
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-monogram">
            <Heart size={14} fill="currentColor" />
            <span>{content.monogram}</span>
            <span className="footer-dim">
              · {content.targetYear - 1} → {content.targetYear}
            </span>
          </div>

          <button type="button" className="footer-hearts-btn" onClick={onHeartsBadgeClick}>
            <span className="footer-hearts-count">
              ♥ {heartsFound}/{totalHearts}
            </span>
            <span>
              {heartsFound >= totalHearts
                ? "Secret letter unlocked — open it"
                : "little hearts are hidden on this page"}
            </span>
          </button>

          <div className="footer-right">
            <span className="footer-made">Made with love for {content.herName}</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
