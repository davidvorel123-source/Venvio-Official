"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { content } from "@/lib/content";
import { useStore } from "@/lib/store";
import Icon from "./Icon";

const LAST = 7;

/** A small website that assembles itself over seven days. Visitors can step through it. */
export default function BuildScene() {
  const { lang } = useStore();
  const t = content[lang].build;
  const [day, setDay] = useState(1);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || day >= LAST) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setDay(still ? LAST : day + 1), still ? 0 : day === 1 ? 1500 : 1250);
    return () => clearTimeout(timer);
  }, [day, playing]);

  // Each step stays on once its day has passed: d2, d3, ... unlock styles in the CSS.
  const steps = Array.from({ length: day }, (_, i) => `d${i + 1}`).join(" ");
  const live = day === LAST;

  return (
    <section className="build" aria-label={t.label}>
      <div className={`build-stage ${steps}`} aria-hidden="true">
        <div className="browser">
          <div className="browser-bar">
            <span className="browser-url">
              <Icon name="lock" size={14} />
              vasefirma.cz
            </span>
            <span className="browser-status">{live ? t.live : t.draft}</span>
          </div>
          <div className="mock">
            <div className="mock-nav">
              <b>{t.site.name}</b>
              {t.site.nav.map((n) => (
                <i key={n}>{n}</i>
              ))}
            </div>
            <div className="mock-copy">
              <strong>{t.site.title}</strong>
              <p>{t.site.text}</p>
              <em>{t.site.button}</em>
            </div>
            <div className="mock-photo">
              <Image src="/assets/lumiere-cafe.jpg" alt="" fill sizes="(max-width: 900px) 50vw, 340px" preload />
            </div>
            <div className="mock-items">
              {t.site.items.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
            <div className="mock-files">
              {t.files.map((f) => (
                <span key={f}>{f}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="phone">
          <div className="phone-photo">
            <Image src="/assets/lumiere-cafe.jpg" alt="" fill sizes="150px" />
          </div>
          <strong>{t.site.title}</strong>
          <em>{t.site.button}</em>
        </div>
      </div>

      <div className="days">
        {t.days.map((d, i) => (
          <button
            key={d.name}
            type="button"
            aria-pressed={day === i + 1}
            aria-label={`${t.day} ${i + 1}: ${d.name}`}
            data-done={i < day}
            onClick={() => {
              setPlaying(false);
              setDay(i + 1);
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
      {/* All captions share one grid cell, so the height never jumps. */}
      <div className="day-captions">
        {t.days.map((d, i) => (
          <p key={d.name} data-active={day === i + 1} aria-hidden={day !== i + 1}>
            <strong>
              {t.day} {i + 1}: {d.name}.
            </strong>{" "}
            {d.text}
          </p>
        ))}
      </div>
      <p className="build-note">{t.note}</p>
    </section>
  );
}
