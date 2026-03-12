"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const PRODUITS = [
  { slug: "oeuvre-1", title: "Œuvre 1", image: "/images/gallery-1.png", price: "Sur demande", technique: "Sérigraphie" },
  { slug: "oeuvre-2", title: "Œuvre 2", image: "/images/gallery-2.png", price: "Sur demande", technique: "Estampe" },
  { slug: "oeuvre-3", title: "Œuvre 3", image: "/images/gallery-3.png", price: "Sur demande", technique: "Dessin" },
  { slug: "oeuvre-4", title: "Œuvre 4", image: "/images/gallery-4.png", price: "Sur demande", technique: "Sérigraphie" },
  { slug: "oeuvre-5", title: "Œuvre 5", image: "/images/gallery-5.png", price: "Sur demande", technique: "Estampe" },
  { slug: "oeuvre-6", title: "Œuvre 6", image: "/images/gallery-6.png", price: "Sur demande", technique: "Dessin" },
];

export default function BoutiquePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl md:text-4xl font-semibold text-secondary mb-4">Boutique</h1>
      <p className="text-secondary/80 mb-12">Estampes, sérigraphies et tirages. Paiement sécurisé.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {PRODUITS.map((p, i) => (
          <motion.div key={p.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Link href={`/boutique/${p.slug}`} className="group block">
              <div className="aspect-[4/5] relative overflow-hidden rounded-lg bg-primary/20 mb-3">
                <Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
              <p className="font-heading font-medium text-secondary">{p.title}</p>
              <p className="text-sm text-secondary/60">{p.technique}</p>
              <p className="text-accent font-semibold mt-1">{p.price}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
