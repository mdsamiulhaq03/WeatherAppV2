"use client";
import { motion } from "framer-motion";

const ease = [0.4, 0, 0.6, 1];

// SunIcon — rotating rays with pulsing glow
export function SunIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <motion.circle
        cx="32" cy="32" r="10"
        fill="#FCD34D"
        animate={{ scale: [1, 1.12, 1], opacity: [1, 0.85, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{ originX: "32px", originY: "32px", transformOrigin: "32px 32px" }}
      >
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 32 + 14 * Math.cos(rad);
          const y1 = 32 + 14 * Math.sin(rad);
          const x2 = 32 + 22 * Math.cos(rad);
          const y2 = 32 + 22 * Math.sin(rad);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" />;
        })}
      </motion.g>
      <motion.circle
        cx="32" cy="32" r="14"
        fill="none" stroke="#FDE68A" strokeWidth="1"
        animate={{ r: [14, 18, 14], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

// MoonIcon — crescent with twinkling stars
export function MoonIcon({ size = 64 }: { size?: number }) {
  const stars = [
    { x: 48, y: 14, r: 1.5, delay: 0 },
    { x: 54, y: 28, r: 1, delay: 0.4 },
    { x: 44, y: 40, r: 1.2, delay: 0.8 },
    { x: 58, y: 18, r: 1, delay: 1.2 },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <motion.path
        d="M32 10 A22 22 0 1 0 54 32 A14 14 0 1 1 32 10Z"
        fill="#C4B5FD"
        animate={{ opacity: [1, 0.8, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      {stars.map((s, i) => (
        <motion.circle
          key={i} cx={s.x} cy={s.y} r={s.r}
          fill="white"
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

// CloudIcon — gently drifting cloud
export function CloudIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <motion.g
        animate={{ x: [0, 4, 0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <ellipse cx="32" cy="36" rx="20" ry="12" fill="#94A3B8" />
        <circle cx="22" cy="34" r="10" fill="#94A3B8" />
        <circle cx="36" cy="30" r="13" fill="#94A3B8" />
        <circle cx="46" cy="35" r="8" fill="#94A3B8" />
      </motion.g>
    </svg>
  );
}

// PartlyCloudyIcon — rotating sun behind a floating cloud
export function PartlyCloudyIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "24px 24px" }}
      >
        <circle cx="24" cy="24" r="8" fill="#FCD34D" />
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 24 + 10 * Math.cos(rad);
          const y1 = 24 + 10 * Math.sin(rad);
          const x2 = 24 + 16 * Math.cos(rad);
          const y2 = 24 + 16 * Math.sin(rad);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round" />;
        })}
      </motion.g>
      <motion.g
        animate={{ x: [0, 3, 0, -3, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <ellipse cx="38" cy="44" rx="16" ry="10" fill="#94A3B8" />
        <circle cx="28" cy="42" r="9" fill="#94A3B8" />
        <circle cx="40" cy="38" r="11" fill="#94A3B8" />
        <circle cx="50" cy="43" r="7" fill="#94A3B8" />
      </motion.g>
    </svg>
  );
}

// RainIcon — cloud with animated falling drops
export function RainIcon({ size = 64 }: { size?: number }) {
  const drops = [
    { x: 24, delay: 0 },
    { x: 32, delay: 0.3 },
    { x: 40, delay: 0.6 },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="28" rx="18" ry="11" fill="#64748B" />
      <circle cx="22" cy="26" r="9" fill="#64748B" />
      <circle cx="36" cy="22" r="12" fill="#64748B" />
      <circle cx="46" cy="27" r="7" fill="#64748B" />
      {drops.map((d, i) => (
        <motion.line
          key={i}
          x1={d.x} y1={40} x2={d.x - 3} y2={52}
          stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round"
          animate={{ opacity: [0, 1, 0], y: [0, 6, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: d.delay, ease: "easeIn" }}
        />
      ))}
    </svg>
  );
}

// HeavyRainIcon — dense angled rainfall
export function HeavyRainIcon({ size = 64 }: { size?: number }) {
  const drops = [
    { x: 18, delay: 0 },
    { x: 26, delay: 0.15 },
    { x: 34, delay: 0.3 },
    { x: 42, delay: 0.45 },
    { x: 50, delay: 0.6 },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="26" rx="20" ry="12" fill="#475569" />
      <circle cx="20" cy="24" r="10" fill="#475569" />
      <circle cx="36" cy="20" r="14" fill="#475569" />
      <circle cx="48" cy="26" r="8" fill="#475569" />
      {drops.map((d, i) => (
        <motion.line
          key={i}
          x1={d.x} y1={38} x2={d.x - 5} y2={56}
          stroke="#60A5FA" strokeWidth="2" strokeLinecap="round"
          animate={{ opacity: [0, 1, 0], y: [0, 8, 0] }}
          transition={{ duration: 0.7, repeat: Infinity, delay: d.delay, ease: "easeIn" }}
        />
      ))}
    </svg>
  );
}

// SnowIcon — drifting snowflakes
export function SnowIcon({ size = 64 }: { size?: number }) {
  const flakes = [
    { cx: 22, cy: 44, delay: 0 },
    { cx: 32, cy: 48, delay: 0.4 },
    { cx: 42, cy: 44, delay: 0.8 },
    { cx: 27, cy: 56, delay: 0.2 },
    { cx: 38, cy: 56, delay: 0.6 },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="28" rx="18" ry="11" fill="#64748B" />
      <circle cx="22" cy="26" r="9" fill="#64748B" />
      <circle cx="36" cy="22" r="12" fill="#64748B" />
      <circle cx="46" cy="27" r="7" fill="#64748B" />
      {flakes.map((f, i) => (
        <motion.g key={i}
          animate={{ y: [0, 6, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: f.delay, ease: "easeInOut" }}
        >
          <circle cx={f.cx} cy={f.cy} r="2.5" fill="#BAE6FD" />
          <line x1={f.cx - 4} y1={f.cy} x2={f.cx + 4} y2={f.cy} stroke="#BAE6FD" strokeWidth="1" />
          <line x1={f.cx} y1={f.cy - 4} x2={f.cx} y2={f.cy + 4} stroke="#BAE6FD" strokeWidth="1" />
        </motion.g>
      ))}
    </svg>
  );
}

// ThunderIcon — flashing lightning bolt
export function ThunderIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="24" rx="20" ry="12" fill="#374151" />
      <circle cx="20" cy="22" r="10" fill="#374151" />
      <circle cx="36" cy="16" r="14" fill="#374151" />
      <circle cx="48" cy="23" r="8" fill="#374151" />
      <motion.path
        d="M34 32 L26 46 L33 46 L29 58 L44 40 L36 40 L42 32Z"
        fill="#FDE047"
        animate={{ opacity: [1, 0.2, 1, 0.5, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.1, 0.2, 0.3, 1], ease: "easeInOut" }}
      />
    </svg>
  );
}

// WindIcon — animated flowing wind lines
export function WindIcon({ size = 64 }: { size?: number }) {
  const lines = [
    { y: 20, width: 36, delay: 0 },
    { y: 30, width: 28, delay: 0.2 },
    { y: 40, width: 40, delay: 0.4 },
    { y: 50, width: 20, delay: 0.6 },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {lines.map((l, i) => (
        <motion.path
          key={i}
          d={`M8 ${l.y} Q${8 + l.width / 2} ${l.y - 6} ${8 + l.width} ${l.y}`}
          fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round"
          animate={{ x: [0, 6, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: l.delay, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

// FogIcon — layered shifting fog lines
export function FogIcon({ size = 64 }: { size?: number }) {
  const layers = [14, 24, 34, 44, 54];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {layers.map((y, i) => (
        <motion.line
          key={i}
          x1={8} y1={y} x2={56} y2={y}
          stroke="#94A3B8" strokeWidth="3" strokeLinecap="round"
          animate={{ x: [0, i % 2 === 0 ? 4 : -4, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

// SunriseIcon — rising sun with animated arrow
export function SunriseIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <line x1="8" y1="44" x2="56" y2="44" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
      <motion.g
        animate={{ y: [4, 0, 4] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="32" cy="40" r="9" fill="#FCD34D" />
        {[0, 45, 135, 180, 225, 315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 32 + 12 * Math.cos(rad);
          const y1 = 40 + 12 * Math.sin(rad);
          const x2 = 32 + 18 * Math.cos(rad);
          const y2 = 40 + 18 * Math.sin(rad);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round" />;
        })}
      </motion.g>
      <motion.path
        d="M32 20 L27 28 L32 26 L37 28Z"
        fill="#FDE68A"
        animate={{ opacity: [0.5, 1, 0.5], y: [2, 0, 2] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

// RainbowIcon — sequentially drawing rainbow arcs
export function RainbowIcon({ size = 64 }: { size?: number }) {
  const arcs = [
    { r: 26, color: "#EF4444" },
    { r: 22, color: "#F97316" },
    { r: 18, color: "#EAB308" },
    { r: 14, color: "#22C55E" },
    { r: 10, color: "#3B82F6" },
    { r: 6, color: "#8B5CF6" },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {arcs.map((a, i) => (
        <motion.path
          key={i}
          d={`M${32 - a.r} 48 A${a.r} ${a.r} 0 0 1 ${32 + a.r} 48`}
          fill="none" stroke={a.color} strokeWidth="3" strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: i * 0.15, repeat: Infinity, repeatDelay: 2 }}
        />
      ))}
    </svg>
  );
}
