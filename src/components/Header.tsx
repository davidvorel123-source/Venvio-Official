"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { content } from "@/lib/content";
import { setState, useStore } from "@/lib/store";
import Icon, { Logo } from "./Icon";

export default function Header() {
  const { lang, theme } = useStore();
  const [open, setOpen] = useState(false);
  const t = content[lang].nav;
  const links = [
    ["sluzby", t.services],
    ["reference", t.work],
    ["jak-to-funguje", t.process],
    ["cenik", t.pricing],
    ["o-nas", t.about],
    ["kontakt", t.contact],
  ];

  useEffect(() => {
    // The page is served in Czech; this keeps <html lang> right for a saved choice.
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header" data-open={open}>
      <a href="#obsah" className="skip">
        {content[lang].skip}
      </a>
      <div className="wrap header-row">
        <Link href="/" aria-label="Venvio" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav id="menu" className="header-nav" aria-label={t.menu}>
          {links.map(([id, label]) => (
            <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-tools">
          <button
            type="button"
            className="icon-btn"
            aria-label={t.theme}
            onClick={() => setState({ theme: theme === "dark" ? "light" : "dark" })}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <div className="segmented" role="group" aria-label={t.lang}>
            {(["cs", "en"] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setState({ lang: l })}>
                {l === "cs" ? "CZ" : "EN"}
              </button>
            ))}
          </div>
          <Link href="/#kontakt" className="btn btn-primary btn-small header-cta">
            {t.cta}
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={t.menu}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
