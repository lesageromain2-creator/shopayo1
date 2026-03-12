"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const ATELIERS = [
  { slug: "initiation-serigraphie", title: "Initiation à la sérigraphie", duration: "3h", price: "Sur demande", technique: "Sérigraphie", image: "/images/shopayo/process4.jpg" },
  { slug: "atelier-dessin", title: "Atelier dessin & chimères", duration: "2h", price: "Sur demande", technique: "Dessin", image: "/images/shopayo/dessin.png" },
];

export default function AteliersPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="border-t border-divider pt-6">
        <h1 className="font-header text-[32px] leading-[109%] tracking-[-0.02em] text-primary mb-2">
          Ateliers & workshops
        </h1>
        <p className="font-body text-paragraph2 text-[14px] md:text-base leading-[130%] mb-12">
          Initiation à la sérigraphie et techniques d&apos;atelier. Sur réservation.
        </p>
      </div>

      <div className="grid gap-8 md:gap-10">
        {ATELIERS.map((a, i) => (
          <motion.article
            key={a.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="border border-divider overflow-hidden bg-background"
          >
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative aspect-[16/10] w-full min-h-[200px]">
                <Image src={a.image} alt={a.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <h2 className="font-header text-xl font-medium text-primary mb-2">{a.title}</h2>
                <p className="font-body text-paragraph2 text-[14px] mb-2">{a.technique} · {a.duration}</p>
                <p className="font-body text-accent1 font-medium mb-4">{a.price}</p>
                <Link
                  href={`/ateliers/${a.slug}`}
                  className="inline-flex items-center justify-center w-fit px-3.5 py-2.5 h-9 bg-paragraph2 rounded-button font-body text-[14px] text-white hover:bg-accent2 hover:text-primary transition-colors"
                >
                  Voir l&apos;atelier et réserver
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <p className="font-body text-paragraph2 text-[14px] mt-10">
        Pour toute question : <a href="mailto:contact@leshopayado.fr" className="text-accent1 hover:underline">contact@leshopayado.fr</a> — 06 25 12 44 47
      </p>
    </div>
  );
}
