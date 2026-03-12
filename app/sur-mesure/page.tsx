"use client";

import { useState } from "react";
import { postCustomOrder } from "@/lib/api";
import Image from "next/image";

export default function SurMesurePage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", project_type: "serigraphie", dimensions: "", budget_range: "", description: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await postCustomOrder({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        project_type: form.project_type,
        dimensions: form.dimensions || undefined,
        budget_range: form.budget_range || undefined,
        description: form.description,
      });
      setSent(true);
      setForm({ ...form, name: "", email: "", phone: "", dimensions: "", budget_range: "", description: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'envoi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="border-t border-divider pt-6">
        <h1 className="font-header text-[32px] leading-[109%] tracking-[-0.02em] text-primary mb-2">
          Commandes sur mesure
        </h1>
        <p className="font-body text-paragraph2 text-[14px] md:text-base leading-[130%] mb-8">
          Fresques, sérigraphies, tirages personnalisés. Décrivez votre projet et nous vous recontacterons pour un devis.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-start">
        <div className="relative aspect-[4/3] md:aspect-square overflow-hidden border border-divider">
          <Image
            src="/images/shopayo/process1.jpg"
            alt="Atelier sérigraphie"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div>
          {sent && <p className="font-body text-accent1 font-medium mb-4">Demande envoyée. Nous vous recontacterons rapidement.</p>}
          {error && <p className="font-body text-red-600 font-medium mb-4">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block font-label text-[12px] font-medium text-primary mb-1">Nom *</label>
              <input id="name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2 border border-divider bg-background text-primary font-body text-[14px]" />
            </div>
            <div>
              <label htmlFor="email" className="block font-label text-[12px] font-medium text-primary mb-1">Email *</label>
              <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2 border border-divider bg-background text-primary font-body text-[14px]" />
            </div>
            <div>
              <label htmlFor="phone" className="block font-label text-[12px] font-medium text-primary mb-1">Téléphone</label>
              <input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-2 border border-divider bg-background text-primary font-body text-[14px]" />
            </div>
            <div>
              <label htmlFor="project_type" className="block font-label text-[12px] font-medium text-primary mb-1">Type de projet *</label>
              <select id="project_type" value={form.project_type} onChange={(e) => setForm({ ...form, project_type: e.target.value })} className="w-full px-4 py-2 border border-divider bg-background text-primary font-body text-[14px]">
                <option value="serigraphie">Sérigraphie</option>
                <option value="fresque">Fresque</option>
                <option value="dessin">Dessin</option>
                <option value="tirage-serie">Tirage / série</option>
              </select>
            </div>
            <div>
              <label htmlFor="dimensions" className="block font-label text-[12px] font-medium text-primary mb-1">Dimensions (indicatif)</label>
              <input id="dimensions" type="text" value={form.dimensions} onChange={(e) => setForm({ ...form, dimensions: e.target.value })} placeholder="ex. 40 × 50 cm" className="w-full px-4 py-2 border border-divider bg-background text-primary font-body text-[14px] placeholder-paragraph2/50" />
            </div>
            <div>
              <label htmlFor="budget_range" className="block font-label text-[12px] font-medium text-primary mb-1">Fourchette budgétaire</label>
              <input id="budget_range" type="text" value={form.budget_range} onChange={(e) => setForm({ ...form, budget_range: e.target.value })} placeholder="ex. 200–500 €" className="w-full px-4 py-2 border border-divider bg-background text-primary font-body text-[14px] placeholder-paragraph2/50" />
            </div>
            <div>
              <label htmlFor="description" className="block font-label text-[12px] font-medium text-primary mb-1">Description du projet *</label>
              <textarea id="description" required rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Décrivez votre projet..." className="w-full px-4 py-2 border border-divider bg-background text-primary font-body text-[14px] placeholder-paragraph2/50 resize-none" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-2.5 h-9 bg-paragraph2 font-body text-[14px] leading-[100%] text-white rounded-button hover:bg-accent2 hover:text-primary transition-colors disabled:opacity-50">
              {loading ? "Envoi…" : "Envoyer la demande"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
