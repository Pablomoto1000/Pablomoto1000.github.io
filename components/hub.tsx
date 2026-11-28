"use client";

import type { CSSProperties } from "react";
import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLiveStatus, type LiveState } from "@/lib/live-status";
import { site, type Channel } from "@/lib/site";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 120, damping: 18 },
  },
};

const letters: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const letter: Variants = {
  hidden: { opacity: 0, y: 40, rotateX: -80 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: "spring", stiffness: 220, damping: 16 },
  },
};

function TwitchGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0 1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />
    </svg>
  );
}

function KickGlyph({ className }: { className?: string }) {
  return (
    <span className={`font-display leading-none ${className ?? ""}`} aria-hidden="true">
      K
    </span>
  );
}

function LiveBadge({ state }: { state: LiveState }) {
  return (
    <AnimatePresence mode="wait">
      {state !== "unknown" && (
        <motion.span
          key={state}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="inline-flex"
        >
          {state === "live" ? (
            <Badge className="h-6 gap-1.5 border-red-500/60 bg-red-600/90 px-2.5 text-[11px] font-bold tracking-widest text-white shadow-[0_0_18px_rgba(239,68,68,.6)]">
              <span className="relative flex size-2">
                <span className="live-ping absolute inline-flex size-full rounded-full bg-white" />
                <span className="relative inline-flex size-2 rounded-full bg-white" />
              </span>
              EN VIVO
            </Badge>
          ) : (
            <Badge className="h-6 border-white/15 bg-white/10 px-2.5 text-[11px] font-semibold tracking-wider text-white/70">
              Offline
            </Badge>
          )}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function ChannelCard({ channel }: { channel: Channel }) {
  const state = useLiveStatus(channel.status?.provider, channel.status?.id);
  const live = state === "live";

  return (
    <motion.a
      variants={item}
      href={channel.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${channel.label}${live ? " (en vivo ahora)" : ""}`}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      style={{ "--accent": channel.accent, "--on-accent": channel.onAccent } as CSSProperties}
      className={`channel-card group ${live ? "is-live" : ""}`}
    >
      <span className="channel-shine" aria-hidden="true" />
      <span className="channel-icon">
        {channel.id === "twitch" ? (
          <TwitchGlyph className="size-7" />
        ) : (
          <KickGlyph className="text-[2rem]" />
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1 text-left">
        <span className="flex h-6 items-center gap-2">
          <span className="text-[11px] font-bold tracking-[0.3em] text-cyan-300 uppercase">
            {channel.platform}
          </span>
          <LiveBadge state={state} />
        </span>
        <span className="font-display text-[1.7rem] leading-none tracking-wide text-white sm:text-3xl">
          {channel.label}
        </span>
        <span className="truncate text-sm text-white/65">{channel.handle}</span>
      </span>
      <ArrowUpRight
        className="size-6 shrink-0 text-white/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
        aria-hidden="true"
      />
    </motion.a>
  );
}

export function Hub() {
  const title = site.name.toUpperCase();

  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex min-h-svh w-full max-w-3xl flex-col items-center justify-center px-4 py-10 text-center sm:px-6 sm:py-16"
      >
        <motion.p
          variants={item}
          className="text-[11px] font-bold tracking-[0.5em] text-cyan-300 uppercase [text-shadow:0_0_14px_rgba(34,211,238,.75)] sm:text-sm"
        >
          {site.kicker}
        </motion.p>

        <motion.h1
          variants={letters}
          aria-label={title}
          className="neon-title mt-3 font-display text-[clamp(3.6rem,19vw,9rem)] leading-[0.95] tracking-[0.02em] [perspective:600px]"
        >
          {title.split("").map((ch, i) => (
            <motion.span key={i} variants={letter} aria-hidden="true" className="inline-block">
              {ch}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-3 text-lg font-semibold text-white/95 [text-shadow:0_2px_12px_rgba(0,0,0,.6)] sm:text-2xl"
        >
          {site.subtitle}
        </motion.p>
        <motion.p
          variants={item}
          className="mt-2 text-base text-white/80 [text-shadow:0_2px_10px_rgba(0,0,0,.6)] sm:text-lg"
        >
          {site.cta}
        </motion.p>

        <motion.div
          variants={container}
          className="mt-8 grid w-full max-w-md gap-4 sm:mt-10 md:max-w-none md:grid-cols-2 md:gap-5"
        >
          {site.channels.map((c) => (
            <ChannelCard key={c.id} channel={c} />
          ))}
        </motion.div>

        {site.socials.length > 0 && (
          <motion.nav
            variants={item}
            aria-label="Redes sociales"
            className="mt-6 flex flex-wrap justify-center gap-2"
          >
            {site.socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-sm font-semibold text-white/85 backdrop-blur transition hover:border-cyan-300/60 hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </motion.nav>
        )}

        <motion.footer
          variants={item}
          className="mt-12 flex flex-col items-center gap-1 text-xs text-white/70 [text-shadow:0_1px_6px_rgba(0,0,0,.7)] sm:text-sm"
        >
          <span className="font-semibold tracking-[0.3em] uppercase">{site.footer.note}</span>
          <span className="text-white/55">{site.footer.copyright}</span>
        </motion.footer>
      </motion.main>
    </MotionConfig>
  );
}
