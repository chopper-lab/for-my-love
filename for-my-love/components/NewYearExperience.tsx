"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Music, Sparkles, VolumeX, X } from "lucide-react";
import { interpolate } from "@/lib/content";
import { EMPTY_KEEPSAKES, loadKeepsakes, saveKeepsakes } from "@/lib/storage";
import { MusicBox } from "@/lib/music";
import type { Keepsakes, LoveSiteContent } from "@/lib/types";

import IntroGate from "./IntroGate";
import HeroSection from "./HeroSection";
import LetterSection from "./LetterSection";
import GallerySection from "./GallerySection";
import MemoriesSection from "./MemoriesSection";
import OpenWhenSection from "./OpenWhenSection";
import WishesSection from "./WishesSection";
import FinaleSection from "./FinaleSection";
import Lightbox, { type LightboxItem } from "./Lightbox";
import FireworksCanvas, { type FireworksHandle } from "./FireworksCanvas";
import { HiddenHeart, WaxSealSvg } from "./Decorative";

const TOTAL_HEARTS = 5;

export default function NewYearExperience({ content }: { content: LoveSiteContent }) {
  const [keepsakes, setKeepsakes] = useState<Keepsakes>(EMPTY_KEEPSAKES);
  const [keepsakesReady, setKeepsakesReady] = useState(false);

  const [musicOn, setMusicOn] = useState(false);

  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const [secretOpen, setSecretOpen] = useState(false);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);

  const musicRef = useRef<MusicBox | null>(null);
  const fireworksRef = useRef<FireworksHandle | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((text: string) => {
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), text });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const getMusic = useCallback(() => {
    if (!musicRef.current) musicRef.current = new MusicBox();
    return musicRef.current;
  }, []);

  // Load her keepsakes (likes, opened letters, stamps, wishes, found hearts) after mount
  // so server-rendered HTML matches the first client render. Also clear any legacy
  // draft key left over from earlier versions so content always comes from the code.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.removeItem("ny_love_draft_v1");
      } catch {
        // ignore
      }
      setKeepsakes(loadKeepsakes());
      setKeepsakesReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!keepsakesReady) return;
    saveKeepsakes(keepsakes);
  }, [keepsakes, keepsakesReady]);

  // Cleanup audio + timers on unmount.
  useEffect(() => {
    const timerRef = toastTimerRef;
    return () => {
      musicRef.current?.dispose();
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Escape closes the secret letter modal.
  useEffect(() => {
    if (!secretOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSecretOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [secretOpen]);

  const toggleMusic = useCallback(() => {
    const box = getMusic();
    if (box.isPlaying) {
      box.stop();
      setMusicOn(false);
    } else {
      box.start();
      setMusicOn(box.isPlaying);
    }
  }, [getMusic]);

  const handleIntroStart = useCallback(
    (withMusic: boolean) => {
      if (withMusic) {
        const box = getMusic();
        box.start();
        setMusicOn(box.isPlaying);
      }
      getMusic().playChime();
      window.setTimeout(() => {
        fireworksRef.current?.burst("medium");
      }, 650);
    },
    [getMusic]
  );

  const handleCelebrate = useCallback(() => {
    fireworksRef.current?.burst("show");
    getMusic().playChime();
  }, [getMusic]);

  const handleOpenLightbox = useCallback((items: LightboxItem[], index: number) => {
    setLightbox({ items, index: Math.max(0, Math.min(index, items.length - 1)) });
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const handleToggleLike = useCallback(
    (id: string) => {
      setKeepsakes((prev) => {
        const liked = prev.likedPhotos.includes(id);
        return {
          ...prev,
          likedPhotos: liked ? prev.likedPhotos.filter((x) => x !== id) : [...prev.likedPhotos, id],
        };
      });
      if (!keepsakes.likedPhotos.includes(id)) getMusic().playStamp();
    },
    [getMusic, keepsakes.likedPhotos]
  );

  const handleMarkNoteOpened = useCallback((id: string) => {
    setKeepsakes((prev) =>
      prev.openedNotes.includes(id) ? prev : { ...prev, openedNotes: [...prev.openedNotes, id] }
    );
  }, []);

  const handleToggleStamp = useCallback(
    (id: string) => {
      setKeepsakes((prev) => {
        const has = prev.stampedDeeds.includes(id);
        return {
          ...prev,
          stampedDeeds: has ? prev.stampedDeeds.filter((x) => x !== id) : [...prev.stampedDeeds, id],
        };
      });
      getMusic().playStamp();
    },
    [getMusic]
  );

  const handleAllStamped = useCallback(() => {
    fireworksRef.current?.burst("medium");
    getMusic().playChime();
  }, [getMusic]);

  const handleReleaseWish = useCallback((wish: string) => {
    setKeepsakes((prev) => ({ ...prev, releasedWishes: [...prev.releasedWishes, wish] }));
  }, []);

  const handleRemoveWish = useCallback((index: number) => {
    setKeepsakes((prev) => ({
      ...prev,
      releasedWishes: prev.releasedWishes.filter((_, i) => i !== index),
    }));
  }, []);

  const openLetterSeal = useCallback(() => {
    setKeepsakes((prev) => ({ ...prev, letterSealOpened: true }));
    getMusic().playChime();
  }, [getMusic]);

  const prevHeartsCountRef = useRef<number | null>(null);
  useEffect(() => {
    const count = keepsakes.foundHearts.length;
    if (!keepsakesReady) return;
    if (prevHeartsCountRef.current !== null && prevHeartsCountRef.current < TOTAL_HEARTS && count >= TOTAL_HEARTS) {
      fireworksRef.current?.burst("medium");
      setSecretOpen(true);
    }
    prevHeartsCountRef.current = count;
  }, [keepsakes.foundHearts.length, keepsakesReady]);

  const handleFindHeart = useCallback(
    (id: string) => {
      if (keepsakes.foundHearts.includes(id)) {
        if (keepsakes.foundHearts.length >= TOTAL_HEARTS) setSecretOpen(true);
        return;
      }
      setKeepsakes((prev) => ({
        ...prev,
        foundHearts: prev.foundHearts.includes(id) ? prev.foundHearts : [...prev.foundHearts, id],
      }));
      getMusic().playChime();
      const nextCount = keepsakes.foundHearts.length + 1;
      if (nextCount < TOTAL_HEARTS) {
        showToast(`You found a little heart ♥ (${nextCount} of ${TOTAL_HEARTS})`);
      }
    },
    [getMusic, keepsakes.foundHearts, showToast]
  );

  const renderHeart = useCallback(
    (id: string, className = ""): ReactNode => (
      <HiddenHeart id={id} found={keepsakes.foundHearts.includes(id)} onFind={handleFindHeart} className={className} />
    ),
    [keepsakes.foundHearts, handleFindHeart]
  );

  return (
    <>
      <FireworksCanvas ref={fireworksRef} />

      <IntroGate content={content} onOpenStart={handleIntroStart} />


      <main className="site-main">
        <HeroSection
          content={content}
          renderHeart={renderHeart}
          onOpenLightbox={handleOpenLightbox}
          onCelebrate={handleCelebrate}
        />

        <div className="ribbon-divider" aria-hidden="true">
          <span>✦</span>
          <span>YOU &amp; ME</span>
          <span>✦</span>
        </div>

        <LetterSection
          content={content}
          renderHeart={renderHeart}
          sealOpened={keepsakes.letterSealOpened}
          onOpenSeal={openLetterSeal}
        />

        <GallerySection
          content={content}
          renderHeart={renderHeart}
          likedIds={keepsakes.likedPhotos}
          onToggleLike={handleToggleLike}
          onOpenLightbox={handleOpenLightbox}
        />

        <MemoriesSection
          content={content}
          renderHeart={renderHeart}
          onOpenLightbox={handleOpenLightbox}
          stampedIds={keepsakes.stampedDeeds}
          onToggleStamp={handleToggleStamp}
          onAllStamped={handleAllStamped}
        />

        <OpenWhenSection content={content} openedIds={keepsakes.openedNotes} onMarkOpened={handleMarkNoteOpened} />

        <WishesSection
          content={content}
          renderHeart={renderHeart}
          releasedWishes={keepsakes.releasedWishes}
          onReleaseWish={handleReleaseWish}
          onRemoveWish={handleRemoveWish}
          onWishSound={() => getMusic().playChime()}
        />

        <FinaleSection
          content={content}
          onFireworks={handleCelebrate}
          heartsFound={keepsakes.foundHearts.length}
          totalHearts={TOTAL_HEARTS}
          onHeartsBadgeClick={() => setSecretOpen(true)}
        />
      </main>

      {/* Music toggle — the only floating button on the page */}
      <div className="floating-controls">
        <button
          type="button"
          className={`float-pill float-music-pill ${musicOn ? "is-playing" : ""}`}
          onClick={toggleMusic}
          aria-pressed={musicOn}
          title={musicOn ? "Turn music off" : "Play soft music"}
        >
          {musicOn ? <Music size={15} /> : <VolumeX size={15} />}
          <span>{musicOn ? "Music on" : "Music off"}</span>
        </button>
      </div>

      {lightbox && (
        <Lightbox
          items={lightbox.items}
          index={lightbox.index}
          onClose={closeLightbox}
          onNavigate={(nextIndex) => setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))}
        />
      )}

      {secretOpen && (
        <div
          className="note-modal-backdrop secret-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSecretOpen(false)}
        >
          <div className="secret-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="icon-btn secret-close"
              onClick={() => setSecretOpen(false)}
              aria-label="Close secret letter"
            >
              <X size={20} />
            </button>
            <div className="secret-seal">
              <WaxSealSvg size={76} label="♥" />
            </div>
            <p className="secret-kicker">
              <Sparkles size={14} />A secret just between us
            </p>
            <h3 className="secret-title">{interpolate(content.secretMessageTitle, content)}</h3>
            <p className="secret-message">{interpolate(content.secretMessage, content)}</p>
            {keepsakes.foundHearts.length >= TOTAL_HEARTS && (
              <button type="button" className="btn btn-primary" onClick={() => fireworksRef.current?.burst("medium")}>
                <Sparkles size={16} />
                Celebrate us
              </button>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div key={toast.id} className="toast-notification" role="status" aria-live="polite">
          {toast.text}
        </div>
      )}
    </>
  );
}
