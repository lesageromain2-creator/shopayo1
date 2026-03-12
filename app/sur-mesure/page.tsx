"use client";

import { useState } from "react";
import { postCustomOrder } from "@/lib/api";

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
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-semibold text-secondary mb-4">Commandes sur mesure</h1>
      <p className="text-secondary/80 mb-8">Fresques, sérigraphies, tirages personnalisés. Décrivez votre projet et nous vous recontacterons pour un devis.</p>
      {sent && <p className="text-accent font-medium mb-4">Demande envoyée. Nous vous recontacterons rapidement.</p>}
      {error && <p className="text-red-400 font-medium mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-secondary mb-1">Nom *</label>
          <input id="name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2 rounded-lg bg-primary/30 border border-accent/30 text-secondary placeholder-secondary/50" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-secondary mb-1">Email *</label>
          <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2 rounded-lg bg-primary/30 border border-accent/30 text-secondary placeholder-secondary/50" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-secondary mb-1">Téléphone</label>
          <input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-2 rounded-lg bg-primary/30 border border-accent/30 text-secondary placeholder-secondary/50" />
        </div>
        <div>
          <label htmlFor="project_type" className="block text-sm font-medium text-secondary mb-1">Type de projet *</label>
          <select id="project_type" value={form.project_type} onChange={(e) => setForm({ ...form, project_type: e.target.value })} className="w-full px-4 py-2 rounded-lg bg-primary/30 border border-accent/30 text-secondary">
            <option value="serigraphie">Sérigraphie</option>
            <option value="fresque">Fresque</option>
            <option value="dessin">Dessin</option>
            <option value="tirage-serie">Tirage / série</option>
          </select>
        </div>
        <div>
          <label htmlFor="dimensions" className="block text-sm font-medium text-secondary mb-1">Dimensions (indicatif)</label>
          <input id="dimensions" type="text" value={form.dimensions} onChange={(e) => setForm({ ...form, dimensions: e.target.value })} placeholder="ex. 40 × 50 cm" className="w-full px-4 py-2 rounded-lg bg-primary/30 border border-accent/30 text-secondary placeholder-secondary/50" />
        </div>
        <div>
          <label htmlFor="budget_range" className="block text-sm font-medium text-secondary mb-1">Fourchette budgétaire</label>
          <input id="budget_range" type="text" value={form.budget_range} onChange={(e) => setForm({ ...form, budget_range: e.target.value })} placeholder="ex. 200–500 €" className="w-full px-4 py-2 rounded-lg bg-primary/30 border border-accent/30 text-secondary placeholder-secondary/50" />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-secondary mb-1">Description du projet *</label>
          <textarea id="description" required rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2 rounded-lg bg-primary/30 border border-accent/30 text-secondary placeholder-secondary/50 resize-none" placeholder="Décrivez votre projet..." />
        </div>
        <button type="submit" disabled={loading} className="w-full py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90 disabled:opacity-50">
          {loading ? "Envoi…" : "Envoyer la demande"}
        </button>
      </form>
    </div>
  );
}
