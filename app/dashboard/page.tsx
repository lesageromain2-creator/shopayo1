import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <h1 className="font-heading text-2xl font-semibold text-secondary mb-4">Espace client</h1>
      <p className="text-secondary/80 mb-8">Consultez vos commandes et vos certificats d&apos;authenticité. Connexion à venir (Better Auth).</p>
      <Link href="/contact" className="inline-block px-8 py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90">
        Nous contacter
      </Link>
    </div>
  );
}
