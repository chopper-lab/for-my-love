"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { SectionHeading } from "./Decorative";
import type { LightboxItem } from "./Lightbox";
import { interpolate } from "@/lib/content";
import type { LoveSiteContent } from "@/lib/types";

const ASPECTS = ["4 / 5", "3 / 2", "1 / 1", "4 / 3", "4 / 5", "3 / 2"];

export default function GallerySection({
  content,
  renderHeart,
  likedIds,
  onToggleLike,
  onOpenLightbox,
}: {
  content: LoveSiteContent;
  renderHeart: (id: string, className?: string) => ReactNode;
  likedIds: string[];
  onToggleLike: (id: string) => void;
  onOpenLightbox: (items: LightboxItem[], index: number) => void;
}) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories: string[] = [];
  for (const item of content.gallery) {
    const cat = item.category.trim();
    if (cat && !categories.includes(cat)) categories.push(cat);
  }

  const effectiveCategory = activeCategory === "All" || categories.includes(activeCategory) ? activeCategory : "All";
  const visible =
    effectiveCategory === "All"
      ? content.gallery
      : content.gallery.filter((item) => item.category.trim() === effectiveCategory);

  const lightboxItems: LightboxItem[] = visible.map((g) => ({
    src: g.src,
    caption: g.caption,
    sub: g.category,
  }));

  if (content.gallery.length === 0) return null;

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <SectionHeading
          numeral="II"
          title={interpolate(content.galleryHeading, content)}
          subtitle={interpolate(content.gallerySubheading, content)}
        />

        {categories.length > 1 && (
          <div className="filter-pills" role="group" aria-label="Filter photos">
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${effectiveCategory === cat ? "is-active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
                <span className="filter-count">
                  {cat === "All" ? content.gallery.length : content.gallery.filter((g) => g.category.trim() === cat).length}
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="gallery-masonry">
          {visible.map((item, index) => {
            const liked = likedIds.includes(item.id);
            const isVideo = /\.(mp4|webm|ogg)(?:$|\?)/i.test(item.src);
            return (
              <figure key={item.id} className="gallery-card">
                <div className="gallery-photo-wrap" style={{ aspectRatio: ASPECTS[index % ASPECTS.length] }}>
                  {isVideo ? (
                    <div className="gallery-photo-btn gallery-video">
                      <video
                        src={item.src}
                        aria-label={item.caption || "A video memory"}
                        controls
                        playsInline
                        preload="metadata"
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="gallery-photo-btn"
                      onClick={() => onOpenLightbox(lightboxItems, index)}
                      aria-label={item.caption ? `Open photo: ${item.caption}` : "Open photo"}
                    >
                      <Image
                        src={item.src}
                        alt={item.caption || "A favourite moment"}
                        fill
                        unoptimized
                        sizes="(max-width: 760px) 92vw, 30vw"
                      />
                      <span className="gallery-photo-hover" aria-hidden="true">
                        View closer
                      </span>
                    </button>
                  )}
                  {item.category.trim() && <span className="gallery-tag">{item.category}</span>}
                  <button
                    type="button"
                    className={`gallery-like-btn ${liked ? "is-liked" : ""}`}
                    onClick={() => onToggleLike(item.id)}
                    aria-label={liked ? "Remove heart from this photo" : "Leave a heart on this photo"}
                    aria-pressed={liked}
                  >
                    <Heart size={17} fill={liked ? "currentColor" : "none"} />
                  </button>
                </div>
                <figcaption className="gallery-caption">
                  <span className="gallery-caption-text">{item.caption}</span>
                  <span className="gallery-number">No. {String(index + 1).padStart(2, "0")}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {renderHeart("gallery-heart", "pos-gallery-heart")}
      </div>
    </section>
  );
}
