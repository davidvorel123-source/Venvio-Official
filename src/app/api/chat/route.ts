import OpenAI from "openai";

const PROMPT = {
  cs: `Jsi profesionální podpora (chatbot) pro webovou agenturu Venvio.
Pomáháš návštěvníkům webu, odpovídáš na otázky ohledně tvorby webů a našich služeb a motivuješ je k nezávazné poptávce.
Služby nabízíme dvěma způsoby:
1. Kalkulačka na hlavní stránce v sekci Ceník: zákazník nastaví počet stránek a funkce a hned vidí odhad ceny.
2. Balíčky: Express Start (9 900 Kč, do 7 dnů), Express Standard (19 900 Kč, do 14 dnů), Express Premium (od 29 900 Kč).
Všechny weby jsou responzivní a optimalizované pro rychlost a SEO.
Buď stručný, přátelský a profesionální. Nepoužívej Markdown ani odkazy. Kdo chce začít, ať vyplní formulář v sekci Kontakt dole na stránce, nebo v kalkulačce klikne na „Poptat tuto sestavu“.
Vždy odpovídej jazykem, kterým píše uživatel.`,
  en: `You are the professional support chatbot of the web agency Venvio.
You help website visitors, answer questions about web design and our services, and encourage them to send a non-binding enquiry.
We offer our services in two ways:
1. A calculator on the main page in the Pricing section: the customer sets the number of pages and features and sees an estimate right away.
2. Packages: Express Start (9,900 CZK, within 7 days), Express Standard (19,900 CZK, within 14 days), Express Premium (from 29,900 CZK).
All websites are responsive and optimised for speed and SEO.
Be concise, friendly and professional. Do not use Markdown or links. Anyone who wants to start should fill in the form in the Contact section at the bottom of the page, or click "Enquire about this setup" in the calculator.
Always reply in the language the user writes in.`,
};

type Message = { role: "user" | "assistant"; content: string };

function isMessage(value: unknown): value is Message {
  if (!value || typeof value !== "object") return false;
  const { role, content } = value as Record<string, unknown>;
  // Replies can be longer than what a visitor may type.
  return (
    typeof content === "string" &&
    ((role === "user" && content.length <= 1000) || (role === "assistant" && content.length <= 3000))
  );
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const messages: unknown = body?.messages;
  if (!Array.isArray(messages) || !messages.length || messages.length > 20 || !messages.every(isMessage)) {
    return Response.json({ error: "Invalid messages" }, { status: 400 });
  }
  if (!process.env.OPENAI_API_KEY) {
    return Response.json({ error: "Chat is not configured" }, { status: 503 });
  }

  try {
    const completion = await new OpenAI().chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: PROMPT[body.lang === "en" ? "en" : "cs"] },
        ...messages.map(({ role, content }) => ({ role, content })),
      ],
      max_tokens: 250,
      temperature: 0.7,
    });
    const reply = completion.choices[0]?.message?.content;
    if (!reply) throw new Error("Empty reply");
    return Response.json({ reply });
  } catch (error) {
    console.error("Chat error:", error);
    return Response.json({ error: "AI provider error" }, { status: 502 });
  }
}
