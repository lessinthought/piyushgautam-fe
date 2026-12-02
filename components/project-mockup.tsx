"use client";

import { motion } from "framer-motion";
import type { Project } from "@/lib/data";

/**
 * Abstract, NDA-safe project mockups. No client UI — just shape language
 * tuned to the product domain.
 */
export function ProjectMockup({ project }: { project: Project }) {
  const { palette, shape } = project;

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden brut-border"
      style={{ background: palette.bg, color: palette.ink }}
      aria-hidden
    >
      {/* Frame chrome */}
      <div
        className="absolute left-0 right-0 top-0 flex h-7 items-center gap-2 border-b-2 px-3"
        style={{ borderColor: palette.ink }}
      >
        <span className="h-2 w-2 rounded-full" style={{ background: palette.accent }} />
        <span className="h-2 w-2 rounded-full opacity-60" style={{ background: palette.ink }} />
        <span className="h-2 w-2 rounded-full opacity-30" style={{ background: palette.ink }} />
        <span className="ml-3 font-mono text-[10px] uppercase opacity-70">{project.id}.app</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 top-7 p-4">
        {shape === "stack" && <StackShape palette={palette} />}
        {shape === "wave" && <WaveShape palette={palette} />}
        {shape === "grid" && <GridShape palette={palette} />}
        {shape === "orbit" && <OrbitShape palette={palette} />}
        {shape === "scan" && <ScanShape palette={palette} />}
        {shape === "node" && <NodeShape palette={palette} variant={project.id} />}
      </div>
    </div>
  );
}

type P = { palette: { bg: string; ink: string; accent: string } };

