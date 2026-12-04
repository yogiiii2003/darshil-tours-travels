import type { VehicleKind } from "@/data/fleet";

type Shape = { body: string; windows: string[]; wheels: [number, number]; r: number; light: [number, number]; stripe?: [number, number, number] };

/* Side-profile silhouettes, all facing right, ground at y=130 */
const shapes: Record<VehicleKind, Shape> = {
  sedan: {
    body: "M20 118 C20 104 28 98 44 96 L104 90 C122 72 146 58 178 56 L240 56 C262 56 282 66 300 86 L352 92 C372 95 382 104 382 118 L382 124 C382 128 379 130 375 130 L27 130 C23 130 20 128 20 124 Z",
    windows: ["M120 90 C134 76 152 66 178 64 L206 64 L206 90 Z", "M214 64 L240 64 C258 64 274 72 288 90 L214 90 Z"],
    wheels: [98, 310],
    r: 22,
    light: [372, 104],
    stripe: [40, 104, 320],
  },
  suv: {
    body: "M20 120 L20 92 C20 84 26 80 34 79 L70 76 L108 46 C114 41 120 40 128 40 L270 40 C282 40 290 44 298 52 L326 80 L360 86 C374 89 382 98 382 110 L382 124 C382 128 379 130 375 130 L27 130 C23 130 20 128 20 124 Z",
    windows: ["M86 78 L116 50 L178 50 L178 78 Z", "M186 50 L262 50 C272 50 280 54 286 60 L304 78 L186 78 Z"],
    wheels: [100, 306],
    r: 24,
    light: [372, 98],
    stripe: [36, 100, 330],
  },
  muv: {
    body: "M18 120 L18 70 C18 56 26 48 40 46 L260 42 C276 42 286 46 296 56 L330 84 L362 90 C376 93 384 102 384 114 L384 124 C384 128 381 130 377 130 L25 130 C21 130 18 128 18 124 Z",
    windows: ["M36 54 C36 52 38 50 42 50 L104 49 L104 80 L36 80 Z", "M112 49 L190 47 L190 80 L112 80 Z", "M198 47 L258 46 C268 46 276 50 284 58 L304 80 L198 80 Z"],
    wheels: [96, 312],
    r: 23,
    light: [374, 100],
    stripe: [30, 98, 340],
  },
  tempo: {
    body: "M16 122 L16 34 C16 24 22 18 32 18 L300 18 C312 18 320 24 326 34 L346 74 L366 80 C378 84 386 94 386 108 L386 124 C386 128 383 130 379 130 L23 130 C19 130 16 128 16 124 Z",
    windows: ["M34 32 h44 v32 h-44 Z", "M86 32 h44 v32 h-44 Z", "M138 32 h44 v32 h-44 Z", "M190 32 h44 v32 h-44 Z", "M242 32 h44 v32 h-44 Z", "M296 32 L318 32 L338 72 L296 72 Z"],
    wheels: [86, 318],
    r: 22,
    light: [376, 96],
    stripe: [30, 88, 346],
  },
  bus: {
    body: "M8 122 L8 26 C8 18 14 12 22 12 L370 12 C382 12 390 20 391 32 L392 120 C392 126 389 130 383 130 L15 130 C11 130 8 127 8 122 Z",
    windows: ["M22 26 h46 v40 h-46 Z", "M76 26 h46 v40 h-46 Z", "M130 26 h46 v40 h-46 Z", "M184 26 h46 v40 h-46 Z", "M238 26 h46 v40 h-46 Z", "M292 26 h46 v40 h-46 Z", "M350 26 L378 26 C382 26 384 30 384 34 L384 72 L350 72 Z"],
    wheels: [80, 312],
    r: 22,
    light: [384, 104],
    stripe: [16, 84, 370],
  },
};

export function VehicleArt({ kind, spinning = false, className }: { kind: VehicleKind; spinning?: boolean; className?: string }) {
  const s = shapes[kind];
  return (
    <svg viewBox="0 0 400 160" className={className} aria-hidden>
      <defs>
        <linearGradient id={`body-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b7a5d" />
          <stop offset="0.55" stopColor="#1f6049" />
          <stop offset="1" stopColor="#10392a" />
        </linearGradient>
        <linearGradient id={`glass-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3f0e9" />
          <stop offset="1" stopColor="#9ccfd8" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="146" rx="180" ry="8" fill="#06190f" opacity="0.18" />
      <path d={s.body} fill={`url(#body-${kind})`} />
      <path d={s.body} fill="none" stroke="#86bea6" strokeOpacity="0.35" strokeWidth="1.5" />
      {s.windows.map((w, i) => (
        <path key={i} d={w} fill={`url(#glass-${kind})`} opacity="0.92" />
      ))}
      {s.stripe && <rect x={s.stripe[0]} y={s.stripe[1]} width={s.stripe[2]} height="5" rx="2.5" fill="#f6a823" />}
      <ellipse cx={s.light[0]} cy={s.light[1]} rx="7" ry="4.5" fill="#ffd98c" />
      <rect x="22" y={s.light[1] - 4} width="8" height="8" rx="2" fill="#e85d4a" opacity="0.9" />
      {s.wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={130} r={s.r + 4} fill="#fbf7ef" opacity="0.15" />
          <circle cx={cx} cy={130} r={s.r} fill="#0b1611" />
          <g
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: spinning ? "wheel-spin .45s linear infinite" : "none",
            }}
          >
            <circle cx={cx} cy={130} r={s.r * 0.55} fill="#c9d2cd" />
            {[0, 60, 120].map((a) => (
              <rect key={a} x={cx - 1.5} y={130 - s.r * 0.55} width="3" height={s.r * 1.1} fill="#7c8a83" transform={`rotate(${a} ${cx} 130)`} />
            ))}
            <circle cx={cx} cy={130} r={s.r * 0.18} fill="#0b1611" />
          </g>
        </g>
      ))}
    </svg>
  );
}
