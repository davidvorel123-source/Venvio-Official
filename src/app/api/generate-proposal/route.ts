import OpenAI from "openai";

/** Escapes everything, then restores a few harmless tags that carry no attributes. */
function safeHtml(html: string) {
  return html
    .replace(/^```(?:html)?\s*|\s*```$/g, "")
    .replace(/&(?!\w+;|#\d+;)/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/&lt;(\/?(?:p|strong|em|ul|ol|li|h3|h4|br))\s*\/?&gt;/gi, "<$1>");
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const { businessType, goals, lang } = body ?? {};
  if (
    typeof businessType !== "string" ||
    typeof goals !== "string" ||
    !businessType.trim() ||
    !goals.trim() ||
    businessType.length > 200 ||
    goals.length > 300
  ) {
    return Response.json({ error: "Invalid businessType or goals" }, { status: 400 });
  }
  if (!process.env.OPENAI_API_KEY) {
    return Response.json({ error: "Proposals are not configured" }, { status: 503 });
  }

  try {
    const completion = await new OpenAI().chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `Jsi expert na webový design a obchodní strategii pro agenturu Venvio. Na základě oboru a cílů klienta navrhni strukturu webu a doporuč jeden z balíčků (Express Start za 9 900 Kč, Express Standard za 19 900 Kč, Express Premium od 29 900 Kč). Odpověz strukturovaně a profesionálně (max. 3-4 odstavce). Použij jen HTML značky <p>, <strong>, <ul>, <li> a <h3>, bez atributů. Odpověz ${lang === "en" ? "anglicky" : "česky"}.`,
        },
        { role: "user", content: `Obor podnikání: ${businessType}\nCíle webu: ${goals}` },
      ],
      temperature: 0.7,
      max_tokens: 700,
    });
    const proposal = completion.choices[0]?.message?.content;
    if (!proposal) throw new Error("Empty proposal");
    return Response.json({ proposal: safeHtml(proposal) });
  } catch (error) {
    console.error("Proposal error:", error);
    return Response.json({ error: "AI provider error" }, { status: 502 });
  }
}
