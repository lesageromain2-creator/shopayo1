import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

const ATELIERS: Record<string, { title: string; duration: string; price: string; technique: string; description: string; maxParticipants: number; image: string }> = {
  "initiation-serigraphie": { title: "Initiation à la sérigraphie", duration: "3h", price: "Sur demande", technique: "Sérigraphie", description: "Découverte du procédé sérigraphique : préparation des écrans, encrage, tirages. Chaque participant repart avec ses réalisations.", maxParticipants: 6, image: "/images/shopayo/process5.jpg" },
  "atelier-dessin": { title: "Atelier dessin & chimères", duration: "2h", price: "Sur demande", technique: "Dessin", description: "Atelier créatif autour du thème des chimères. Matériel fourni. Tous niveaux.", maxParticipants: 8, image: "/images/shopayo/dessin2.png" },
};

export default async function AtelierPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ATELIERS[slug];
  if (!a) notFound();
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 md:py-16">
      <Link href="/ateliers" className="font-body text-accent1 font-medium hover:underline mb-6 inline-block text-[14px]">← Ateliers</Link>
      <div className="border-t border-divider pt-6">
        <h1 className="font-header text-[32px] leading-[109%] tracking-[-0.02em] text-primary mb-2">{a.title}</h1>
        <p className="font-body text-paragraph2 text-[14px] mb-4">{a.technique} · {a.duration} · {a.maxParticipants} participants max</p>
        <p className="font-body text-accent1 font-medium mb-6">{a.price}</p>
      </div>
      <div className="relative aspect-[16/10] max-w-2xl overflow-hidden border border-divider mb-8">
        <Image src={a.image} alt={a.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 672px" />
      </div>
      <p className="font-body text-primary text-[14px] leading-[130%] mb-8">{a.description}</p>
      <Link
        href="/contact"
        className="inline-flex items-center justify-center px-6 py-2.5 h-9 bg-paragraph2 rounded-button font-body text-[14px] text-white hover:bg-accent2 hover:text-primary transition-colors"
      >
        Réserver par contact
      </Link>
      <p className="font-body text-paragraph2 text-[14px] mt-4">Indiquez dans votre message l&apos;atelier « {a.title} » et vos disponibilités.</p>
    </div>
  );
}
