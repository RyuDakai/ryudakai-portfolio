"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, Code2, Cpu, Rocket } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

gsap.registerPlugin(ScrollTrigger);

const NODE_ICONS = [BookOpen, Code2, Cpu, Rocket];

export function TrajectorySection() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (railRef.current) {
        gsap.fromTo(
          railRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.15,
            ease: "power3.inOut",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      gsap.from("[data-trajectory-node]", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="trajectory"
      ref={sectionRef}
      className="relative z-20 bg-obsidian/90 backdrop-blur-[2px] text-cream py-24 sm:py-32 border-b border-line-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 sm:pb-16 border-b border-line-dark items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <span className="block h-[2px] w-9 bg-copper shrink-0" />
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-copper">
                <Rocket className="h-3.5 w-3.5" />
                <span>{t.trajectory.eyebrow}</span>
              </span>
            </div>
            <h2 className="display-editorial text-[clamp(2rem,4.4vw,3.6rem)] text-cream">
              {lang === "es" ? (
                <>
                  Evolución <span className="serif-accent text-copper font-normal">paso a paso.</span>
                </>
              ) : (
                <>
                  Step-by-step <span className="serif-accent text-copper font-normal">progression.</span>
                </>
              )}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-cream-muted max-w-[48ch]">
              {t.trajectory.subtitle}
            </p>
          </div>
        </div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-0 right-0 h-[1px] bg-line-dark"
          />
          <div
            ref={railRef}
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-0 right-0 h-[2px] bg-copper"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.trajectory.nodes.map((node, idx) => {
              const Icon = NODE_ICONS[idx % NODE_ICONS.length];
              return (
                <article
                  key={node.year}
                  data-trajectory-node
                  className={`relative flex flex-col justify-between border p-6 pt-7 ${
                    node.current
                      ? "border-copper bg-obsidian-surface"
                      : "border-line-dark bg-obsidian-surface/65"
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex items-center gap-2.5">
                      <span
                        className={`flex h-9 w-9 items-center justify-center border ${
                          node.current
                            ? "border-copper bg-copper text-ink"
                            : "border-line-dark-strong bg-obsidian text-copper"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="display-editorial text-2xl text-cream">{node.year}</span>
                    </div>

                    {node.current ? (
                      <span className="bg-copper px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                        {t.trajectory.currentBadge}
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream-muted">
                        {node.phase}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-cream">
                      {node.title}
                    </h3>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-copper">
                      / {node.org}
                    </div>
                    <p className="pt-1 text-sm leading-relaxed text-cream-muted">
                      {node.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
