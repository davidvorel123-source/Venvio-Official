"use client";
import { useState } from "react";
import { content } from "@/lib/content";
import { setState, useStore } from "@/lib/store";

export default function AiProposal() {
  const { lang } = useStore();
  const t = content[lang].ai;
  const [businessType, setBusinessType] = useState("");
  const [goals, setGoals] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [proposal, setProposal] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/generate-proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessType, goals, lang }),
      });
      const data = await res.json();
      if (!res.ok || !data.proposal) throw new Error("No proposal");
      setProposal(data.proposal);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="ai-navrh" className="section">
      <div className="wrap split">
        <div className="section-head">
          <h2>{t.title}</h2>
          <p>{t.lead}</p>
        </div>
        {proposal ? (
          <div className="ai-result">
            {/* The API escapes everything except a few tags without attributes. */}
            <div className="prose" dangerouslySetInnerHTML={{ __html: proposal }} />
            <div className="actions">
              <a
                href="#kontakt"
                className="btn btn-primary"
                onClick={() =>
                  setState({ inquiry: { service: "web", choice: `${t.choice}: ${businessType}, ${goals}` } })
                }
              >
                {t.use}
              </a>
              <button type="button" className="btn btn-quiet" onClick={() => setProposal("")}>
                {t.retry}
              </button>
            </div>
          </div>
        ) : (
          <form className="form" onSubmit={submit}>
            <label className="field">
              <span>{t.business}</span>
              <input
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                placeholder={t.businessPh}
                maxLength={200}
                required
              />
            </label>
            <label className="field">
              <span>{t.goal}</span>
              <input
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder={t.goalPh}
                maxLength={300}
                required
              />
            </label>
            {status === "error" && (
              <p className="form-error" role="alert">
                {t.error}
              </p>
            )}
            <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
              {status === "loading" ? t.loading : t.submit}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
