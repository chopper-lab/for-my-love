"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

export default function Countdown({ targetYear, onCelebrate }: { targetYear: number; onCelebrate: () => void }) {
  const [nowMs, setNowMs] = useState<number | null>(null);
  const targetMs = useMemo(() => new Date(targetYear, 0, 1, 0, 0, 0, 0).getTime(), [targetYear]);
  const wasWaitingRef = useRef(false);
  const onCelebrateRef = useRef(onCelebrate);

  useEffect(() => {
    onCelebrateRef.current = onCelebrate;
  }, [onCelebrate]);

  useEffect(() => {
    const tick = () => setNowMs(Date.now());
    const initial = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, [targetYear]);

  const ready = nowMs !== null;
  const diff = ready ? targetMs - nowMs : null;
  const isNewYear = diff !== null && diff <= 0;

  useEffect(() => {
    if (diff !== null && diff > 0) {
      wasWaitingRef.current = true;
    } else if (isNewYear && wasWaitingRef.current) {
      wasWaitingRef.current = false;
      onCelebrateRef.current();
    }
  }, [diff, isNewYear]);

  let days = "--";
  let hours = "--";
  let minutes = "--";
  let seconds = "--";

  if (diff !== null && diff > 0) {
    const totalSeconds = Math.floor(diff / 1000);
    days = String(Math.floor(totalSeconds / 86400)).padStart(2, "0");
    hours = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
    minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    seconds = String(totalSeconds % 60).padStart(2, "0");
  }

  return (
    <div className={`countdown-bar ${isNewYear ? "countdown-bar-arrived" : ""}`}>
      <div className="countdown-label-wrap">
        <span className="countdown-eyebrow">
          {isNewYear ? `January 1, ${targetYear}` : `Midnight · January 1, ${targetYear}`}
        </span>
        <p className="countdown-headline">
          {isNewYear ? (
            <>
              Happy New Year — <em>{targetYear} is here.</em>
            </>
          ) : (
            <>
              Counting down to our <em>new year</em>
            </>
          )}
        </p>
      </div>

      {isNewYear ? (
        <button type="button" className="btn btn-gold countdown-celebrate-btn" onClick={onCelebrate}>
          <Sparkles size={17} />
          Celebrate {targetYear}
        </button>
      ) : (
        <div className="countdown-digits" role="timer" aria-live="off">
          <div className="countdown-cell">
            <span className="countdown-number">{days}</span>
            <span className="countdown-unit">Days</span>
          </div>
          <span className="countdown-colon">:</span>
          <div className="countdown-cell">
            <span className="countdown-number">{hours}</span>
            <span className="countdown-unit">Hours</span>
          </div>
          <span className="countdown-colon">:</span>
          <div className="countdown-cell">
            <span className="countdown-number">{minutes}</span>
            <span className="countdown-unit">Min</span>
          </div>
          <span className="countdown-colon">:</span>
          <div className="countdown-cell">
            <span className="countdown-number countdown-seconds">{seconds}</span>
            <span className="countdown-unit">Sec</span>
          </div>
        </div>
      )}
    </div>
  );
}
