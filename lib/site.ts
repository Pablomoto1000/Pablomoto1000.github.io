// Single source of truth for the link hub: edit channels / socials here.

export type LiveProvider = "twitch" | "kick";

export type Channel = {
  id: string;
  platform: string;
  label: string;
  handle: string;
  url: string;
  accent: string;
  /** Text/icon colour that reads well on top of `accent`. */
  onAccent: string;
  status?: { provider: LiveProvider; id: string };
};

export type Social = {
  id: "instagram" | "tiktok" | "youtube" | (string & {});
  label: string;
  url: string;
};

export const site = {
  name: "pablomoto",
  url: "https://pablomoto1000.github.io",
  title: "pablomoto · GTA VI en vivo",
  description:
    "pablomoto en vivo jugando GTA VI desde Colombia. Elige dónde ver el stream: Twitch o Kick.",
  kicker: "Stream oficial",
  subtitle: "GTA VI en vivo · desde Colombia 🇨🇴",
  cta: "Elige dónde verme 👇",
  themeColor: "#0d0420",

  channels: [
    {
      id: "twitch",
      platform: "Twitch",
      label: "Ver en Twitch",
      handle: "twitch.tv/pablomoto95",
      url: "https://www.twitch.tv/pablomoto95",
      accent: "#9146FF",
      onAccent: "#ffffff",
      status: { provider: "twitch", id: "pablomoto95" },
    },
    {
      id: "kick",
      platform: "Kick",
      label: "Ver en Kick",
      handle: "kick.com/pablomoto",
      url: "https://kick.com/pablomoto",
      accent: "#53FC18",
      onAccent: "#0b0b0b",
      status: { provider: "kick", id: "pablomoto" },
    },
  ] satisfies Channel[],

  // Add socials here when ready; they render as a row under the main buttons.
  socials: [
    // { id: "instagram", label: "Instagram", url: "https://instagram.com/..." },
    // { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@..." },
    // { id: "youtube", label: "YouTube", url: "https://www.youtube.com/@..." },
  ] as Social[],

  footer: { copyright: "© pablomoto", note: "Clips y más pronto" },
} as const;
