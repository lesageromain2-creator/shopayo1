import Link from "next/link";

export default function CommandePage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      <h1 className="font-heading text-2xl font-semibold text-secondary mb-4">Commande</h1>
      <p className="text-secondary/80 mb-8">Le checkout en ligne sera connecté à Stripe. En attendant, passez par le panier ou contactez-nous pour finaliser votre achat.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/panier" className="px-6 py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90">Voir le panier</Link>
        <Link href="/contact" className="px-6 py-3 border border-secondary text-secondary font-semibold rounded-lg hover:bg-secondary/10">Nous contacter</Link>
      </div>
    </div>
  );
}
