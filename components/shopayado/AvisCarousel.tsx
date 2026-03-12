"use client";

import { SHOPAYADO_REVIEWS, GOOGLE_PLACE_URL } from "@/lib/shopayado-data";
import StarRating from "./StarRating";

const avatarColors = ["#1D231C", "#4E6D0B", "#273026", "#4E6D0B", "#1D231C"];

export default function AvisCarousel() {
  return (
    <section className="w-full py-12 md:py-16 px-4 bg-background border-t border-divider">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-header text-2xl md:text-3xl font-normal text-primary text-center mb-2 tracking-[-0.02em]">
          Ils nous font confiance
        </h2>
        <p className="font-body text-center text-paragraph2/80 text-[14px] mb-6">
          Découvrez les avis de nos visiteurs sur Google.
        </p>
        <div
          className="flex gap-4 overflow-x-auto pb-3 scroll-smooth snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {SHOPAYADO_REVIEWS.map((r, i) => (
            <article
              key={i}
              className="flex-shrink-0 w-[320px] sm:w-[400px] snap-start rounded-lg bg-background flex flex-col border border-divider"
            >
              <div className="flex items-center gap-3 p-4 pb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-body text-sm flex-shrink-0"
                  style={{
                    background: avatarColors[r.authorName.charCodeAt(0) % avatarColors.length],
                  }}
                >
                  {(r.authorName || "A").charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body font-medium text-sm leading-tight truncate text-primary">
                    {r.authorName}
                  </p>
                  <p className="font-label text-xs mt-0.5 text-primary/60">{r.source}</p>
                </div>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 p-1"
                  aria-label="Voir sur Google"
                >
                  <img
                    src="https://www.google.com/images/branding/googleg/1x/googleg_standard_color_48dp.png"
                    alt="Google"
                    className="h-5 w-auto opacity-90 hover:opacity-100 transition-opacity"
                  />
                </a>
              </div>
              <div className="px-4 pb-2">
                <StarRating rating={r.rating} size={15} />
              </div>
              <div className="px-4 pb-3 flex-1">
                <p className="font-body text-sm leading-relaxed text-paragraph2/80 line-clamp-4">
                  {r.text}
                </p>
              </div>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-4 mb-4 mt-auto py-2.5 rounded-button text-center font-body text-xs font-medium transition-colors bg-paragraph2/10 text-accent1 border border-paragraph2/20 hover:bg-accent2 hover:text-primary hover:border-accent2"
              >
                Voir l&apos;avis sur Google Maps →
              </a>
            </article>
          ))}
        </div>
        <div className="text-center mt-6">
          <a
            href={GOOGLE_PLACE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm font-medium text-paragraph2 hover:text-accent1 transition-colors"
          >
            <img
              src="https://www.google.com/images/branding/googleg/1x/googleg_standard_color_48dp.png"
              alt=""
              className="h-4 w-auto"
            />
            Voir tous les avis sur Google
          </a>
        </div>
      </div>
    </section>
  );
}
