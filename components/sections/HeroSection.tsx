"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SOCIAL_LINKS } from "@/lib/portfolio-data";
import { Magnetic } from "@/components/motion/MagneticButton";
import { LiquidCopperOrb } from "@/components/visuals/LiquidCopperOrb";
import {
  DatabaseMark,
  FlutterMark,
  GitHubIcon,
  KotlinMark,
  NextJsMark,
  PythonMark,
  TypeScriptMark,
} from "@/components/ui/TechIcons";

const MARQUEE_ITEMS = [
  { label: "Next.js 16", icon: NextJsMark },
  { label: "TypeScript", icon: TypeScriptMark },
  { label: "React 19", icon: NextJsMark },
  { label: "Kotlin Multiplatform", icon: KotlinMark },
  { label: "PostgreSQL & Supabase", icon: DatabaseMark },
  { label: "Firebase Data Connect", icon: DatabaseMark },
  { label: "Flutter & Dart", icon: FlutterMark },
  { label: "Python & Flask", icon: PythonMark },
];

export function HeroSection() {
  const { lang, t } = useLanguage();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 105,
        rotateX: -48,
        opacity: 0,
        duration: 1.0,
        stagger: 0.11,
        ease: "power4.out",
        transformOrigin: "bottom center",
        clearProps: "transform",
      });

      gsap.from("[data-hero-fade]", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        delay: 0.18,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative z-10 flex min-h-[100svh] flex-col justify-between pt-20 sm:pt-24"
    >
      {/* Top Architectural Coordinate Strip */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div
          data-hero-fade
          className="flex flex-wrap items-center justify-between gap-y-2 border-y border-line-dark py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-cream-muted"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-copper shrink-0" />
            <span>{t.hero.location}</span>
          </span>
          <span className="inline-flex items-center gap-2 text-cream">
            <GraduationCap className="h-3.5 w-3.5 text-copper shrink-0" />
            <span>{t.hero.status}</span>
          </span>
        </div>
      </div>

      {/* Main Obsidian Stage: Bricolage + Newsreader Typography Left + Floating 3D Liquid Copper Orb Right */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 py-10 sm:py-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div data-hero-fade className="flex items-center gap-3">
              {/* Broadside 36x2px copper stub accent rule */}
              <span className="block h-[2px] w-9 bg-copper shrink-0" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1
              className="display-editorial text-[clamp(2.55rem,6.6vw,5.6rem)] text-cream"
              style={{ perspective: "1000px" }}
            >
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  Benjamín Morales
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  <span className="serif-accent text-copper font-normal">
                    {lang === "es" ? "ingeniería real" : "real software"}
                  </span>{" "}
                  <span>{lang === "es" ? "en producción." : "built to ship."}</span>
                </span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="max-w-[54ch] text-base sm:text-lg leading-relaxed text-cream-muted"
            >
              {t.hero.positioning}
            </p>

            {/* Primary Magnetic CTAs */}
            <div data-hero-fade className="flex flex-wrap items-center gap-3 pt-1">
              <Magnetic strength={0.18}>
                <a
                  href="#projects"
                  data-cursor={lang === "es" ? "VER" : "VIEW"}
                  className="group inline-flex items-center gap-2.5 bg-copper px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-cream transition-colors"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.16}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-line-dark-strong bg-obsidian/70 backdrop-blur-sm px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper transition-colors"
                >
                  <span>{t.hero.ctaSecondary}</span>
                </a>
              </Magnetic>

              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub @RyuDakai"
                className="inline-flex items-center gap-2 border border-line-dark bg-obsidian-surface/80 px-4 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-cream hover:border-copper hover:text-copper transition-colors"
              >
                <GitHubIcon className="h-4 w-4 text-copper" />
                <span>@RyuDakai</span>
              </a>
            </div>

            {/* Flagship Capstone Banner */}
            <div
              data-hero-fade
              className="pt-5 border-t border-line-dark flex flex-wrap items-center justify-between gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 text-left"
              >
                <span className="flex h-10 w-10 items-center justify-center border border-copper bg-copper/15 text-copper group-hover:bg-copper group-hover:text-ink transition-colors shrink-0">
                  <Award className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-copper">
                    01 // {t.hero.liveCountLabel}
                  </span>
                  <span className="block font-display text-sm sm:text-base font-bold text-cream group-hover:text-copper transition-colors">
                    {t.hero.liveCountValue}
                  </span>
                </span>
              </a>

              <a
                href="#manifesto"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream-muted hover:text-copper transition-colors"
              >
                <span>{lang === "es" ? "Explorar enfoque y demos" : "Explore craft & demos"}</span>
                <ArrowDownRight className="h-4 w-4 text-copper" />
              </a>
            </div>
          </div>

          {/* Right Column: Floating Transparent 3D Liquid Copper Sculpture */}
          <div data-hero-fade className="lg:col-span-5">
            <LiquidCopperOrb
              hintLabel={lang === "es" ? "ORBE 3D GLSL · CLIC PARA PULSO" : "3D GLSL ORB · CLICK TO PULSE"}
              pulseLabel={lang === "es" ? "PULSO" : "PULSE"}
            />
          </div>
        </div>
      </div>

      {/* Bottom Kinetic Engineering Ticker */}
      <div className="w-full border-y border-line-dark bg-obsidian/90 backdrop-blur-sm overflow-hidden py-3.5">
        <div className="marquee-track items-center gap-10 pr-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.label}-${idx}`}
                className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-cream-muted whitespace-nowrap"
              >
                <Icon className="h-4 w-4 text-copper shrink-0" />
                <span>{item.label}</span>
                <span className="ml-6 text-white/15">/</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
