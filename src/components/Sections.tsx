"use client";
import Image from "next/image";
import { content, type ServiceId } from "@/lib/content";
import { PACKAGE_PRICES, convert, format } from "@/lib/pricing";
import { setState, useStore } from "@/lib/store";
import BuildScene from "./BuildScene";
import Icon from "./Icon";

export function Hero() {
  const { lang, currency } = useStore();
  const t = content[lang].hero;
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>
            {t.title} <span>{t.accent}</span>
          </h1>
          <p className="lead">{t.lead}</p>
          <div className="actions">
            <a href="#cenik" className="btn btn-primary">
              {t.primary}
            </a>
            <a href="#reference" className="btn btn-quiet">
              {t.secondary}
            </a>
          </div>
          <ul className="hero-facts">
            <li>
              <Icon name="check" size={18} />
              <span>
                {t.from} <strong>{format(PACKAGE_PRICES.start[currency], currency, lang)}</strong>
              </span>
            </li>
            {t.facts.map((fact) => (
              <li key={fact}>
                <Icon name="check" size={18} />
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <BuildScene />
      </div>
    </section>
  );
}

export function Services() {
  const { lang, currency } = useStore();
  const t = content[lang].services;
  return (
    <section id="sluzby" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>{t.title}</h2>
          <p>{t.lead}</p>
        </div>
        <ul className="service-list">
          {t.items.map((s) => (
            <li key={s.name}>
              <a
                href="#kontakt"
                onClick={() => setState({ inquiry: { service: s.id satisfies ServiceId, choice: s.name } })}
              >
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <span className="service-price">
                  {s.price === null ? t.custom : `${t.from} ${format(convert(s.price, currency), currency, lang)}`}
                </span>
                <span className="service-go">
                  {t.action}
                  <Icon name="arrow" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const SAMPLES = [
  { src: "/assets/crush-burger.jpg", href: "https://venvio-crush-burger.vercel.app/" },
  { src: "/assets/lumiere-cafe.jpg", href: "https://venvio-lumiere-cafe.vercel.app/" },
  { src: "/assets/aura-dining.jpg", href: "https://venvio-aura-fine-dinings.vercel.app/" },
];

export function Work() {
  const { lang } = useStore();
  const t = content[lang].work;
  return (
    <section id="reference" className="section flip">
      <div className="wrap">
        <div className="section-head">
          <h2>{t.title}</h2>
          <p>{t.lead}</p>
        </div>
        <a className="work-featured" href="https://www.vinfoesports.com/" target="_blank" rel="noopener noreferrer">
          <div className="work-shot">
            <Image
              src="/assets/vinfo-esports.webp"
              alt={t.featured.name}
              width={1440}
              height={900}
              sizes="(max-width: 900px) 100vw, 800px"
            />
          </div>
          <div className="work-text">
            <span className="work-kind">{t.client}</span>
            <h3>{t.featured.name}</h3>
            <p>{t.featured.text}</p>
            <span className="text-link">
              {t.open}
              <Icon name="external" size={18} />
            </span>
          </div>
        </a>
        <div className="work-grid">
          {t.items.map((w, i) => (
            <a key={w.name} href={SAMPLES[i].href} target="_blank" rel="noopener noreferrer">
              <div className="work-shot">
                <Image src={SAMPLES[i].src} alt="" fill sizes="(max-width: 700px) 100vw, 400px" />
              </div>
              <span className="work-kind">{t.sample}</span>
              <h3>{w.name}</h3>
              <p>{w.text}</p>
              <p className="work-tags">{w.tags}</p>
              <span className="text-link">
                {t.open}
                <Icon name="external" size={18} />
              </span>
            </a>
          ))}
        </div>
        <dl className="stats">
          {t.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Compare() {
  const { lang } = useStore();
  const t = content[lang].compare;
  return (
    <section id="porovnani" className="section">
      <div className="wrap split">
        <div className="section-head">
          <h2>{t.title}</h2>
          <p>{t.lead}</p>
        </div>
        <table className="compare">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">{t.feature}</span>
              </th>
              <th scope="col">Venvio</th>
              <th scope="col">{t.them}</th>
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td data-label="Venvio">
                  <span>
                    <Icon name="check" size={18} />
                    {r.us}
                  </span>
                </td>
                <td data-label={t.them}>{r.them}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function Process() {
  const { lang } = useStore();
  const t = content[lang].process;
  return (
    <section id="jak-to-funguje" className="section section-line">
      <div className="wrap">
        <div className="section-head">
          <h2>{t.title}</h2>
        </div>
        <ol className="steps">
          {t.steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="steps-help">
          {t.help}{" "}
          <a href="#kontakt" className="text-link" onClick={() => setState({ inquiry: { service: "other", choice: "" } })}>
            {t.helpAction}
            <Icon name="arrow" size={18} />
          </a>
        </p>
      </div>
    </section>
  );
}

export function Reviews() {
  const { lang } = useStore();
  const t = content[lang].reviews;
  const [open, close] = lang === "en" ? ["“", "”"] : ["„", "“"];
  return (
    <section className="section flip">
      <div className="wrap">
        <h2 className="sr-only">{t.title}</h2>
        <figure className="review-main">
          <blockquote>
            {open}
            {t.main.text}
            {close}
          </blockquote>
          <figcaption>
            <a href="https://www.vinfoesports.com/" target="_blank" rel="noopener noreferrer">
              {t.main.name}
            </a>
            , {t.main.role}
          </figcaption>
        </figure>
        <div className="review-others">
          {t.others.map((r) => (
            <figure key={r.name}>
              <blockquote>
                {open}
                {r.text}
                {close}
              </blockquote>
              <figcaption>
                <strong>{r.name}</strong>, {r.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { lang } = useStore();
  const t = content[lang].about;
  return (
    <section id="o-nas" className="section">
      <div className="wrap split">
        <div className="section-head">
          <h2>{t.title}</h2>
          <p>{t.text}</p>
        </div>
        <ul className="people">
          {t.people.map((p) => (
            <li key={p.name}>
              <h3>{p.name}</h3>
              <span>{p.role}</span>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  const { lang } = useStore();
  const t = content[lang].faq;
  return (
    <section id="faq" className="section section-line">
      <div className="wrap split">
        <div className="section-head">
          <h2>{t.title}</h2>
        </div>
        <div className="faq">
          {t.items.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0}>
              <summary>
                {item.q}
                <span className="faq-mark" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
