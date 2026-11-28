// Synthwave / Vice City backdrop (pure CSS animations, rendered at build time).
// Mirrors the look of the stream overlays: sunset sky, striped sun, palms, neon grid.

const PALM_PATHS = [
  "M190 300 C200 220 205 150 215 80 L225 80 C222 150 220 220 214 300 Z",
  "M220 82 C170 40 110 40 60 70 C120 55 170 65 220 90 Z M220 82 C260 30 330 20 380 45 C320 40 270 55 222 92 Z M220 80 C200 20 150 0 110 5 C160 20 195 45 218 88 Z M222 82 C250 40 300 30 340 90 C300 60 260 60 224 90 Z M218 84 C180 70 130 90 100 140 C140 100 180 92 220 92 Z",
];

// Deterministic pseudo-random so build output is stable.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const rand = rng(42);
const STARS = Array.from({ length: 70 }, () => ({
  left: `${(rand() * 100).toFixed(2)}%`,
  top: `${(rand() * 58).toFixed(2)}%`,
  size: rand() < 0.15 ? 3 : rand() < 0.5 ? 2 : 1,
  delay: `${(rand() * 6).toFixed(2)}s`,
  duration: `${(2.5 + rand() * 4).toFixed(2)}s`,
}));

function Palm({ className }: { className: string }) {
  return (
    <svg className={`palm ${className}`} viewBox="50 0 340 300" aria-hidden="true">
      <g className="palm-sway">
        {PALM_PATHS.map((d) => (
          <path key={d.length} d={d} />
        ))}
      </g>
    </svg>
  );
}

export function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="sky" />
      <div className="stars">
        {STARS.map((s, i) => (
          <span
            key={i}
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
      </div>
      <div className="sun-wrap">
        <div className="sun-glow" />
        <div className="sun" />
      </div>
      <Palm className="palm-l1" />
      <Palm className="palm-l2" />
      <Palm className="palm-r1" />
      <Palm className="palm-r2" />
      <div className="floor">
        <div className="grid-floor" />
        <div className="floor-haze" />
      </div>
      <div className="scanlines" />
      <div className="vignette" />
    </div>
  );
}
