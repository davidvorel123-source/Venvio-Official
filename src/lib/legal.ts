import type { Lang } from "./store";

export type LegalDoc = {
  title: string;
  sections: { heading: string; text: string; items?: string[] }[];
};

export const legal: Record<"terms" | "privacy", Record<Lang, LegalDoc>> = {
  "terms": {
    "cs": {
      "title": "Obchodní podmínky",
      "sections": [
        {
          "heading": "1. Úvodní ustanovení",
          "text": "Tyto obchodní podmínky upravují vzájemná práva a povinnosti mezi poskytovatelem (Venvio) a klientem při vývoji webových stránek, SaaS aplikací, AI chatbotů a poskytování souvisejících služeb."
        },
        {
          "heading": "2. Objednávka a uzavření smlouvy",
          "text": "Smlouva o dílo je uzavřena potvrzením objednávky klientem (elektronicky přes formulář či e-mail). Po uzavření smlouvy může poskytovatel požadovat úhradu zálohy ve výši až 50 % z celkové ceny díla."
        },
        {
          "heading": "3. Realizace díla a předání",
          "text": "Poskytovatel se zavazuje dodat dílo v dohodnutém termínu. Klient je povinen poskytnout potřebnou součinnost (dodání textů, přístupů apod.). Při prodlení klienta s dodáním podkladů se termín dokončení adekvátně prodlužuje."
        },
        {
          "heading": "4. Platební podmínky",
          "text": "Doplatek celkové ceny je splatný po předání a schválení hotového díla klientem. Splatnost faktur je standardně 14 dní, není-li dohodnuto jinak."
        },
        {
          "heading": "5. Autorská práva a licence",
          "text": "Až do úplného zaplacení ceny díla zůstává dílo i veškerá majetková práva k němu majetkem poskytovatele. Po úplném zaplacení přechází na klienta výhradní a neomezená licence k užívání díla pro jeho účely."
        },
        {
          "heading": "6. Odpovědnost za vady a záruka",
          "text": "Poskytovatel poskytuje na své dílo záruku 6 měsíců na skryté softwarové chyby. Záruka se nevztahuje na chyby způsobené pozdějším zásahem klienta nebo třetí strany do zdrojového kódu či administrace."
        }
      ]
    },
    "en": {
      "title": "Terms of Service",
      "sections": [
        {
          "heading": "1. Introductory Provisions",
          "text": "These terms govern the mutual rights and obligations between the provider (Venvio) and the client in the development of websites, SaaS applications, AI chatbots, and the provision of related services."
        },
        {
          "heading": "2. Order and Contract Conclusion",
          "text": "The contract for work is concluded upon the client's confirmation of the order (electronically via form or email). Upon conclusion of the contract, the provider may request an advance payment of up to 50% of the total price."
        },
        {
          "heading": "3. Project Execution and Delivery",
          "text": "The provider commits to delivering the work within the agreed timeframe. The client is obliged to provide necessary cooperation (supplying texts, access, etc.). If the client delays providing materials, the completion deadline is proportionally extended."
        },
        {
          "heading": "4. Payment Terms",
          "text": "The remaining balance is due upon delivery and approval of the completed work by the client. The standard invoice maturity is 14 days unless agreed otherwise."
        },
        {
          "heading": "5. Copyright and Licensing",
          "text": "Until full payment of the project price, the work and all property rights remain the property of the provider. Upon full payment, the client receives an exclusive and unlimited license to use the work."
        },
        {
          "heading": "6. Warranty and Liability",
          "text": "The provider offers a 6-month warranty on hidden software defects. The warranty does not cover defects caused by subsequent interference by the client or third parties with the source code or administration."
        }
      ]
    }
  },
  "privacy": {
    "cs": {
      "title": "Ochrana osobních údajů (GDPR)",
      "sections": [
        {
          "heading": "1. Správce osobních údajů",
          "text": "Správcem vašich osobních údajů je agentura Venvio. Vaše soukromí bereme vážně a s daty nakládáme v souladu s nařízením GDPR a platnými zákony ČR."
        },
        {
          "heading": "2. Jaké údaje zpracováváme",
          "text": "Zpracováváme pouze údaje, které nám sami poskytnete při odeslání poptávky, registraci nebo uzavření smlouvy. Jedná se zejména o: Jméno a příjmení (nebo název firmy), e-mailovou adresu, telefonní číslo, IČO/DIČ a fakturační adresu."
        },
        {
          "heading": "3. Účel zpracování údajů",
          "text": "Vaše údaje používáme výhradně za účelem:",
          "items": [
            "Zpracování vaší poptávky a nacenění projektu",
            "Plnění smlouvy a realizace vývoje softwaru",
            "Vystavení faktur a plnění zákonných účetních povinností",
            "Komunikace týkající se podpory a servisu vašich aplikací"
          ]
        },
        {
          "heading": "4. Zabezpečení a sdílení dat",
          "text": "Osobní údaje neprodáváme ani nesdílíme s žádnými třetími stranami pro marketingové účely. K údajům mají přístup pouze prověření členové týmu Venvio a případně externí poskytovatelé nezbytných služeb (např. účetní software)."
        },
        {
          "heading": "5. Vaše práva",
          "text": "Podle nařízení GDPR máte právo požadovat informaci o tom, jaké vaše údaje zpracováváme, vyžádat si jejich aktualizaci, opravu nebo úplný výmaz z naší databáze. Pro uplatnění těchto práv nás prosím kontaktujte na našem e-mailu."
        }
      ]
    },
    "en": {
      "title": "Privacy Policy (GDPR)",
      "sections": [
        {
          "heading": "1. Data Controller",
          "text": "The data controller of your personal data is the Venvio agency. We take your privacy seriously and handle data in accordance with GDPR regulations."
        },
        {
          "heading": "2. What Data We Process",
          "text": "We only process data you provide to us when submitting an inquiry, registering, or concluding a contract. This primarily includes: Name and surname (or company name), email address, phone number, VAT ID, and billing address."
        },
        {
          "heading": "3. Purpose of Processing",
          "text": "We use your data exclusively for:",
          "items": [
            "Processing your inquiry and project pricing",
            "Contract fulfillment and software development execution",
            "Issuing invoices and fulfilling legal accounting obligations",
            "Communication regarding support and service of your applications"
          ]
        },
        {
          "heading": "4. Data Security and Sharing",
          "text": "We do not sell or share personal data with any third parties for marketing purposes. Only verified Venvio team members and, if necessary, external service providers (e.g., accounting software) have access to the data."
        },
        {
          "heading": "5. Your Rights",
          "text": "Under GDPR, you have the right to request information about what data we process, request its update, correction, or complete deletion from our database. To exercise these rights, please contact us via email."
        }
      ]
    }
  }
};
