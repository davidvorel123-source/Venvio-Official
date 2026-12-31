"use client";
import Link from "next/link";
import { useState } from "react";
import { EMAIL, PHONE, content } from "@/lib/content";
import { useStore } from "@/lib/store";
import Icon, { Logo } from "./Icon";

export default function Footer() {
  const { lang } = useStore();
  const { footer: t, nav } = content[lang];
  const [gift, setGift] = useState(false);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{t.text}</p>
          </div>
          <div>
            <h2>{t.nav}</h2>
            <ul>
              <li><Link href="/#sluzby">{nav.services}</Link></li>
              <li><Link href="/#reference">{nav.work}</Link></li>
              <li><Link href="/#cenik">{nav.pricing}</Link></li>
              <li><Link href="/#o-nas">{nav.about}</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t.contact}</h2>
            <ul>
              <li><a href={`tel:${PHONE.replaceAll(" ", "")}`}>{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><Link href="/obchodni-podminky">{t.terms}</Link></li>
              <li><Link href="/ochrana-osobnich-udaju">{t.privacy}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t.legal}</h2>
            <ul>
              <li>VIDIA-DESIGN s.r.o.</li>
              <li>{t.seat}</li>
              <li>{t.id}</li>
              <li>{t.file}</li>
            </ul>
          </div>
        </div>
        <div className="footer-end">
          <p>© 2026 Venvio. {t.rights}</p>
          <p>{t.tax}</p>
          <div role="status">
            {gift ? (
              <p>
                {t.giftText} <strong>VENVIO10</strong>
              </p>
            ) : (
              <button type="button" className="icon-btn" aria-label={t.gift} title={t.gift} onClick={() => setGift(true)}>
                <Icon name="gift" />
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
