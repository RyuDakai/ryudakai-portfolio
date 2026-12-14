"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Loader2,
  Lock,
  Send,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SOCIAL_LINKS } from "@/lib/portfolio-data";
import { Magnetic } from "@/components/motion/MagneticButton";
import { GitHubIcon } from "@/components/ui/TechIcons";

type SubmitState = "idle" | "loading" | "success" | "error";

const TRACK_ICONS = [Briefcase, Code2];

export function ContactSection() {
  const { lang, t } = useLanguage();
  const [topicIdx, setTopicIdx] = useState(0);
  const [name, setName] = useState("");
  const [replyChannel, setReplyChannel] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const currentTopic = t.contact.form.topics[topicIdx] ?? t.contact.form.topics[0];
  const canSubmit = name.trim().length >= 2 && replyChannel.trim().length >= 4 && message.trim().length >= 10;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit || status === "loading") return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: currentTopic,
          name: name.trim(),
          replyChannel: replyChannel.trim(),
          message: message.trim(),
          website: honeypot,
        }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || t.contact.form.errorFallback);
      }

      setStatus("success");
      setName("");
      setReplyChannel("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : t.contact.form.errorFallback);
    }
  };

  return (
    <section
      id="contact"
      data-theme-zone="dark"
      className="relative z-20 bg-obsidian text-cream py-24 sm:py-32 border-b border-line-dark cinema-grid-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-copper">
                <Send className="h-3.5 w-3.5" />
                <span>{t.contact.eyebrow}</span>
              </div>

              <h2 className="display-editorial text-[clamp(2rem,3.6vw,3.15rem)] text-cream">
                {lang === "es" ? (
                  <>
                    Construyamos algo{" "}
                    <span className="serif-accent text-copper font-normal">que funcione.</span>
                  </>
                ) : (
                  <>
                    Let&apos;s build software{" "}
                    <span className="serif-accent text-copper font-normal">that ships.</span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-cream-muted max-w-[46ch]">
                {t.contact.subtitle}
              </p>

              <div className="flex items-start gap-3 border border-line-dark bg-obsidian-surface p-4">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                <p className="font-mono text-xs leading-relaxed text-cream-muted">
                  {t.contact.privacyNote}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {t.contact.tracks.map((track, idx) => {
                const Icon = TRACK_ICONS[idx % TRACK_ICONS.length];
                return (
                  <div
                    key={track.title}
                    className="flex items-start gap-4 border border-line-dark bg-obsidian-surface/70 p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-copper/40 bg-copper/10 text-copper">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-cream">
                        {track.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-cream-muted">
                        {track.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-3 pt-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream-muted">
                {t.contact.profilesLabel}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-line-dark-strong bg-obsidian-surface px-4 py-3.5 text-cream hover:border-copper transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em]">
                    <GitHubIcon className="h-4 w-4 text-copper" />
                    <span>@RyuDakai</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-cream-muted group-hover:text-copper transition-colors" />
                </a>

                <a
                  href={SOCIAL_LINKS.cobretech}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-line-dark-strong bg-obsidian-surface px-4 py-3.5 text-cream hover:border-copper transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em]">
                    <Building2 className="h-4 w-4 text-copper" />
                    <span>CobreTech</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-cream-muted group-hover:text-copper transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Protected Form */}
          <div className="lg:col-span-7 border border-line-dark-strong bg-obsidian-surface p-6 sm:p-10">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full min-h-[380px] flex-col items-start justify-center space-y-5"
              >
                <span className="flex h-12 w-12 items-center justify-center bg-copper text-white">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h3 className="display-editorial text-2xl sm:text-3xl text-cream">
                  {t.contact.form.successTitle}
                </h3>
                <p className="max-w-[46ch] text-sm sm:text-base leading-relaxed text-cream-muted">
                  {t.contact.form.successBody}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="border border-line-dark-strong px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-cream hover:border-copper hover:text-copper transition-colors cursor-pointer"
                  >
                    {t.contact.form.resetButton}
                  </button>
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-copper px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-cream hover:text-ink transition-colors"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub @RyuDakai</span>
                  </a>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="space-y-2.5">
                  <label className="block font-mono text-[11px] uppercase tracking-[0.16em] text-cream-muted">
                    {t.contact.form.topicLabel}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {t.contact.form.topics.map((topic, idx) => {
                      const active = idx === topicIdx;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setTopicIdx(idx)}
                          className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                            active
                              ? "border-copper bg-copper text-white font-semibold"
                              : "border-line-dark bg-obsidian text-cream-muted hover:border-line-dark-strong hover:text-cream"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-cream-muted"
                    >
                      {t.contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.form.namePlaceholder}
                      className="w-full border border-line-dark bg-obsidian px-4 py-3 text-sm text-cream placeholder:text-cream-muted/50 focus:border-copper focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-channel"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-cream-muted"
                    >
                      {t.contact.form.contactLabel}
                    </label>
                    <input
                      id="contact-channel"
                      type="text"
                      required
                      value={replyChannel}
                      onChange={(e) => setReplyChannel(e.target.value)}
                      placeholder={t.contact.form.contactPlaceholder}
                      className="w-full border border-line-dark bg-obsidian px-4 py-3 text-sm text-cream placeholder:text-cream-muted/50 focus:border-copper focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-cream-muted"
                  >
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.form.messagePlaceholder}
                    className="w-full resize-none border border-line-dark bg-obsidian px-4 py-3 text-sm text-cream placeholder:text-cream-muted/50 focus:border-copper focus:outline-none transition-colors"
                  />
                </div>

                {status === "error" && (
                  <p className="border border-copper/50 bg-copper/10 px-4 py-3 font-mono text-xs text-cream">
                    {errorMessage}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream-muted">
                    {currentTopic}
                  </span>

                  <Magnetic strength={0.16}>
                    <button
                      type="submit"
                      disabled={!canSubmit || status === "loading"}
                      className="inline-flex items-center gap-2.5 bg-copper px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-cream hover:text-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>{t.contact.form.submitLoading}</span>
                        </>
                      ) : (
                        <>
                          <span>{t.contact.form.submitIdle}</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
