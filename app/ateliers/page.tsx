"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const ATELIERS = [
  { slug: "initiation-serigraphie", title: "Initiation à la sérigraphie", duration: "3h", price: "Sur demande", technique: "Sérigraphie" },
  { slug: "atelier-dessin", title: "Atelier dessin & chimères", duration: "2h", price: "Sur demande", technique: "Dessin" },
];

export default function AteliersPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-semibold text-secondary mb-4">Ateliers & workshops</h1>
      <p className="text-secondary/80 mb-12">Initiation à la sérigraphie et techniques d&apos;atelier. Sur réservation.</p>
      <div className="grid gap-8">
        {ATELIERS.map((a, i) => (
          <motion.article
            key={a.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-xl bg-primary/30 border border-accent/20"
          >
            <h2 className="font-heading text-xl font-semibold text-secondary mb-2">{a.title}</h2>
            <p className="text-secondary/60 text-sm mb-2">{a.technique} · {a.duration}</p>
            <p className="text-accent font-medium mb-4">{a.price}</p>
            <Link href={`/ateliers/${a.slug}`} className="text-accent font-medium hover:underline">
              Voir l&apos;atelier et réserver →
            </Link>
          </motion.article>
        ))}
      </div>
      <p className="text-secondary/60 text-sm mt-8">Pour toute question : <a href="mailto:contact@leshopayado.fr" className="text-accent hover:underline">contact@leshopayado.fr</a> — 06 25 12 44 47</p>
    </div>
  );
}
