"use client";

import { SHOPAYADO_MEDIAS } from "@/lib/shopayado-data";

export default function MediaCarousel() {
  return (
    <section className="w-full py-12 md:py-16 px-4 border-t border-divider bg-background overflow-hidden">
      <h2 className="font-header text-2xl md:text-3xl font-normal text-primary text-center mb-10 tracking-[-0.02em]">
        Ils en parlent
      </h2>
      <div className="relative w-full overflow-hidden" aria-hidden>
        <div
          className="flex items-center gap-10 md:gap-14"
          style={{ width: "max-content", animation: "mediaCarousel 45s linear infinite" }}
        >
          {[...SHOPAYADO_MEDIAS, ...SHOPAYADO_MEDIAS].map((item, i) => (
            <a
              key={i}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 flex items-center justify-center transition-opacity hover:opacity-90 focus:opacity-90 focus:outline-none w-[140px] h-14"
              title={item.name}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.logoSrc}
                alt=""
                className="max-w-full max-h-full w-auto h-full object-contain object-center"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
