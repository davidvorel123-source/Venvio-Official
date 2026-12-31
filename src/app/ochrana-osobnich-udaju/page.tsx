import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Ochrana osobních údajů",
  description: "Jak Venvio zpracovává a chrání osobní údaje podle GDPR.",
  alternates: { canonical: "/ochrana-osobnich-udaju" },
};

export default function Page() {
  return <LegalPage doc="privacy" />;
}
