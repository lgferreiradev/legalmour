"use client";

import { useState } from "react";
import { Container } from "@/components/ui";
import { RevealOnScroll } from "@/components/animations";
import { FAQS } from "@/content/faqs";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

/* ── FAQ — PROMPT_MESTRE §4.1.9 ──
   Accordion acessível. 8-10 perguntas.
   Schema FAQPage injetado via JsonLd na page.tsx da home. */

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="lg-section bg-lg-noir"
    >
      <Container>
        <RevealOnScroll className="text-center mb-3xl">
          <span className="lg-cinzel text-micro text-lg-bordeaux mb-lg block">
            Perguntas Frequentes
          </span>
          <h2
            id="faq-heading"
            className="font-display italic text-h2 text-lg-pearl"
          >
            O que você precisa saber.
          </h2>
        </RevealOnScroll>

        <div className="max-w-3xl mx-auto">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const triggerId = `faq-trigger-${index}`;

            return (
              <RevealOnScroll key={index} delay={index * 40}>
                <div className="border-b border-lg-graphite/50">
                  {/* Trigger */}
                  <button
                    id={triggerId}
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="
                      w-full flex items-center justify-between
                      py-xl text-left
                      font-body text-body-lg text-lg-pearl
                      hover:text-lg-bordeaux-glow
                      transition-colors duration-base
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lg-bordeaux-glow focus-visible:ring-offset-2 focus-visible:ring-offset-lg-noir
                    "
                  >
                    <span className="pr-md">{faq.question}</span>
                    <ChevronDown
                      size={20}
                      strokeWidth={1.5}
                      className={cn(
                        "flex-shrink-0 text-lg-pearl-dim transition-transform duration-base ease-out-expo",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {/* Panel */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.4,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-xl font-body text-body text-lg-pearl-dim leading-relaxed max-w-2xl">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
