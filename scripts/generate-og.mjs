// One-off generator for public/og.png (1200x630) and public/apple-touch-icon.png (180x180).
// Run with: npm run og   (needs network once to fetch the Anton font from Google Fonts)
import { writeFile } from "node:fs/promises";
import { ImageResponse } from "next/og.js";
import { createElement as h } from "react";

async function loadAnton() {
  const css = await (
    await fetch("https://fonts.googleapis.com/css2?family=Anton&display=swap", {
      headers: { "User-Agent": "Mozilla/5.0" }, // plain UA -> TTF url
    })
  ).text();
  const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
  if (!url) throw new Error("Could not find Anton TTF url");
  return (await fetch(url)).arrayBuffer();
}

const anton = await loadAnton();
const fonts = [{ name: "Anton", data: anton, weight: 400, style: "normal" }];

const W = 1200;
const H = 630;
const HORIZON = 470;
const SUN = 400;

// Perspective grid as an SVG data URI.
function gridSvg() {
  const floorH = H - HORIZON;
  const lines = [];
  for (let i = -24; i <= 24; i++) {
    lines.push(`<line x1="${W / 2}" y1="0" x2="${W / 2 + i * 110}" y2="${floorH}"/>`);
  }
  for (let k = 1; k <= 9; k++) {
    const y = floorH * Math.pow(k / 9, 2.2);
    lines.push(`<line x1="0" y1="${y.toFixed(1)}" x2="${W}" y2="${y.toFixed(1)}"/>`);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${floorH}"><g stroke="#19d3c5" stroke-opacity=".75" stroke-width="2">${lines.join("")}</g></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const PALM =
  "M190 300 C200 220 205 150 215 80 L225 80 C222 150 220 220 214 300 Z M220 82 C170 40 110 40 60 70 C120 55 170 65 220 90 Z M220 82 C260 30 330 20 380 45 C320 40 270 55 222 92 Z M220 80 C200 20 150 0 110 5 C160 20 195 45 218 88 Z M222 82 C250 40 300 30 340 90 C300 60 260 60 224 90 Z M218 84 C180 70 130 90 100 140 C140 100 180 92 220 92 Z";
const palmUri = (flip) =>
  `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="50 0 340 300"><g ${
      flip ? 'transform="translate(440 0) scale(-1 1)"' : ""
    }><path fill="#0d0420" d="${PALM}"/></g></svg>`,
  ).toString("base64")}`;

// Striped sun: top half solid, bottom half split into bars with gaps.
function sunBars() {
  const bars = [];
  const colors = ["#ffd166", "#ffb45a", "#ff9a48", "#ff8a3d", "#ff6a55", "#ff4d6d", "#ff2e88"];
  bars.push(h("div", { key: "top", style: { height: SUN * 0.5, background: "linear-gradient(180deg,#ffd166,#ff9a48)" } }));
  let y = SUN * 0.5;
  let i = 0;
  while (y < SUN) {
    const gap = 6 + i * 2.2;
    const bar = Math.max(10, 26 - i * 2);
    bars.push(h("div", { key: `g${i}`, style: { height: gap } }));
    bars.push(h("div", { key: `b${i}`, style: { height: bar, background: colors[Math.min(i + 2, colors.length - 1)] } }));
    y += gap + bar;
    i++;
  }
  return bars;
}

const og = h(
  "div",
  {
    style: {
      width: W,
      height: H,
      display: "flex",
      position: "relative",
      background: "linear-gradient(180deg,#0d0420 0%,#2a0f4a 34%,#7a1f6b 58%,#ff2e88 70%,#ff8a3d 75%)",
      fontFamily: "Anton",
      overflow: "hidden",
    },
  },
  // sun glow
  h("div", {
    style: {
      position: "absolute",
      left: W / 2 - SUN,
      top: HORIZON - SUN * 1.25,
      width: SUN * 2,
      height: SUN * 2,
      borderRadius: SUN,
      background: "radial-gradient(closest-side, rgba(255,46,136,.55), rgba(255,138,61,.2) 60%, transparent 80%)",
    },
  }),
  // sun
  h(
    "div",
    {
      style: {
        position: "absolute",
        left: W / 2 - SUN / 2,
        top: HORIZON - SUN * 0.78,
        width: SUN,
        height: SUN,
        borderRadius: SUN / 2,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      },
    },
    ...sunBars(),
  ),
  h("img", { src: palmUri(false), width: 340, height: 300, style: { position: "absolute", left: -60, top: HORIZON - 298 } }),
  h("img", { src: palmUri(false), width: 190, height: 168, style: { position: "absolute", left: 210, top: HORIZON - 166, opacity: 0.85 } }),
  h("img", { src: palmUri(true), width: 300, height: 265, style: { position: "absolute", right: -50, top: HORIZON - 263 } }),
  h("img", { src: palmUri(true), width: 160, height: 141, style: { position: "absolute", right: 230, top: HORIZON - 139, opacity: 0.8 } }),
  // floor
  h(
    "div",
    {
      style: {
        position: "absolute",
        left: 0,
        top: HORIZON,
        width: W,
        height: H - HORIZON,
        display: "flex",
        background: "linear-gradient(180deg,#3a0d55,#0d0420)",
        borderTop: "3px solid #ff2e88",
      },
    },
    h("img", { src: gridSvg(), width: W, height: H - HORIZON }),
  ),
  // text
  h(
    "div",
    {
      style: {
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: HORIZON,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 40,
      },
    },
    h("div", { style: { fontSize: 30, letterSpacing: 14, color: "#22d3ee", fontFamily: "Anton" } }, "GTA VI EN VIVO"),
    h(
      "div",
      {
        style: {
          fontSize: 190,
          lineHeight: 1,
          marginTop: 6,
          color: "#ffe3f0",
          textShadow: "0 6px 0 rgba(13,4,32,.75), 0 0 18px rgba(255,46,136,.85)",
        },
      },
      "PABLOMOTO",
    ),
    h(
      "div",
      { style: { fontSize: 40, marginTop: 14, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,.6)" } },
      "TWITCH · KICK · DESDE COLOMBIA",
    ),
  ),
);

const icon = h(
  "div",
  {
    style: {
      width: 180,
      height: 180,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(180deg,#2a0f4a,#0d0420)",
      fontFamily: "Anton",
    },
  },
  h(
    "div",
    {
      style: {
        fontSize: 136,
        lineHeight: 1,
        color: "#ffe3f0",
        marginTop: 8,
        textShadow: "0 0 14px #ff2e88, 0 0 32px #ff2e88",
      },
    },
    "P",
  ),
);

async function render(el, width, height, out) {
  const res = new ImageResponse(el, { width, height, fonts });
  await writeFile(out, Buffer.from(await res.arrayBuffer()));
  console.log("wrote", out.pathname);
}

await render(og, W, H, new URL("../public/og.png", import.meta.url));
await render(icon, 180, 180, new URL("../public/apple-touch-icon.png", import.meta.url));
