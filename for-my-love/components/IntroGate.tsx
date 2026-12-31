"use client";

import { useEffect, useRef, useState } from "react";
import { BotanicalSprig, StarField, WaxSealSvg } from "./Decorative";
import { interpolate } from "@/lib/content";
import type { LoveSiteContent } from "@/lib/types";

export default function IntroGate({
  content,
  onOpenStart,
}: {
  content: LoveSiteContent;
  onOpenStart: (withMusic: boolean) => void;
}) {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (gone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [gone]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (gone) return null;

  const open = (withMusic: boolean) => {
    if (leaving) return;
    setLeaving(true);
    onOpenStart(withMusic);
    timerRef.current = window.setTimeout(() => setGone(true), 1050);
  };

  return (
    <div className={`intro-gate ${leaving ? "is-leaving" : ""}`} role="dialog" aria-modal="true" aria-label="A gift for you">
      <StarField count={50} />
      <div className="intro-glow" aria-hidden="true" />

      <div className={`intro-card ${leaving ? "is-opening" : ""}`}>
        <div className="intro-card-inner-border" aria-hidden="true" />
        <div className="intro-topline">December 31, {content.targetYear - 1} · New Year&apos;s Eve</div>
        <BotanicalSprig className="intro-sprig" />
        <p className="intro-kicker">A little something for</p>
        <h1 className="intro-title">{interpolate(content.introTitle, content)}</h1>
        <p className="intro-subtitle">{interpolate(content.introSubtitle, content)}</p>

        <div className="intro-seal-area">
          <button
            type="button"
            className="intro-seal-btn"
            onClick={() => open(true)}
            aria-label="Break the wax seal to open your gift with music"
          >
            <WaxSealSvg size={96} label="♥" />
          </button>
          <p className="intro-tap-label">Tap the wax seal to open</p>
          <p className="intro-tap-sub">best enjoyed with the soft music on</p>
        </div>

        <button type="button" className="intro-quiet-link" onClick={() => open(false)}>
          Open quietly (no music)
        </button>
      </div>
    </div>
  );
}
