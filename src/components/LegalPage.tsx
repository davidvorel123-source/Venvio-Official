"use client";
import Link from "next/link";
import { content } from "@/lib/content";
import { legal } from "@/lib/legal";
import { useStore } from "@/lib/store";

export default function LegalPage({ doc }: { doc: keyof typeof legal }) {
  const { lang } = useStore();
  const { title, sections } = legal[doc][lang];
  return (
    <main id="obsah" className="wrap legal">
      <h1>{title}</h1>
      <div className="prose">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.text}</p>
            {s.items && (
              <ul>
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      <Link href="/" className="btn btn-quiet">
        {content[lang].legalBack}
      </Link>
    </main>
  );
}
