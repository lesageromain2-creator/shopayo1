"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const OEUVRES = [
  { slug: "oeuvre-1", title: "Harmonie minérale et végétale", image: "/images/gallery-1.png", technique: "Sérigraphie · Chimères", year: "2025" },
  { slug: "oeuvre-2", title: "Beauté des conifères", image: "/images/gallery-2.png", technique: "Estampe", year: "2025" },
  { slug: "oeuvre-3", title: "Accents d'hortensias", image: "/images/gallery-3.png", technique: "Dessin", year: "2025" },
  { slug: "oeuvre-4", title: "Détail végétal ornemental", image: "/images/gallery-4.png", technique: "Sérigraphie", year: "2025" },
  { slug: "oeuvre-5", title: "Plante ornementale", image: "/images/gallery-5.png", technique: "Estampe · Chimères", year: "2025" },
  { slug: "oeuvre-6", title: "Floraison élégante", image: "/images/gallery-6.png", technique: "Dessin", year: "2025" },
  { slug: "oeuvre-7", title: "Installation et design", image: "/images/gallery-1.png", technique: "Sérigraphie", year: "2025" },
  { slug: "oeuvre-8", title: "Détail méticuleux", image: "/images/gallery-2.png", technique: "Estampe", year: "2025" },
  { slug: "oeuvre-9", title: "Jardin, plantation, installations", image: "/images/gallery-3.png", technique: "Chimères", year: "2025" },
];

export default function GaleriePage() {
  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-[100px] flex flex-col gap-8 md:gap-[100px]">
      <div className="border-t border-divider pt-6">
        <h1 className="font-header text-[32px] leading-[109%] tracking-[-0.02em] text-primary mb-2">
          Galerie
        </h1>
        <p className="font-body text-paragraph2 text-[16px] leading-[130%] tracking-[-0.02em]">
          Toutes les œuvres de l&apos;atelier. Estampes, sérigraphies, dessins.
        </p>
      </div>

      {/* Row 1 — Grande image + paire */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-4">
        <div className="flex flex-col lg:flex-row items-start gap-2.5 lg:gap-2.5 flex-1">
          <Link href={`/galerie/${OEUVRES[0].slug}`} className="block relative w-full lg:w-[539px] h-[300px] lg:h-[403px] overflow-hidden group flex-shrink-0">
            <Image src={OEUVRES[0].image} alt={OEUVRES[0].title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="(max-width:1024px) 100vw, 539px" />
          </Link>
          <div className="flex flex-col gap-1.5 w-[180px]">
            <p className="font-body text-paragraph2 text-2xl leading-[110%] tracking-[-0.02em]">
              {OEUVRES[0].title}
            </p>
            <div className="flex flex-col gap-0.5">
              <p className="font-body text-accent1 text-caption-1 font-medium">{OEUVRES[0].technique}</p>
              <p className="font-body text-accent1 text-caption-1 font-medium">{OEUVRES[0].year}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-row items-center gap-4 lg:gap-10 flex-shrink-0">
          <div className="flex flex-col gap-2.5 w-[200px] lg:w-[251px]">
            <Link href={`/galerie/${OEUVRES[1].slug}`} className="block relative w-full aspect-square max-h-[201px] overflow-hidden group">
              <Image src={OEUVRES[1].image} alt={OEUVRES[1].title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="200px" />
            </Link>
            <div className="flex flex-col gap-1.5">
              <p className="font-body text-paragraph2 text-[16px] leading-[130%] tracking-[-0.02em]">{OEUVRES[1].title}</p>
              <p className="font-body text-accent1 text-caption-1 font-medium">{OEUVRES[1].technique} · {OEUVRES[1].year}</p>
            </div>
          </div>
          <div className="flex flex-col gap-2.5 w-[200px] lg:w-[201px]">
            <Link href={`/galerie/${OEUVRES[2].slug}`} className="block relative w-full aspect-square max-h-[201px] overflow-hidden group">
              <Image src={OEUVRES[2].image} alt={OEUVRES[2].title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="200px" />
            </Link>
            <div className="flex flex-col gap-1.5">
              <p className="font-body text-paragraph2 text-[16px] leading-[130%] tracking-[-0.02em]">{OEUVRES[2].title}</p>
              <p className="font-body text-accent1 text-caption-1 font-medium">{OEUVRES[2].technique} · {OEUVRES[2].year}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grille 3 colonnes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {OEUVRES.slice(3).map((o, i) => (
          <motion.div
            key={o.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="flex flex-col gap-2"
          >
            <Link href={`/galerie/${o.slug}`} className="group block">
              <div className="aspect-square max-w-[400px] mx-auto lg:max-w-none relative overflow-hidden bg-divider/30 mb-2">
                <Image
                  src={o.image}
                  alt={o.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                />
              </div>
              <p className="font-body text-paragraph2 text-lg md:text-xl leading-[130%] tracking-[-0.02em]">
                {o.title}
              </p>
              <p className="font-body text-accent1 text-caption-1 font-medium">
                {o.technique} · {o.year}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
