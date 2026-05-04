import Image from "next/image";//test
import Link from "next/link";

export default function AProposPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="border-t border-divider pt-6">
        <h1 className="font-header text-[32px] leading-[109%] tracking-[-0.02em] text-primary mb-2">
          Cécile M. & le Shopayado
        </h1>
        <p className="font-body text-paragraph2 text-lg mb-8">Artiste et artisanat d&apos;art à Lyon.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
        <div className="relative aspect-[4/3] overflow-hidden bg-divider/30">
          <Image src="/images/about.png" alt="Cécile M. — Le Shopayado" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
        <div>
          <p className="font-body text-primary leading-[130%] tracking-[-0.02em] mb-4">
            Le Shopayado est né de l&apos;envie de partager un univers singulier : estampes artisanales, sérigraphies, dessins et chimères. Cécile M. y accueille le public dans son atelier-galerie sur les pentes de la Croix-Rousse.
          </p>
          <p className="font-body text-primary leading-[130%] tracking-[-0.02em]">
            Chaque pièce est réalisée avec soin, en petites séries ou sur commande. Bienvenue dans l&apos;antre.
          </p>
        </div>
      </div>
      <div className="p-6 border border-divider bg-background">
        <p className="font-header font-medium text-primary mb-2">Adresse & horaires</p>
        <p className="font-body text-paragraph2 text-[14px] leading-[130%]">63 montée de la Grande Côte, 69001 Lyon</p>
        <p className="font-body text-paragraph2 text-[14px] leading-[130%]">Métro A et C, arrêt Hôtel de Ville</p>
        <p className="font-body text-paragraph2 text-[14px] leading-[130%] mt-1">Jeudi–Samedi 11h–19h</p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center mt-4 px-3.5 py-2.5 h-9 bg-paragraph2 rounded-button font-body text-[14px] leading-[100%] text-white hover:bg-accent2 hover:text-primary transition-colors w-fit"
        >
          Nous contacter
        </Link>
      </div>
    </div>
  );
}
