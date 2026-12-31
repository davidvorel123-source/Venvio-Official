"use client";
import { useEffect, useRef, useState } from "react";
import { content, whatsappLink } from "@/lib/content";
import { useStore } from "@/lib/store";
import Icon from "./Icon";

type Message = { role: "user" | "assistant"; content: string };

export default function Chat() {
  const { lang } = useStore();
  const t = content[lang].chat;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<"idle" | "waiting" | "error">("idle");
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, status]);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.current?.value.trim();
    if (!text || status === "waiting") return;
    input.current!.value = "";
    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setStatus("waiting");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The API takes at most 20 messages, so older ones are left out.
        body: JSON.stringify({ messages: next.slice(-15), lang }),
      });
      const data = await res.json();
      if (!res.ok || !data.reply) throw new Error("No reply");
      setMessages([...next, { role: "assistant", content: data.reply }]);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  const whatsapp = (
    <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer">
      WhatsApp
    </a>
  );

  return (
    <div className="chat">
      {open && (
        <div className="chat-window" role="dialog" aria-label={t.title}>
          <div className="chat-head">
            <div>
              <strong>{t.title}</strong>
              <span>{t.subtitle}</span>
            </div>
            <button type="button" className="icon-btn" aria-label={t.close} onClick={() => setOpen(false)}>
              <Icon name="close" />
            </button>
          </div>
          <div className="chat-log" ref={log} aria-live="polite">
            <p>{t.welcome}</p>
            {messages.map((m, i) => (
              <p key={i} data-role={m.role}>
                {m.content}
              </p>
            ))}
            {status === "waiting" && (
              <p className="chat-typing" aria-label={t.typing}>
                <i /> <i /> <i />
              </p>
            )}
            {status === "error" && (
              <p>
                {t.error} {whatsapp}.
              </p>
            )}
          </div>
          <form onSubmit={send}>
            <input ref={input} placeholder={t.placeholder} aria-label={t.placeholder} maxLength={1000} />
            <button type="submit" aria-label={t.send} disabled={status === "waiting"}>
              <Icon name="send" />
            </button>
          </form>
          <p className="chat-human">
            {t.human} {whatsapp}
          </p>
        </div>
      )}
      <button
        type="button"
        className="chat-toggle"
        aria-expanded={open}
        aria-label={open ? t.close : t.open}
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "chat"} size={24} />
      </button>
    </div>
  );
}
