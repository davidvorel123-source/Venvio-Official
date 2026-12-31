"use client";
import { useState } from "react";
import { content } from "@/lib/content";
import {
  ADDONS,
  PACKAGE_PRICES,
  convert,
  estimate,
  format,
  formatDuration,
  type AddonId,
} from "@/lib/pricing";
import { setState, useStore } from "@/lib/store";
import Icon from "./Icon";

export default function Pricing() {
  const { lang, currency } = useStore();
  const t = content[lang].pricing;
  return (
    <section id="cenik" className="section section-line">
      <div className="wrap">
        <div className="section-head pricing-head">
          <div>
            <h2>{t.title}</h2>
            <p>{t.lead}</p>
          </div>
          <div className="segmented" role="group" aria-label={t.currency}>
            {(["czk", "eur", "usd"] as const).map((c) => (
              <button key={c} type="button" aria-pressed={currency === c} onClick={() => setState({ currency: c })}>
                {c === "czk" ? (lang === "en" ? "CZK" : "Kč") : c === "eur" ? "€" : "$"}
              </button>
            ))}
          </div>
        </div>
        <div className="packages">
          {t.packages.map((p) => (
            <article key={p.id} className="package" data-popular={p.id === "standard"}>
              <h3>
                {p.name}
                {p.id === "standard" && <span className="package-tag">{t.popular}</span>}
              </h3>
              <p className="package-price">
                {p.id === "premium" && <small>{t.from} </small>}
                {format(PACKAGE_PRICES[p.id][currency], currency, lang)}
              </p>
              <p className="package-time">{p.time}</p>
              <p className="package-ideal">{p.ideal}</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" size={18} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#kontakt"
                className={`btn ${p.id === "standard" ? "btn-primary" : "btn-quiet"}`}
                onClick={() => setState({ inquiry: { service: "web", choice: p.name } })}
              >
                {t.action}
              </a>
            </article>
          ))}
        </div>
        <Calculator />
      </div>
    </section>
  );
}

function Calculator() {
  const { lang, currency } = useStore();
  const t = content[lang].calc;
  const [pages, setPages] = useState(1);
  const [addons, setAddons] = useState<AddonId[]>([]);
  const { price, days } = estimate(pages, addons);
  // Without add-ons the total must match the package price exactly in every currency.
  const base = pages === 1 ? PACKAGE_PRICES.start : pages <= 5 ? PACKAGE_PRICES.standard : null;
  const shown = base && !addons.length ? base[currency] : convert(price, currency);
  const total = format(shown, currency, lang);

  return (
    <div id="kalkulacka" className="calc">
      <div className="calc-head">
        <h3>{t.title}</h3>
        <p>{t.lead}</p>
      </div>
      <div className="calc-form">
        <label className="calc-pages">
          <span>
            {t.pages}
            <output>{pages}</output>
          </span>
          <input
            type="range"
            min={1}
            max={20}
            value={pages}
            style={{ "--fill": `${((pages - 1) / 19) * 100}%` } as React.CSSProperties}
            onChange={(e) => setPages(Number(e.target.value))}
          />
        </label>
        <fieldset>
          <legend>{t.addons}</legend>
          {(Object.keys(ADDONS) as AddonId[]).map((id) => (
            <label key={id} className="check">
              <input
                type="checkbox"
                checked={addons.includes(id)}
                onChange={(e) =>
                  setAddons(e.target.checked ? [...addons, id] : addons.filter((other) => other !== id))
                }
              />
              <span>{t.options[id]}</span>
              <span className="check-price">+ {format(convert(ADDONS[id].price, currency), currency, lang)}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="calc-result">
        <div aria-live="polite">
          <span>{t.total}</span>
          <strong>{total}</strong>
          <span>
            {t.eta}: {formatDuration(days, lang)}
          </span>
        </div>
        <a
          href="#kontakt"
          className="btn btn-primary"
          onClick={() =>
            setState({
              inquiry: {
                service: "web",
                choice: [t.summary(pages), ...addons.map((id) => t.options[id]), total].join(", "),
              },
            })
          }
        >
          {t.action}
        </a>
      </div>
    </div>
  );
}
