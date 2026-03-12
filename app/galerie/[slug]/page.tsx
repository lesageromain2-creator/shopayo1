import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const OEUVRES: Record<string, { title: string; image: string; technique: string; dimensions?: string; edition?: string; price?: string; priceOnRequest?: boolean; description: string }> = {
  "oeuvre-1": { title: "Œuvre phare 1", image: "/images/gallery-1.png", technique: "Sérigraphie", dimensions: "40 × 50 cm", edition: "3/15", price: "Sur demande", priceOnRequest: true, description: "Estampe artisanale, tirage numéroté. Série Chimères." },
  "oeuvre-2": { title: "Œuvre phare 2", image: "/images/gallery-2.png", technique: "Estampe", dimensions: "30 × 40 cm", edition: "5/20", priceOnRequest: true, description: "Création unique, atelier Le Shopayado." },
  "oeuvre-3": { title: "Œuvre phare 3", image: "/images/gallery-3.png", technique: "Dessin", dimensions: "50 × 65 cm", description: "Dessin original, encres et papiers." },
  "oeuvre-4": { title: "Œuvre 4", image: "/images/gallery-4.png", technique: "Sérigraphie", description: "Sérigraphie multi-couleurs." },
  "oeuvre-5": { title: "Œuvre 5", image: "/images/gallery-5.png", technique: "Estampe", description: "Estampe artisanale." },
  "oeuvre-6": { title: "Œuvre 6", image: "/images/gallery-6.png", technique: "Dessin", description: "Dessin, chimères." },
};

export default async function OeuvrePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const o = OEUVRES[slug];
  if (!o) notFound();
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <Link href="/galerie" className="text-accent font-medium hover:underline mb-6 inline-block">← Galerie</Link>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-primary/20">
          <Image src={o.image} alt={o.title} fill className="object-cover" sizes="50vw" priority />
        </div>
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-semibold text-secondary mb-4">{o.title}</h1>
          <p className="text-secondary/80 mb-4">{o.description}</p>
          <dl className="space-y-2 text-sm text-secondary/80">
            <dt className="font-medium text-secondary">Technique</dt>
            <dd>{o.technique}</dd>
            {o.dimensions && (
              <>
                <dt className="font-medium text-secondary">Dimensions</dt>
                <dd>{o.dimensions}</dd>
              </>
            )}
            {o.edition && (
              <>
                <dt className="font-medium text-secondary">Tirage</dt>
                <dd>{o.edition}</dd>
              </>
            )}
            {(o.price || o.priceOnRequest) && (
              <>
                <dt className="font-medium text-secondary">Prix</dt>
                <dd>{o.priceOnRequest ? "Sur demande" : o.price}</dd>
              </>
            )}
          </dl>
          <div className="mt-8 flex gap-4">
            <Link href="/boutique" className="px-6 py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90">
              Voir en boutique
            </Link>
            <Link href="/contact" className="px-6 py-3 border border-secondary text-secondary font-semibold rounded-lg hover:bg-secondary/10">
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
