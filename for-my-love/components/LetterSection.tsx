"use client";

import { Sparkles } from "lucide-react";
import { BotanicalSprig, SectionHeading, WaxSealSvg } from "./Decorative";
import { interpolate } from "@/lib/content";
import type { LoveSiteContent } from "@/lib/types";
import type { ReactNode } from "react";

export default function LetterSection({
  content,
  renderHeart,
  sealOpened,
  onOpenSeal,
}: {
  content: LoveSiteContent;
  renderHeart: (id: string, className?: string) => ReactNode;
  sealOpened: boolean;
  onOpenSeal: () => void;
}) {
  const { letter } = content;
  const paragraphs = letter.paragraphs
    .flatMap((p) => interpolate(p, content).split(/\n\s*\n/))
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  return (
    <section className="section letter-section" id="letter">
      <div className="container">
        <SectionHeading
          numeral="I"
          title={interpolate(letter.heading, content)}
          subtitle={interpolate(letter.subheading, content)}
        />

        <div className="letter-paper">
          <BotanicalSprig className="letter-sprig" />
          <div className="letter-meta">
            <span>December 31, {content.targetYear - 1}</span>
            <span className="letter-meta-dot">·</span>
            <span>Before midnight</span>
          </div>

          <p className="letter-salutation">{interpolate(letter.salutation, content)}</p>

          <div className="letter-body">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="letter-signature-block">
            <p className="letter-signature-pre">{interpolate(letter.signature, content)}</p>
            <p className="letter-signature-name">{interpolate(letter.signerName, content)}</p>
          </div>

          {letter.postscript.trim() && (
            <div className="letter-ps">
              <p>{interpolate(letter.postscript, content)}</p>
            </div>
          )}

          <div className="seal-reveal">
            {!sealOpened ? (
              <button type="button" className="seal-reveal-btn" onClick={onOpenSeal}>
                <span className="seal-reveal-icon">
                  <WaxSealSvg size={72} label="♥" />
                </span>
                <span className="seal-reveal-text">
                  <strong>Press the wax seal</strong>
                  <small>One more thing I wanted to tell you…</small>
                </span>
              </button>
            ) : (
              <div className="seal-note-card">
                <div className="seal-note-kicker">
                  <Sparkles size={14} />
                  Sealed with a kiss · Just between us
                </div>
                <p className="seal-note-text">{interpolate(letter.sealNote, content)}</p>
              </div>
            )}
          </div>

          {renderHeart("letter-heart", "pos-letter-heart")}
        </div>
      </div>
    </section>
  );
}
