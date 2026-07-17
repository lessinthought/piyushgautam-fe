"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { aboutBio, aboutFacts, profile } from "@/lib/data";
import { Marquee } from "./marquee";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } },
};

export function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative w-full border-b-2 border-ink bg-bone">
      <div className="border-b-2 border-ink bg-coral py-2 text-bone">
        <Marquee
          items={["ABOUT", "PIYUSH GAUTAM", "BUILDING CERNIS", "BENGALURU", "IIT KGP", "AVAILABLE"]}
          size="sm"
          reverse
        />
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-6 px-4 py-16 md:gap-8 md:px-8 md:py-24">
        {/* Section label */}
        <div className="col-span-12 flex items-baseline justify-between border-b-2 border-ink pb-3 font-mono text-xs uppercase">
          <span>§ 01 — About</span>
          <span className="opacity-60">/ {profile.location}</span>
        </div>

        {/* Photo column */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="col-span-12 md:col-span-5"
        >
          <div className="relative">
            <div
              aria-hidden
              className="absolute -left-3 -top-3 h-full w-full brut-border bg-zap md:-left-5 md:-top-5"
            />
            <div className="relative brut-border overflow-hidden bg-bone">
              <Image
                src="/about.jpg"
                alt={`${profile.name}, casual portrait`}
                width={900}
                height={1400}
                priority={false}
                className="h-[420px] w-full object-cover md:h-[640px]"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t-2 border-ink bg-bone px-3 py-2 font-mono text-[10px] uppercase md:text-xs">
                <span>frame_01.jpg</span>
                <span className="opacity-60">f/2.8 · 50mm</span>
              </div>
            </div>
            <div
              aria-hidden
              className="absolute -bottom-4 -right-4 hidden h-24 w-24 brut-border bg-coral md:block"
            />
          </div>

          {/* Brand stamp */}
          <motion.div
            initial={{ rotate: reduce ? 0 : -8, opacity: 0 }}
            whileInView={{ rotate: reduce ? 0 : -8, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-8 inline-flex items-center gap-3 brut-border bg-bone p-2 brut-shadow"
          >
            <Image
              src="/mark.png"
              alt="Piyush Gautam monogram"
              width={56}
              height={56}
              className="h-12 w-12 md:h-14 md:w-14"
            />
            <span className="px-2 font-mono text-[11px] uppercase leading-tight">
              Piyush Gautam
              <br />
              <span className="opacity-60">est. 2026 · made in india</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Bio + facts */}
        <div className="col-span-12 md:col-span-7 md:pl-6 lg:pl-10">
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            className="font-display uppercase text-7xl md:text-8xl lg:text-9xl"
          >
            HI<span className="text-coral">.</span>
            <br />
            I&rsquo;M PIYUSH<span className="text-coral">.</span>
          </motion.h2>

          <div className="mt-8 space-y-5 text-lg leading-relaxed md:text-xl">
            {aboutBio.map((p, i) => (
              <motion.p
                key={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ delay: i * 0.08 }}
              >
                {p}
              </motion.p>
            ))}
          </div>

          {/* Facts grid */}
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {aboutFacts.map((f, i) => (
              <motion.div
                key={f.label}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ delay: 0.2 + i * 0.06 }}
                className="brut-border bg-bone p-4"
              >
                <div className="font-mono text-[10px] uppercase opacity-60">{f.label}</div>
                <div className="mt-1 break-words font-display text-xl uppercase leading-tight md:text-2xl lg:text-2xl xl:text-3xl">
                  {f.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quote tile */}
          <motion.blockquote
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ delay: 0.4 }}
            className="relative mt-10 brut-border bg-zap p-6 md:p-8"
          >
            <span aria-hidden className="absolute -left-3 -top-6 font-display text-7xl text-ink md:-top-8 md:text-9xl">
              &ldquo;
            </span>
            <p className="font-display text-2xl uppercase leading-tight md:text-4xl">
              If I can&apos;t explain the layer below,{" "}
              <span className="text-coral">I don&apos;t understand the one I&apos;m in.</span>
            </p>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
