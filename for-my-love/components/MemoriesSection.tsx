"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Check, MapPin, Sparkles } from "lucide-react";
import { SectionHeading } from "./Decorative";
import type { LightboxItem } from "./Lightbox";
import { interpolate } from "@/lib/content";
import type { LoveSiteContent, StatItem } from "@/lib/types";

function StatCounter({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let rafId: number | null = null;
    let started = false;

    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const startAnimation = () => {
      if (started) return;
      started = true;
      if (reduced || stat.value === 0) {
        setDisplay(stat.value);
        return;
      }
      const duration = 1400;
      const startTime = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(Math.round(stat.value * eased));
        if (t < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === "undefined") {
      startAnimation();
      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [stat.value]);

  return (
    <div ref={ref} className="stat-card">
      <div className="stat-value">
        {display.toLocaleString("en-US")}
        {stat.suffix && <span className="stat-suffix">{stat.suffix}</span>}
      </div>
      <p className="stat-label">{stat.label}</p>
      {stat.note && <p className="stat-note">{stat.note}</p>}
    </div>
  );
}

export default function MemoriesSection({
  content,
  renderHeart,
  onOpenLightbox,
  stampedIds,
  onToggleStamp,
  onAllStamped,
}: {
  content: LoveSiteContent;
  renderHeart: (id: string, className?: string) => ReactNode;
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
  stampedIds: string[];
  onToggleStamp: (id: string) => void;
  onAllStamped: () => void;
}) {
  const memoryLightbox: LightboxItem[] = content.memories.map((m) => ({
    src: m.src,
    caption: m.title,
    sub: `${interpolate(m.dateLabel, content)}${m.location ? ` · ${m.location}` : ""}`,
  }));

  const stampedSet = new Set(stampedIds);
  const stampedCount = content.deeds.filter((d) => stampedSet.has(d.id)).length;
  const allStamped = content.deeds.length > 0 && stampedCount === content.deeds.length;
  const wasAllStampedRef = useRef<boolean | null>(null);
  const onAllStampedRef = useRef(onAllStamped);

  useEffect(() => {
    onAllStampedRef.current = onAllStamped;
  }, [onAllStamped]);

  useEffect(() => {
    if (wasAllStampedRef.current === false && allStamped) {
      onAllStampedRef.current();
    }
    wasAllStampedRef.current = allStamped;
  }, [allStamped]);

  return (
    <section className="section memories-section" id="memories">
      <div className="container">
        <SectionHeading
          numeral="III"
          title={interpolate(content.memoriesHeading, content)}
          subtitle={interpolate(content.memoriesSubheading, content)}
        />

        {content.stats.length > 0 && (
          <div className="stats-strip">
            {content.stats.map((stat) => (
              <StatCounter
                key={stat.id}
                stat={{
                  ...stat,
                  label: interpolate(stat.label, content),
                  note: interpolate(stat.note, content),
                }}
              />
            ))}
          </div>
        )}

        <div className="timeline">
          <div className="timeline-spine" aria-hidden="true" />
          {content.memories.map((memory, index) => {
            const side = index % 2 === 0 ? "memory-left" : "memory-right";
            const isVideo = /\.(mp4|webm|ogg)(?:$|\?)/i.test(memory.src);
            return (
              <article key={memory.id} className={`memory-item ${side}`}>
                <span className="timeline-node" aria-hidden="true">
                  ✦
                </span>
                <div className="memory-card">
                  <div className="memory-photo-col">
                    {isVideo ? (
                      <div className="memory-photo-frame memory-video-frame">
                        <span className="memory-photo-img">
                          <video src={memory.src} aria-label={memory.title} controls playsInline preload="metadata" />
                        </span>
                        {memory.tag.trim() && <span className="memory-tag">{memory.tag}</span>}
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="memory-photo-frame"
                        onClick={() => onOpenLightbox(memoryLightbox, index)}
                        aria-label={`View photo for ${memory.title}`}
                      >
                        <span className="washi-tape tape-center" aria-hidden="true" />
                        <span className="memory-photo-img">
                          <Image
                            src={memory.src}
                            alt={memory.title}
                            fill
                            unoptimized
                            sizes="(max-width: 800px) 88vw, 360px"
                          />
                        </span>
                        {memory.tag.trim() && <span className="memory-tag">{memory.tag}</span>}
                      </button>
                    )}
                  </div>
                  <div className="memory-text-col">
                    {memory.dateLabel.trim() && <p className="memory-date">{interpolate(memory.dateLabel, content)}</p>}
                    <h3 className="memory-title">{interpolate(memory.title, content)}</h3>
                    {memory.location.trim() && (
                      <p className="memory-location">
                        <MapPin size={13} />
                        {memory.location}
                      </p>
                    )}
                    <p className="memory-story">{interpolate(memory.story, content)}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {content.deeds.length > 0 && (
          <div className="deeds-ledger">
            <div className="deeds-header">
              <div>
                <h3 className="deeds-title">{interpolate(content.deedsHeading, content)}</h3>
                <p className="deeds-subtitle">{interpolate(content.deedsSubheading, content)}</p>
              </div>
              <div className="deeds-progress-wrap">
                <span className="deeds-count">
                  {stampedCount} of {content.deeds.length} approved
                </span>
                <div className="deeds-progress-track">
                  <div
                    className="deeds-progress-bar"
                    style={{ width: `${content.deeds.length ? Math.round((stampedCount / content.deeds.length) * 100) : 0}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="deeds-grid">
              {content.deeds.map((deed, index) => {
                const stamped = stampedSet.has(deed.id);
                return (
                  <button
                    key={deed.id}
                    type="button"
                    className={`deed-item ${stamped ? "is-stamped" : ""}`}
                    onClick={() => onToggleStamp(deed.id)}
                    aria-pressed={stamped}
                  >
                    <span className="deed-index">{stamped ? <Check size={15} strokeWidth={3} /> : String(index + 1).padStart(2, "0")}</span>
                    <span className="deed-copy">
                      <span className="deed-text">{deed.text}</span>
                      {deed.detail && <span className="deed-detail">{deed.detail}</span>}
                    </span>
                    <span className="deed-stamp-wrap" aria-hidden="true">
                      <span className="deed-stamp-mark">APPROVED ♥</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {allStamped && (
              <div className="deeds-complete">
                <Sparkles size={18} />
                <p>
                  Every single one approved by you. Consider them all renewed for <strong>{content.targetYear}</strong> — and then
                  some.
                </p>
              </div>
            )}
          </div>
        )}

        {renderHeart("memory-heart", "pos-memory-heart")}
      </div>
    </section>
  );
}
