"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Cpu,
  FileSpreadsheet,
  Lock,
  Play,
  QrCode,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const QR_STAGES_ES = ["Recepción", "Lavado", "Secado", "Planchado", "Entrega"];
const QR_STAGES_EN = ["Intake", "Wash", "Dry", "Press", "Delivery"];

export function CraftLabSection() {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const stages = isEs ? QR_STAGES_ES : QR_STAGES_EN;
  const [stageIdx, setStageIdx] = useState(2);

  const [csvRunning, setCsvRunning] = useState(false);
  const [csvCount, setCsvCount] = useState(5000);

  const runCsvValidation = () => {
    if (csvRunning) return;
    setCsvRunning(true);
    setCsvCount(0);
    const start = performance.now();
    const duration = 950;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCsvCount(Math.round(eased * 5000));
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        setCsvRunning(false);
      }
    };
    requestAnimationFrame(step);
  };

  const [lockState, setLockState] = useState<"idle" | "racing" | "resolved">("resolved");
  const [raceRun, setRaceRun] = useState(1);

  const runConcurrencyTest = () => {
    if (lockState === "racing") return;
    setLockState("racing");
    setRaceRun((r) => r + 1);
    window.setTimeout(() => {
      setLockState("resolved");
    }, 680);
  };

  return (
    <section
      id="craft-lab"
      className="relative z-20 bg-obsidian/90 backdrop-blur-[2px] text-cream py-24 sm:py-32 border-b border-line-dark cinema-grid-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-line-dark items-end">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-3">
              <span className="block h-[2px] w-9 bg-copper shrink-0" />
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-copper">
                <Cpu className="h-3.5 w-3.5" />
                <span>
                  {isEs ? "INGENIERÍA INTERACTIVA // LAB EN VIVO" : "INTERACTIVE ENGINEERING // LIVE LAB"}
                </span>
              </span>
            </div>

            <h2 className="display-editorial text-[clamp(2rem,4.5vw,3.8rem)] text-cream">
              {isEs ? (
                <>
                  No solo lo cuento:{" "}
                  <span className="serif-accent text-copper font-normal">pruébalo aquí.</span>
                </>
              ) : (
                <>
                  Don&apos;t just read it:{" "}
                  <span className="serif-accent text-copper font-normal">test the craft.</span>
                </>
              )}
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base leading-relaxed text-cream-muted max-w-[44ch]">
              {isEs
                ? "Tres micro-simulaciones basadas en mecanismos reales desarrollados en equipo para CobreWash, NuamTax y CADO."
                : "Three interactive micro-simulations modeled on real team-built mechanisms shipped in CobreWash, NuamTax, and CADO."}
            </p>
          </div>
        </div>

        {/* 3 Equal-Height Obsidian Interactive Engineering Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* DEMO 01: CobreWash QR Traceability */}
          <article className="flex flex-col justify-between border border-copper/50 bg-obsidian-surface/95 p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-line-dark">
                <span className="inline-flex items-center gap-1.5 bg-copper px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                  <Award className="h-3 w-3" />
                  <span>{isEs ? "PROYECTO DE TÍTULO" : "CAPSTONE"}</span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream-muted">
                  COBREWASH
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-cream">
                {isEs ? "Trazabilidad QR en Tiempo Real" : "Real-Time QR Traceability"}
              </h3>
              <p className="mt-1.5 text-sm text-cream-muted leading-relaxed">
                {isEs
                  ? "Simula el escaneo de una comanda sincronizada entre Kotlin KMP, Next.js 16 y PostgreSQL."
                  : "Simulate scanning a laundry order synced across Kotlin KMP, Next.js 16, and PostgreSQL."}
              </p>

              <div className="mt-5 border border-line-dark bg-obsidian p-4 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="relative flex h-12 w-12 items-center justify-center border border-copper/50 bg-obsidian-surface text-cream overflow-hidden">
                    <QrCode className="h-7 w-7" />
                    <motion.span
                      className="absolute inset-x-0 h-[2px] bg-copper shadow-[0_0_8px_#FE5000]"
                      animate={{ top: ["12%", "86%", "12%"] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream-muted">
                      CMD-2026-041 · SYNC KMP
                    </div>
                    <div className="font-display text-base font-bold text-copper truncate">
                      {stages[stageIdx]} ({stageIdx + 1}/{stages.length})
                    </div>
                  </div>
                  <Smartphone className="h-4 w-4 text-cream-muted shrink-0" />
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {stages.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setStageIdx(idx)}
                      className="group flex flex-col gap-1 text-left cursor-pointer"
                    >
                      <span
                        className={`block h-1.5 w-full transition-colors ${
                          idx <= stageIdx ? "bg-copper" : "bg-white/12"
                        }`}
                      />
                      <span className="truncate font-mono text-[9px] uppercase text-cream-muted group-hover:text-cream">
                        {label.slice(0, 5)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStageIdx((s) => (s + 1) % stages.length)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-copper px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-cream transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{isEs ? "Escanear siguiente etapa" : "Scan next stage"}</span>
            </button>
          </article>

          {/* DEMO 02: NuamTax 5,000+ CSV Validator */}
          <article className="flex flex-col justify-between border border-line-dark-strong bg-obsidian-surface/95 p-6 sm:p-7 hover:border-copper/60 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-line-dark">
                <span className="inline-flex items-center gap-1.5 border border-copper/50 bg-copper/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-copper">
                  <FileSpreadsheet className="h-3 w-3" />
                  <span>5,000+ CSV</span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream-muted">
                  NUAMTAX
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-cream">
                {isEs ? "Validación Masiva de Registros" : "Bulk CSV Record Validation"}
              </h3>
              <p className="mt-1.5 text-sm text-cream-muted leading-relaxed">
                {isEs
                  ? "Flujo determinístico de ingesta y validación estructural antes de emitir reportes DJ + Gemini AI."
                  : "Deterministic ingestion and schema validation before consolidating DJ tax reports + Gemini AI."}
              </p>

              <div className="mt-5 border border-line-dark bg-obsidian p-4 space-y-3.5">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream-muted">
                    {isEs ? "REGISTROS VERIFICADOS" : "VERIFIED RECORDS"}
                  </span>
                  <span className="font-mono text-xs font-semibold text-copper">
                    {csvRunning ? "PARSING..." : "SCHEMA OK"}
                  </span>
                </div>

                <div className="display-editorial text-4xl text-cream tabular-nums">
                  {csvCount.toLocaleString("en-US")}
                  <span className="text-copper">+</span>
                </div>

                <div className="h-2 w-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-copper transition-all duration-100"
                    style={{ width: `${(csvCount / 5000) * 100}%` }}
                  />
                </div>

                <div className="flex items-center justify-between font-mono text-[10px] text-cream-muted">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-copper" />
                    <span>TYPES &amp; DJ</span>
                  </span>
                  <span>GEMINI AI READY</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={runCsvValidation}
              disabled={csvRunning}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-line-dark-strong bg-obsidian px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 text-copper" />
              <span>{isEs ? "Ejecutar lote CSV" : "Run CSV batch"}</span>
            </button>
          </article>

          {/* DEMO 03: CADO Concurrency Lock (PGlite) */}
          <article className="flex flex-col justify-between border border-line-dark-strong bg-obsidian-surface/95 p-6 sm:p-7 hover:border-copper/60 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-line-dark">
                <span className="inline-flex items-center gap-1.5 border border-copper/50 bg-copper/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-copper">
                  <Lock className="h-3 w-3" />
                  <span>PGLITE LOCK</span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream-muted">
                  CADOCALAMA.CL
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-cream">
                {isEs ? "Control de Concurrencia en Citas" : "Booking Concurrency Control"}
              </h3>
              <p className="mt-1.5 text-sm text-cream-muted leading-relaxed">
                {isEs
                  ? "Basado en la suite de integración en PGlite para evitar dobles reservas sobre un mismo bloque clínico."
                  : "Modeled after the PGlite integration suite preventing double bookings on the same clinical slot."}
              </p>

              <div className="mt-5 border border-line-dark bg-obsidian p-4 space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-cream-muted pb-1 border-b border-line-dark">
                  <span>SLOT 10:30 · BOX 02</span>
                  <span>RUN #{raceRun}</span>
                </div>

                <div className="flex items-center justify-between border border-line-dark bg-obsidian-surface px-3 py-2">
                  <span className="text-cream font-medium">REQ A · PACIENTE 01</span>
                  {lockState === "racing" ? (
                    <span className="text-[10px] text-copper animate-pulse">LOCKING...</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>201 COMMITTED</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between border border-line-dark bg-obsidian-surface px-3 py-2">
                  <span className="text-cream font-medium">REQ B · PACIENTE 02</span>
                  {lockState === "racing" ? (
                    <span className="text-[10px] text-copper animate-pulse">WAITING...</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-copper">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      <span>409 PREVENTED</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={runConcurrencyTest}
              disabled={lockState === "racing"}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-line-dark-strong bg-obsidian px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5 text-copper" />
              <span>{isEs ? "Simular colisión de citas" : "Simulate race condition"}</span>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
