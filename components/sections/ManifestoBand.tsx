"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Layers, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = [Cpu, Layers, ShieldCheck];
const FADELIST_WORDS = {
  es: ["arquitectura.", "construcción.", "producción."],
  en: ["architecture.", "engineering.", "production."],
};

export function ManifestoBand() {
  const { lang, t } = useLanguage();
  const [activeStage, setActiveStage] = useState(0);
  const bandRef = useRef<HTMLElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);

  const words = FADELIST_WORDS[lang];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !bandRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-manifesto-item]", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bandRef.current,
          start: "top 78%",
          once: true,
        },
      });

      if (ribbonRef.current) {
        gsap.fromTo(
          ribbonRef.current,
          { xPercent: 0 },
          {
            xPercent: -18,
            ease: "none",
            scrollTrigger: {
              trigger: bandRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    }, bandRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={bandRef}
      className="relative z-20 overflow-hidden bg-copper copper-hatch text-ink py-20 sm:py-28 border-y border-ink"
    >
      {/* Scroll-Scrubbed Kinetic Background Typography Ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden opacity-[0.07]"
      >
        <div
          ref={ribbonRef}
          className="display-editorial whitespace-nowrap text-[14vw] uppercase text-ink leading-none"
        >
          {t.manifesto.ribbonText}
          {t.manifesto.ribbonText}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Row: Broadside Declaration + Interactive SPACE10 Fadelist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 sm:pb-16 border-b border-on-copper items-end">
          <div data-manifesto-item className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              {/* Broadside 36x2px ink stub accent rule */}
              <span className="block h-[2px] w-9 bg-ink shrink-0" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink/75">
                {t.manifesto.eyebrow}
              </span>
            </div>

            <h2 className="display-editorial text-[clamp(2rem,4.6vw,3.85rem)] text-ink">
              {lang === "es" ? (
                <>
                  Código claro,{" "}
                  <span className="serif-accent font-normal">diseño con intención</span> y sistemas
                  en producción.
                </>
              ) : (
                <>
                  Clear code,{" "}
                  <span className="serif-accent font-normal">intentional craft,</span> and software
                  in production.
                </>
              )}
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-ink/82 font-medium max-w-[52ch]">
              {t.manifesto.lead}
            </p>
          </div>

          {/* Interactive SPACE10-Inspired 3-Stage Fadelist */}
          <div
            data-manifesto-item
            className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end space-y-1"
          >
            {words.map((word, idx) => {
              const dist = Math.abs(idx - activeStage);
              const opacityClass =
                dist === 0 ? "opacity-100" : dist === 1 ? "opacity-45" : "opacity-22";

              return (
                <button
                  key={word}
                  type="button"
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  className={`display-editorial text-[clamp(2.2rem,5vw,4.35rem)] leading-[0.95] text-ink transition-opacity duration-300 cursor-pointer ${opacityClass}`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Row: 3 Top-Border-Only Broadside Proof Stat Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {t.manifesto.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            const isHighlighted = idx === activeStage;

            return (
              <article
                key={pillar.index}
                data-manifesto-item
                onMouseEnter={() => setActiveStage(idx)}
                className={`flex flex-col justify-between border-t-2 pt-6 pb-2 transition-opacity duration-300 ${
                  isHighlighted ? "border-ink opacity-100" : "border-ink/40 opacity-85 hover:opacity-100"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="display-editorial text-3xl sm:text-4xl text-ink">
                      {pillar.index}
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center border transition-colors ${
                        isHighlighted
                          ? "border-ink bg-ink text-copper"
                          : "border-ink/35 bg-ink/5 text-ink"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-ink/82 font-medium">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-on-copper font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                  <span className="mr-1.5 opacity-60">/</span>
                  {pillar.metricTag}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
