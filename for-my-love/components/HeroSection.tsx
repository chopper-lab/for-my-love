"use client";

import Image from "next/image";
import { Camera, Heart } from "lucide-react";
import { BotanicalSprig, RotatingStamp } from "./Decorative";
import Countdown from "./Countdown";
import type { LightboxItem } from "./Lightbox";
import { interpolate } from "@/lib/content";
import type { LoveSiteContent } from "@/lib/types";
import type { ReactNode } from "react";

export default function HeroSection({
  content,
  renderHeart,
  onOpenLightbox,
  onCelebrate,
}: {
  content: LoveSiteContent;
  renderHeart: (id: string, className?: string) => ReactNode;
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
  onCelebrate: () => void;
}) {
  const photos = content.heroPhotos.slice(0, 3);
  const lightboxItems: LightboxItem[] = photos.map((p) => ({ src: p.src, caption: p.caption }));
  const mainPhoto = photos[0] ?? { src: "/photos/holding-hands.jpg", caption: "" };
  const backPhoto = photos[1] ?? mainPhoto;
  const frontPhoto = photos[2] ?? mainPhoto;

  return (
    <section className="hero-wrap" id="top">
      <div className="broadsheet">
        <div className="broadsheet-masthead">
          <span className="masthead-side">A love story, continued</span>
          <span className="masthead-monogram">
            <Heart size={12} fill="currentColor" />
            {content.monogram}
          </span>
          <span className="masthead-side">
            Vol. {content.targetYear - 1} → {content.targetYear}
          </span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              <span aria-hidden="true">✦</span>
              {interpolate(content.heroEyebrow, content)}
              <span aria-hidden="true">✦</span>
            </p>
            <h1 className="hero-title">
              <span className="hero-title-top">{interpolate(content.heroTitleTop, content)}</span>
              <em className="hero-title-name">{content.herName}</em>
            </h1>
            <p className="hero-subtitle">{interpolate(content.heroSubtitle, content)}</p>

            <div className="hero-ctas">
              <a href="#letter" className="btn btn-primary">
                <Heart size={16} fill="currentColor" />
                Read my letter
              </a>
              <a href="#memories" className="btn btn-outline">
                <Camera size={16} />
                Our {content.targetYear - 1} in photos
              </a>
            </div>

            <div className="hero-handnote" aria-hidden="true">
              <span>made with all my heart, just for you</span>
              <svg width="54" height="40" viewBox="0 0 54 40" fill="none">
                <path
                  d="M4 8 C22 4 44 12 42 30 M42 30 L33 25 M42 30 L45 20"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className="hero-collage">
            <BotanicalSprig className="collage-sprig" />

            <button
              type="button"
              className="polaroid collage-back"
              onClick={() => onOpenLightbox(lightboxItems, photos.length > 1 ? 1 : 0)}
              aria-label={backPhoto.caption || "Open photo"}
            >
              <span className="washi-tape tape-top-left" aria-hidden="true" />
              <span className="polaroid-img">
                <Image src={backPhoto.src} alt={backPhoto.caption || "Memory"} fill unoptimized sizes="320px" />
              </span>
              <span className="polaroid-caption">{backPhoto.caption}</span>
            </button>

            <button
              type="button"
              className="polaroid collage-main"
              onClick={() => onOpenLightbox(lightboxItems, 0)}
              aria-label={mainPhoto.caption || "Open photo"}
            >
              <span className="washi-tape tape-center" aria-hidden="true" />
              <span className="polaroid-img polaroid-main-img">
                <Image src={mainPhoto.src} alt={mainPhoto.caption || "Memory"} fill unoptimized preload sizes="380px" />
              </span>
              <span className="polaroid-caption">{mainPhoto.caption}</span>
            </button>

            <button
              type="button"
              className="polaroid collage-front"
              onClick={() => onOpenLightbox(lightboxItems, photos.length > 2 ? 2 : 0)}
              aria-label={frontPhoto.caption || "Open photo"}
            >
              <span className="washi-tape tape-top-right" aria-hidden="true" />
              <span className="polaroid-img">
                <Image src={frontPhoto.src} alt={frontPhoto.caption || "Memory"} fill unoptimized sizes="260px" />
              </span>
              <span className="polaroid-caption">{frontPhoto.caption}</span>
              <span className="polaroid-heart-sticker" aria-hidden="true">
                ♥
              </span>
            </button>

            <div className="collage-stamp">
              <RotatingStamp text={`HAPPY NEW YEAR • ${content.targetYear} • FOREVER US • `} />
            </div>

            {renderHeart("hero-heart", "pos-hero-heart")}
          </div>
        </div>
      </div>

      <div className="container countdown-container">
        <Countdown targetYear={content.targetYear} onCelebrate={onCelebrate} />
      </div>
    </section>
  );
}
