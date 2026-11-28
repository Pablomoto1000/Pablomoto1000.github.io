"use client";

import { useEffect, useState } from "react";
import type { LiveProvider } from "@/lib/site";

export type LiveState = "live" | "offline" | "unknown";

const TIMEOUT_MS = 5_000;
const REFRESH_MS = 60_000;

async function fetchWithTimeout(url: string, init: RequestInit = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, cache: "no-store", signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function checkTwitch(user: string): Promise<LiveState> {
  const res = await fetchWithTimeout(
    `https://decapi.me/twitch/uptime/${encodeURIComponent(user)}`,
  );
  if (!res.ok) return "unknown";
  const text = (await res.text()).trim().toLowerCase();
  if (!text) return "unknown";
  if (text.includes("offline")) return "offline";
  if (/error|not found|invalid|no user|rate limit/.test(text)) return "unknown";
  return "live";
}

async function checkKick(slug: string): Promise<LiveState> {
  // May be blocked by CORS / Cloudflare in some browsers: then we stay "unknown".
  const res = await fetchWithTimeout(
    `https://kick.com/api/v2/channels/${encodeURIComponent(slug)}`,
    { headers: { Accept: "application/json" } },
  );
  if (!res.ok) return "unknown";
  const data: unknown = await res.json();
  if (!data || typeof data !== "object" || !("livestream" in data)) return "unknown";
  return (data as { livestream: unknown }).livestream ? "live" : "offline";
}

const checkers: Record<LiveProvider, (id: string) => Promise<LiveState>> = {
  twitch: checkTwitch,
  kick: checkKick,
};

/** Polls a channel's live status client-side. Never throws; "unknown" on any failure. */
export function useLiveStatus(provider?: LiveProvider, id?: string): LiveState {
  const [state, setState] = useState<LiveState>("unknown");

  useEffect(() => {
    if (!provider || !id) return;
    let cancelled = false;

    const run = async () => {
      let next: LiveState = "unknown";
      try {
        next = await checkers[provider](id);
      } catch {
        next = "unknown";
      }
      if (!cancelled) setState(next);
    };

    run();
    const interval = setInterval(run, REFRESH_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [provider, id]);

  return state;
}
