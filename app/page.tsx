"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AvisCarousel from "@/components/shopayado/AvisCarousel";
import MediaCarousel from "@/components/shopayado/MediaCarousel";
import InfoCard from "@/components/shopayado/InfoCard";

const FEATURED = [
  { slug: "oeuvre-1", image: "/images/gallery-1.png", title: "Œuvre phare 1", subtitle: "Estampes · Chimères", year: "2025" },
  { slug: "oeuvre-2", image: "/images/gallery-2.png", title: "Œuvre phare 2", subtitle: "Sérigraphie", year: "2025" },
  { slug: "oeuvre-3", image: "/images/gallery-3.png", title: "Œuvre phare 3", subtitle: "Dessin", year: "2025" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col items-center w-full max-w-[1280px] mx-auto">
      {/* Image section 1 — Hero avec overlay card */}
      <section className="w-full flex flex-col items-end pt-9 md:pt-36">
        <div className="w-full flex flex-col gap-2.5">
          <div className="px-2.5 md:px-10 py-2 min-h-[64px] flex items-center">
            <p className="font-body text-[16px] leading-[130%] tracking-[-0.02em] text-backgroundDark">
              Atelier et galerie — Estampes artisanales, jolis dessins. Depuis plus de 30 ans.
            </p>
          </div>
          <div className="w-full h-[400px] md:h-[800px] relative flex justify-end items-end">
            <Image
              src="/images/hero.png"
              alt="Le Shopayado — Chimères"
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
            <div className="absolute left-0 bottom-0 z-10">
              <InfoCard title="Le Shopayado — Chimères" subtitle="Atelier & galerie · Lyon" year="2025" />
            </div>
          </div>
        </div>
      </section>

      {/* Image section 2 — Project + texte + View Gallery */}
      <section className="w-full max-w-[1280px] flex flex-col md:flex-row justify-center items-center py-8 md:py-36 gap-0">
        <div className="w-full md:w-1/2 max-w-[640px] flex flex-col gap-2.5">
          <Link href="/galerie" className="block relative w-full h-[320px] md:h-[662px] overflow-hidden group">
            <Image src={FEATURED[0].image} alt={FEATURED[0].title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="(max-width:768px) 100vw, 640px" />
            <div className="absolute left-0 bottom-0 z-10">
              <InfoCard title={FEATURED[0].title} subtitle={FEATURED[0].subtitle} year={FEATURED[0].year} />
            </div>
          </Link>
        </div>
        <div className="w-full md:w-1/2 max-w-[640px] flex flex-col items-start px-4 md:px-10 py-6 md:py-0 gap-5">
          <p className="font-body text-paragraph2 text-[20px] md:text-2xl leading-[110%] tracking-[-0.02em] max-w-[626px]">
            Galerie et atelier sur les pentes de la Croix-Rousse. Estampes artisanales, sérigraphies, dessins et créations uniques. Taxidermiste de chimères : un univers entre art et curiosité.
          </p>
          <Link
            href="/galerie"
            className="inline-flex items-center justify-center px-3.5 py-2.5 h-9 bg-paragraph2 rounded-button font-body text-[14px] leading-[100%] tracking-[-0.01em] text-white hover:bg-accent2 hover:text-primary transition-colors"
          >
            Voir la galerie
          </Link>
        </div>
      </section>

      {/* Image section 3 — Deux blocs côte à côte */}
      <section className="w-full max-w-[1280px] flex flex-col md:flex-row items-start gap-5 pb-9 md:pb-36">
        <div className="w-full md:w-1/2 flex flex-col gap-5">
          <Link href="/galerie" className="block relative w-full h-[320px] md:h-[662px] overflow-hidden group">
            <Image src={FEATURED[1].image} alt={FEATURED[1].title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="(max-width:768px) 100vw, 640px" />
            <div className="absolute left-0 bottom-0 z-10">
              <InfoCard title={FEATURED[1].title} subtitle={FEATURED[1].subtitle} year={FEATURED[1].year} />
            </div>
          </Link>
        </div>
        <div className="w-full md:w-1/2 flex flex-col items-end gap-5">
          <div className="w-full md:max-w-[640px] flex flex-col md:flex-row justify-end gap-5">
            <div className="w-full md:w-[325px] flex flex-col gap-5">
              <Link href="/galerie" className="block relative w-full h-[240px] md:h-[331px] overflow-hidden group">
                <Image src={FEATURED[2].image} alt={FEATURED[2].title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="(max-width:768px) 100vw, 325px" />
                <div className="absolute left-0 bottom-0 z-10">
                  <InfoCard title={FEATURED[2].title} subtitle={FEATURED[2].subtitle} year={FEATURED[2].year} className="min-h-[125px]" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Image section 4 — Pleine largeur */}
      <section className="w-full max-w-[1280px] flex flex-col items-end gap-5 pb-9 md:pb-36">
        <Link href="/galerie" className="block relative w-full h-[320px] md:h-[662px] overflow-hidden group">
          <Image src="/images/hero.png" alt="Le Shopayado" fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="100vw" />
          <div className="absolute left-0 bottom-0 z-10">
            <InfoCard title="Le Shopayado — Chimères" subtitle="Atelier & galerie · Lyon" year="2025" />
          </div>
        </Link>
      </section>

      {/* Image section 5 — Petit projet + texte services + bouton */}
      <section className="w-full max-w-[1280px] flex flex-col md:flex-row items-end gap-5 py-7 md:py-28">
        <div className="w-full md:max-w-[315px] flex flex-col gap-5">
          <Link href="/galerie" className="block relative w-full h-[325px] overflow-hidden group">
            <Image src="/images/gallery-1.png" alt="Chimères" fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="315px" />
            <div className="absolute left-0 bottom-0 z-10">
              <InfoCard title="Chimères" subtitle="Estampes · Atelier" year="2025" className="min-h-[125px]" />
            </div>
          </Link>
        </div>
        <div className="w-full flex-1 flex flex-col gap-5">
          <p className="font-body text-primary text-xl md:text-2xl leading-[110%] tracking-[-0.02em] max-w-[626px]">
            Pour plus de trois décennies, notre atelier cultive un héritage d’excellence à Lyon. Expertise et savoir-faire pour chaque projet, de la vision à l’œuvre.
          </p>
          <Link
            href="/a-propos"
            className="inline-flex items-center justify-center px-3.5 py-2.5 h-9 bg-paragraph2 rounded-button font-body text-[14px] leading-[100%] tracking-[-0.01em] text-white hover:bg-accent2 hover:text-primary transition-colors w-fit"
          >
            Nos services
          </Link>
        </div>
      </section>

      {/* Carrousel médias */}
      <MediaCarousel />

      {/* Avis Google */}
      <AvisCarousel />

      {/* CTA final */}
      <section className="w-full py-16 md:py-24 px-4 bg-background border-t border-divider">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto text-center"
        >
          <h2 className="font-header text-2xl md:text-3xl font-normal text-primary tracking-[-0.02em] mb-2">Passez nous voir</h2>
          <p className="font-body text-primary/80 text-[14px] md:text-base mb-6">63 montée de la Grande Côte, Lyon 1er. Jeudi–Samedi 11h–19h.</p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-2.5 h-9 bg-paragraph2 rounded-button font-body text-[14px] leading-[100%] tracking-[-0.01em] text-white hover:bg-accent2 hover:text-primary transition-colors"
          >
            Nous contacter
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
