"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { BUSINESS, NAV_LINKS, getWhatsAppLink } from "@/content/business";

/* ── Header — PROMPT_MESTRE §4.1.1 ──
   Sticky, transparente sobre hero, ganha background noir + blur após 80px.
   Menu hamburguer mobile: drawer lateral direita, full-height. */

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll(); // check initial state
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Trava scroll do body quando drawer está aberto */
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      {/* Skip link — acessibilidade (PROMPT_MESTRE §8) */}
      <a
        href="#main-content"
        className="
          sr-only focus:not-sr-only
          focus:fixed focus:top-4 focus:left-4 focus:z-[100]
          focus:bg-lg-bordeaux focus:text-lg-pearl focus:px-4 focus:py-2
          focus:rounded-lg-md focus:text-small focus:font-title focus:uppercase focus:tracking-[0.15em]
        "
      >
        Pular para conteúdo principal
      </a>

      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "transition-all duration-base ease-out-expo",
          scrolled
            ? "bg-lg-noir/95 backdrop-blur-md border-b border-lg-graphite/50"
            : "bg-transparent"
        )}
      >
        <div className="lg-container flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="relative z-10 flex-shrink-0"
            aria-label={`${BUSINESS.name} — Página inicial`}
          >
            <Image
              src="/images/logo-le-glamour.png"
              alt={`Logo ${BUSINESS.name}`}
              width={160}
              height={48}
              className="h-9 md:h-12 w-auto"
              priority
            />
          </Link>

          {/* Nav desktop */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="
                  font-title text-micro uppercase tracking-[0.15em] font-medium
                  text-lg-pearl-dim
                  hover:text-lg-pearl
                  transition-colors duration-base ease-out-expo
                  relative
                  after:absolute after:bottom-0 after:left-0
                  after:w-0 after:h-[2px] after:bg-lg-bordeaux
                  after:transition-[width] after:duration-base after:ease-out-expo
                  hover:after:w-full
                "
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA desktop + Hamburguer mobile */}
          <div className="flex items-center gap-4">
            <Button
              variant="primary"
              size="sm"
              href={getWhatsAppLink("default")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex group"
            >
              Agendar pelo WhatsApp
            </Button>

            <button
              type="button"
              className="lg:hidden p-2 text-lg-pearl hover:text-lg-bordeaux-glow transition-colors duration-fast"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Drawer Mobile ── */}
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/60 transition-opacity duration-base",
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
        onClick={closeMobile}
        aria-hidden="true"
      />

      {/* Drawer */}
      <nav
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[70] w-[min(320px,85vw)]",
          "bg-lg-noir border-l border-lg-graphite",
          "flex flex-col",
          "transition-transform duration-slow ease-out-expo",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Fechar */}
        <div className="flex justify-end p-5">
          <button
            type="button"
            onClick={closeMobile}
            className="p-2 text-lg-pearl-dim hover:text-lg-pearl transition-colors duration-fast"
            aria-label="Fechar menu"
          >
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-col px-8 gap-6 flex-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMobile}
              className="
                font-title text-small uppercase tracking-[0.15em] font-medium
                text-lg-pearl-dim hover:text-lg-pearl
                transition-colors duration-base ease-out-expo
                py-2 border-b border-lg-graphite/50
              "
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA mobile no fundo do drawer */}
        <div className="p-8">
          <Button
            variant="primary"
            size="md"
            href={getWhatsAppLink("default")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full group"
            onClick={closeMobile}
          >
            Agendar pelo WhatsApp
          </Button>

          {/* Telefone clicável */}
          <a
            href={BUSINESS.phone.tel}
            className="
              mt-4 block text-center
              font-body text-small text-lg-pearl-dim
              hover:text-lg-bordeaux-glow
              transition-colors duration-fast
            "
          >
            {BUSINESS.phone.display}
          </a>
        </div>
      </nav>
    </>
  );
}