function StackShape({ palette }: P) {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center gap-2">
        <div className="h-2 w-12 rounded-full" style={{ background: palette.ink, opacity: 0.5 }} />
        <div className="h-2 w-20 rounded-full" style={{ background: palette.ink, opacity: 0.3 }} />
      </div>
      <div className="grid flex-1 grid-cols-12 gap-2 pt-2">
        <div className="col-span-4 flex flex-col gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ width: 0 }}
              whileInView={{ width: `${50 + Math.sin(i) * 30}%` }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              viewport={{ once: true }}
              className="h-3 rounded-sm"
              style={{ background: palette.ink, opacity: 0.4 }}
            />
          ))}
        </div>
        <div className="col-span-8 relative overflow-hidden border-2" style={{ borderColor: palette.ink }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-4xl uppercase tracking-tight md:text-6xl" style={{ color: palette.accent }}>
              STEP 04 / 16
            </span>
          </div>
          <div
            className="absolute bottom-3 left-3 right-3 h-2 rounded-full"
            style={{ background: palette.ink, opacity: 0.2 }}
          >
            <motion.div
              initial={{ width: "0%" }}
              whileInView={{ width: "25%" }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: true }}
              className="h-full rounded-full"
              style={{ background: palette.accent }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function WaveShape({ palette }: P) {
  return (
    <div className="flex h-full flex-col">
      <div className="font-display text-3xl uppercase leading-tight md:text-5xl" style={{ color: palette.ink }}>
        Built to win
        <br />
        <span style={{ color: palette.accent }}>listings.</span>
      </div>
      <div className="relative mt-auto h-2/3">
        <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full">
          <motion.path
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            viewport={{ once: true }}
            d="M10 80 L40 80 L40 50 L100 50 L100 20 L160 20 L160 80 L190 80"
            fill="none"
            stroke={palette.accent}
            strokeWidth="3"
          />
        </svg>
        <div
          className="absolute right-3 top-3 brut-border bg-bone px-2 py-1 font-mono text-[10px] uppercase"
          style={{ color: palette.ink, borderColor: palette.ink }}
        >
          ROOF · 7 yrs
        </div>
        <div
          className="absolute right-10 top-12 brut-border bg-bone px-2 py-1 font-mono text-[10px] uppercase"
          style={{ color: palette.ink, borderColor: palette.ink }}
        >
          WIN · 2021
        </div>
      </div>
    </div>
  );
}

function GridShape({ palette }: P) {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <span className="font-display text-2xl uppercase md:text-4xl" style={{ color: palette.ink }}>
          Compliance
        </span>
        <span className="font-mono text-[10px] uppercase" style={{ color: palette.accent }}>
          ISO 27001 · NIS2
        </span>
      </div>
      <div className="grid flex-1 grid-cols-4 grid-rows-3 gap-2">
        {Array.from({ length: 12 }).map((_, i) => {
          const filled = [0, 1, 4, 5, 6, 8, 9, 11].includes(i);
          return (
            <motion.div
              key={i}
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              viewport={{ once: true }}
              className="border-2"
              style={{
                borderColor: palette.ink,
                background: filled ? palette.accent : "transparent",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

function OrbitShape({ palette }: P) {
  return (
    <div className="relative h-full">
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="relative h-40 w-40 md:h-56 md:w-56"
        >
          <div className="absolute inset-0 rounded-full border-2 border-dashed" style={{ borderColor: palette.accent, opacity: 0.6 }} />
          <div
            className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full"
            style={{ background: palette.accent }}
          />
          <div
            className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full"
            style={{ background: palette.ink }}
          />
        </motion.div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="font-display text-3xl uppercase md:text-5xl" style={{ color: palette.accent }}>
            AVATAR
          </div>
          <div className="font-mono text-[10px] uppercase opacity-60" style={{ color: palette.ink }}>
            three.js · webgl
          </div>
        </div>
      </div>
    </div>
  );
}

function ScanShape({ palette }: P) {
  return (
    <div className="relative h-full overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="border-r" style={{ borderColor: palette.ink, opacity: 0.15 }} />
        ))}
      </div>
      <svg viewBox="0 0 200 150" className="absolute inset-0 h-full w-full">
        <motion.g
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* simple stick figure */}
          <circle cx="100" cy="35" r="10" fill={palette.ink} />
          <line x1="100" y1="45" x2="100" y2="90" stroke={palette.ink} strokeWidth="3" />
          <line x1="100" y1="55" x2="75" y2="80" stroke={palette.ink} strokeWidth="3" />
          <line x1="100" y1="55" x2="125" y2="75" stroke={palette.ink} strokeWidth="3" />
          <line x1="100" y1="90" x2="80" y2="125" stroke={palette.ink} strokeWidth="3" />
          <line x1="100" y1="90" x2="120" y2="125" stroke={palette.ink} strokeWidth="3" />
        </motion.g>
      </svg>
      <motion.div
        initial={{ y: "-100%" }}
        animate={{ y: "120%" }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-1"
        style={{ background: palette.accent, boxShadow: `0 0 16px ${palette.accent}` }}
      />
      <div className="absolute bottom-2 left-2 font-mono text-[10px] uppercase" style={{ color: palette.ink }}>
        mediapipe.pose · 60fps
      </div>
    </div>
  );
}

const NODE_FLOWS: Record<string, { labels: string[]; caption: string }> = {
  cernis: {
    labels: ["SOURCE", "ASSESS", "RANK", "REVIEW", "SHORTLIST", "HIRE ✓"],
    caption: "cernis · 24–72h",
  },
  wywa: {
    labels: ["JIRA", "n8n", "CLAUDE", "REPO", "TESTS", "PR ✓"],
    caption: "wywa · auto",
  },
};

// Labels fill the slots in reading order: top row, then bottom row.
const NODE_SLOTS = [
  { x: 12, y: 20 },
  { x: 50, y: 20 },
  { x: 88, y: 20 },
  { x: 12, y: 70 },
  { x: 50, y: 70 },
  { x: 88, y: 70 },
];

function NodeShape({ palette, variant }: P & { variant: string }) {
  const flow = NODE_FLOWS[variant] ?? NODE_FLOWS.wywa;
  const nodes = NODE_SLOTS.map((slot, i) => ({ ...slot, label: flow.labels[i] }));
  return (
    <div className="relative h-full">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <motion.path
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          viewport={{ once: true }}
          d="M12 20 L50 20 L88 20 L88 70 L50 70 L12 70"
          fill="none"
          stroke={palette.accent}
          strokeWidth="0.6"
          strokeDasharray="2 2"
        />
      </svg>
      {nodes.map((n, i) => (
        <motion.div
          key={n.label}
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          viewport={{ once: true }}
          className="absolute flex items-center justify-center brut-border bg-ink px-2 py-1 font-mono text-[10px] uppercase"
          style={{
            top: `${n.y}%`,
            left: `${n.x}%`,
            color: palette.accent,
            borderColor: palette.accent,
            transform: "translate(-50%, -50%)",
          }}
        >
          {n.label}
        </motion.div>
      ))}
      <div
        className="absolute bottom-2 right-2 font-mono text-[10px] uppercase"
        style={{ color: palette.accent, opacity: 0.7 }}
      >
        {flow.caption}
      </div>
    </div>
  );
}
