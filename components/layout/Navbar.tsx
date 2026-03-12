"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/galerie", label: "Galerie" },
  { href: "/boutique", label: "Boutique" },
  { href: "/sur-mesure", label: "Sur mesure" },
  { href: "/ateliers", label: "Ateliers" },
  { href: "/expositions", label: "Expositions" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-primary">
      <div className="max-w-[1500px] mx-auto px-4 md:px-6 flex items-center justify-between h-[72px] md:h-[140px]">
        <Link href="/" className="font-header text-backgroundDark text-xl font-normal tracking-tight">
          Chimères
        </Link>
        <button
          type="button"
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full bg-accent2 border border-primary"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? (
            <>
              <span className="absolute w-px h-3 bg-backgroundDark rotate-45" />
              <span className="absolute w-px h-3 bg-backgroundDark -rotate-45" />
            </>
          ) : (
            <>
              <span className="absolute w-px h-3 bg-primary -translate-y-1" />
              <span className="absolute w-px h-3 bg-primary translate-y-1" />
            </>
          )}
        </button>
        <div
          className={`absolute md:relative top-full left-0 right-0 bg-background ${
            open ? "flex flex-col border-t border-primary" : "hidden md:flex"
          } md:flex md:flex-row md:items-center md:gap-6`}
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`font-body text-lg text-primary py-3 md:py-2 px-4 md:px-0 border-b md:border-b-0 border-primary md:border-0 text-right md:text-right hover:bg-accent2/20 transition-colors tracking-[-0.02em] ${
                pathname === href ? "font-medium" : ""
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
