import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const PRODUITS: Record<string, { title: string; image: string; price: string; technique: string; description: string }> = {
  "oeuvre-1": { title: "Œuvre 1", image: "/images/gallery-1.png", price: "Sur demande", technique: "Sérigraphie", description: "Estampe artisanale, tirage numéroté. Contactez-nous pour le prix et l'achat." },
  "oeuvre-2": { title: "Œuvre 2", image: "/images/gallery-2.png", price: "Sur demande", technique: "Estampe", description: "Création atelier Le Shopayado." },
  "oeuvre-3": { title: "Œuvre 3", image: "/images/gallery-3.png", price: "Sur demande", technique: "Dessin", description: "Dessin original." },
  "oeuvre-4": { title: "Œuvre 4", image: "/images/gallery-4.png", price: "Sur demande", technique: "Sérigraphie", description: "Sérigraphie." },
  "oeuvre-5": { title: "Œuvre 5", image: "/images/gallery-5.png", price: "Sur demande", technique: "Estampe", description: "Estampe." },
  "oeuvre-6": { title: "Œuvre 6", image: "/images/gallery-6.png", price: "Sur demande", technique: "Dessin", description: "Dessin." },
};

export default async function ProduitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUITS[slug];
  if (!p) notFound();
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <Link href="/boutique" className="text-accent font-medium hover:underline mb-6 inline-block">← Boutique</Link>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-primary/20">
          <Image src={p.image} alt={p.title} fill className="object-cover" sizes="50vw" />
        </div>
        <div>
          <h1 className="font-heading text-2xl font-semibold text-secondary mb-2">{p.title}</h1>
          <p className="text-secondary/60 text-sm mb-4">{p.technique}</p>
          <p className="text-accent text-xl font-semibold mb-6">{p.price}</p>
          <p className="text-secondary/80 mb-8">{p.description}</p>
          <Link href="/contact" className="inline-block px-8 py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90">
            Nous contacter pour acheter
          </Link>
          <p className="text-secondary/60 text-sm mt-4">Paiement possible en galerie ou sur demande (virement, chèque).</p>
        </div>
      </div>
    </div>
  );
}
