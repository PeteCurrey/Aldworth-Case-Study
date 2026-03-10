"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-[100] flex items-center justify-between px-8 md:px-12 transition-all duration-500 ${
        scrolled
          ? "py-4 bg-deep-charcoal/90 backdrop-blur-xl"
          : "py-7"
      }`}
    >
      <Link
        href="/"
        className="font-cormorant text-sm tracking-[0.4em] uppercase text-cream hover:text-aged-gold transition-colors"
      >
        Avorria
      </Link>

      <div className="hidden md:flex items-center gap-9">
        {["Work", "Services", "Studio", "Journal", "Contact"].map((item) => (
          <Link
            key={item}
            href="#"
            className="font-jost text-[0.7rem] tracking-[0.2em] uppercase text-gold-pale hover:text-aged-gold transition-colors relative group"
          >
            {item}
            <span className="absolute bottom-0 left-0 w-0 h-px bg-aged-gold group-hover:w-full transition-all duration-300" />
          </Link>
        ))}
      </div>

      <Link
        href="#"
        className="font-jost text-[0.65rem] tracking-[0.25em] uppercase bg-aged-gold text-charcoal px-6 py-2.5 hover:bg-gold-light transition-all hover:-translate-y-px"
      >
        Start a Project
      </Link>
    </nav>
  );
}
