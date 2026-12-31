# Venvio

Web agentury Venvio ([venvio.dev](https://venvio.dev)), postavený na Next.js.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Kde co je

| Co chcete změnit | Soubor |
| --- | --- |
| Texty (čeština i angličtina) | `src/lib/content.ts` |
| Ceny balíčků, doplňky a výpočet kalkulačky | `src/lib/pricing.ts` |
| Obchodní podmínky a ochrana údajů | `src/lib/legal.ts` |
| Barvy, písmo a vzhled | `src/app/globals.css` |
| Sekce hlavní stránky a jejich pořadí | `src/app/page.tsx`, `src/components/` |
| AI chat a AI návrh | `src/app/api/` |

Ceny v textech AI chatu a AI návrhu jsou zapsané přímo v `src/app/api/`, při změně ceníku je upravte také.

## Proměnné prostředí

- `OPENAI_API_KEY`: potřebuje ho AI chat a AI návrh. Bez něj oba návštěvníka odkážou na kontakt.

Složka `_legacy/` je archiv původní statické verze a na webu se nepoužívá.
