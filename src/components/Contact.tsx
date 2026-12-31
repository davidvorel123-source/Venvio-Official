"use client";
import Link from "next/link";
import { useState } from "react";
import { EMAIL, PHONE, content, whatsappLink, type ServiceId } from "@/lib/content";
import { setState, useStore } from "@/lib/store";
import Icon from "./Icon";

// Web3Forms access keys are public by design: they only allow sending to the owner's inbox.
const ACCESS_KEY = "8d52594c-6265-48a0-a197-909feda1667f";

export default function Contact() {
  const { lang, inquiry } = useStore();
  const t = content[lang].contact;
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "done">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", "Nová poptávka z Venvio.dev");
    if (inquiry.choice) data.append("choice", inquiry.choice);
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      setStatus("done");
      setState({ inquiry: { service: "", choice: "" } });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="kontakt" className="section flip">
      <div className="wrap split contact">
        <div>
          <div className="section-head">
            <h2>{t.title}</h2>
            <p>{t.lead}</p>
          </div>
          <dl className="contact-list">
            <div>
              <dt>{t.phone}</dt>
              <dd>
                <a href={`tel:${PHONE.replaceAll(" ", "")}`}>{PHONE}</a>
              </dd>
            </div>
            <div>
              <dt>{t.email}</dt>
              <dd>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>{t.whatsapp}</dt>
              <dd>
                <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer">
                  {t.whatsappAction}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {status === "done" ? (
          <div className="form form-done" role="status">
            <Icon name="check" size={36} />
            <h3>{t.doneTitle}</h3>
            <p>{t.doneText}</p>
            <button type="button" className="btn btn-quiet" onClick={() => setStatus("idle")}>
              {t.again}
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={submit}>
            {inquiry.choice && (
              <p className="form-choice">
                <span>
                  {t.choice}: <strong>{inquiry.choice}</strong>
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={t.remove}
                  onClick={() => setState({ inquiry: { ...inquiry, choice: "" } })}
                >
                  <Icon name="close" size={18} />
                </button>
              </p>
            )}
            <label className="field">
              <span>{t.service}</span>
              <select
                name="service-type"
                value={inquiry.service}
                onChange={(e) => setState({ inquiry: { ...inquiry, service: e.target.value } })}
                required
              >
                <option value="" disabled>
                  {t.serviceDefault}
                </option>
                {(Object.keys(t.options) as ServiceId[]).map((id) => (
                  <option key={id} value={id}>
                    {t.options[id]}
                  </option>
                ))}
              </select>
            </label>
            <div className="field-pair">
              <label className="field">
                <span>{t.name}</span>
                <input name="name" autoComplete="name" required />
              </label>
              <label className="field">
                <span>
                  {t.company} <small>{t.optional}</small>
                </span>
                <input name="company" autoComplete="organization" />
              </label>
            </div>
            <div className="field-pair">
              <label className="field">
                <span>{t.email}</span>
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <label className="field">
                <span>
                  {t.phoneField} <small>{t.optional}</small>
                </span>
                <input type="tel" name="phone" autoComplete="tel" />
              </label>
            </div>
            <label className="field">
              <span>{t.message}</span>
              <textarea name="message" rows={4} placeholder={t.messagePh} required />
            </label>
            <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {status === "error" && (
              <p className="form-error" role="alert">
                {t.error} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            )}
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? t.sending : t.submit}
            </button>
            <p className="form-note">
              {t.privacy[0]}
              <Link href="/ochrana-osobnich-udaju">{t.privacy[1]}</Link>
              {t.privacy[2]}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
