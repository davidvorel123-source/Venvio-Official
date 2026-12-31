import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Obchodní podmínky",
  description: "Obchodní podmínky pro tvorbu webů, aplikací a AI řešení od Venvio.",
  alternates: { canonical: "/obchodni-podminky" },
};

export default function Page() {
  return <LegalPage doc="terms" />;
}
