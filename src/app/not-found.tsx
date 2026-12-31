import Link from "next/link";

export default function NotFound() {
  return (
    <main id="obsah" className="wrap legal">
      <h1>Tuhle stránku jsme nenašli</h1>
      <p className="lead">Odkaz je nejspíš starý nebo má překlep.</p>
      <Link href="/" className="btn btn-primary">
        Na hlavní stránku
      </Link>
    </main>
  );
}
