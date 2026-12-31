"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Heart, Mail, X } from "lucide-react";
import { SectionHeading } from "./Decorative";
import { interpolate } from "@/lib/content";
import type { LoveSiteContent, OpenWhenNote } from "@/lib/types";

export default function OpenWhenSection({
  content,
  openedIds,
  onMarkOpened,
}: {
  content: LoveSiteContent;
  openedIds: string[];
  onMarkOpened: (id: string) => void;
  renderHeart?: (id: string, className?: string) => ReactNode;
}) {
  const [activeNote, setActiveNote] = useState<OpenWhenNote | null>(null);

  useEffect(() => {
    if (!activeNote) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveNote(null);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeNote]);

  return (
    <section className="section notes-section" id="notes">
      <div className="container">
        <SectionHeading
          numeral="IV"
          title={interpolate(content.openWhenHeading, content)}
          subtitle={interpolate(content.openWhenSubheading, content)}
        />

        <div className="envelopes-grid">
          {content.openWhenNotes.map((note) => {
            const opened = openedIds.includes(note.id);
            return (
              <button
                key={note.id}
                type="button"
                className={`envelope-card ${opened ? "is-opened" : ""}`}
                onClick={() => {
                  setActiveNote(note);
                  onMarkOpened(note.id);
                }}
              >
                <div className="envelope-visual" aria-hidden="true">
                  <div className="envelope-body-shape">
                    <div className="envelope-pocket" />
                    <div className="envelope-flap" />
                    <span className="envelope-wax">
                      <Heart size={15} fill="currentColor" />
                    </span>
                  </div>
                </div>
                <div className="envelope-label-wrap">
                  <span className="envelope-prefix">Open when…</span>
                  <span className="envelope-when">{note.label}</span>
                </div>
                <div className="envelope-footer">
                  <Mail size={13} />
                  <span>{opened ? "Read before · Open again" : "Tap to unseal"}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeNote && (
        <div className="note-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setActiveNote(null)}>
          <div className="note-letter-card" onClick={(e) => e.stopPropagation()}>
            <div className="note-letter-top">
              <span className="note-letter-kicker">Open when… {activeNote.label}</span>
              <button type="button" className="icon-btn" onClick={() => setActiveNote(null)} aria-label="Close letter">
                <X size={20} />
              </button>
            </div>
            <div className="note-letter-body">
              <p className="note-message">{interpolate(activeNote.message, content)}</p>
            </div>
            <div className="note-letter-sign">
              <p>{interpolate(content.letter.signature, content)}</p>
              <span className="note-hand-name">{interpolate(content.letter.signerName, content)}</span>
            </div>
            <button type="button" className="btn btn-primary note-close-btn" onClick={() => setActiveNote(null)}>
              <Heart size={15} fill="currentColor" />
              Keep this close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
