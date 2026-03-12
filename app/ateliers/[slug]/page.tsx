import Link from "next/link";
import { notFound } from "next/navigation";

const ATELIERS: Record<string, { title: string; duration: string; price: string; technique: string; description: string; maxParticipants: number }> = {
  "initiation-serigraphie": { title: "Initiation à la sérigraphie", duration: "3h", price: "Sur demande", technique: "Sérigraphie", description: "Découverte du procédé sérigraphique : préparation des écrans, encrage, tirages. Chaque participant repart avec ses réalisations.", maxParticipants: 6 },
  "atelier-dessin": { title: "Atelier dessin & chimères", duration: "2h", price: "Sur demande", technique: "Dessin", description: "Atelier créatif autour du thème des chimères. Matériel fourni. Tous niveaux.", maxParticipants: 8 },
};

export default async function AtelierPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ATELIERS[slug];
  if (!a) notFound();
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <Link href="/ateliers" className="text-accent font-medium hover:underline mb-6 inline-block">← Ateliers</Link>
      <h1 className="font-heading text-2xl font-semibold text-secondary mb-4">{a.title}</h1>
      <p className="text-secondary/60 text-sm mb-4">{a.technique} · {a.duration} · {a.maxParticipants} participants max</p>
      <p className="text-accent font-semibold mb-6">{a.price}</p>
      <p className="text-secondary/80 mb-8">{a.description}</p>
      <Link href="/contact" className="inline-block px-8 py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90">
        Réserver par contact
      </Link>
      <p className="text-secondary/60 text-sm mt-4">Indiquez dans votre message l&apos;atelier « {a.title} » et vos disponibilités.</p>
    </div>
  );
}
