"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EXPOS = [
  { title: "Le Shopayado — Galerie permanente", location: "63 montée de la Grande Côte, Lyon", period: "Permanent", description: "Œuvres de Cécile M. en exposition et vente à l'atelier-galerie.", image: "/images/art/pexels-cottonbro-3778080.jpg" },
];

export default function ExpositionsPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="border-t border-divider pt-6">
        <h1 className="font-header text-[32px] leading-[109%] tracking-[-0.02em] text-primary mb-2">
          Expositions
        </h1>
        <p className="font-body text-paragraph2 text-[14px] md:text-base leading-[130%] mb-12">
          Passées et à venir.
        </p>
      </div>

      <div className="space-y-8 md:space-y-10">
        {EXPOS.map((e, i) => (
          <motion.article
            key={e.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="border border-divider overflow-hidden bg-background"
          >
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative aspect-[16/10] w-full min-h-[220px]">
                <Image src={e.image} alt={e.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <h2 className="font-header text-xl font-medium text-primary mb-2">{e.title}</h2>
                <p className="font-body text-paragraph2 text-[14px] mb-1">{e.location}</p>
                <p className="font-body text-accent1 text-[14px] font-medium mb-3">{e.period}</p>
                <p className="font-body text-primary text-[14px] leading-[130%]">{e.description}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
