"use client";
import { motion } from "framer-motion";

const EXPOS = [
  { title: "Le Shopayado — Galerie permanente", location: "63 montée de la Grande Côte, Lyon", period: "Permanent", description: "Œuvres de Cécile M. en exposition et vente à l'atelier-galerie." },
];

export default function ExpositionsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-semibold text-secondary mb-4">Expositions</h1>
      <p className="text-secondary/80 mb-12">Passées et à venir.</p>
      <div className="space-y-8">
        {EXPOS.map((e, i) => (
          <motion.article
            key={e.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-xl bg-primary/30 border border-accent/20"
          >
            <h2 className="font-heading text-xl font-semibold text-secondary mb-2">{e.title}</h2>
            <p className="text-secondary/60 text-sm mb-1">{e.location}</p>
            <p className="text-accent text-sm font-medium mb-3">{e.period}</p>
            <p className="text-secondary/80">{e.description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
