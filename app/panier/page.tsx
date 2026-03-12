import Link from "next/link";

export default function PanierPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <h1 className="font-heading text-2xl font-semibold text-secondary mb-4">Panier</h1>
      <p className="text-secondary/80 mb-8">Votre panier est vide. Parcourir la boutique pour ajouter des œuvres.</p>
      <Link href="/boutique" className="inline-block px-8 py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90">
        Voir la boutique
      </Link>
      <p className="text-secondary/60 text-sm mt-6">Pour toute commande, vous pouvez aussi nous contacter directement.</p>
      <Link href="/contact" className="block mt-2 text-accent font-medium hover:underline">Nous contacter</Link>
    </div>
  );
}
