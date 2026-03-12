import Link from "next/link";

export default function CommandeSuccesPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <h1 className="font-heading text-2xl font-semibold text-secondary mb-4">Commande enregistrée</h1>
      <p className="text-secondary/80 mb-8">Merci pour votre commande. Nous vous recontacterons pour confirmer et organiser l&apos;envoi ou le retrait.</p>
      <Link href="/boutique" className="inline-block px-8 py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90">
        Retour à la boutique
      </Link>
    </div>
  );
}
