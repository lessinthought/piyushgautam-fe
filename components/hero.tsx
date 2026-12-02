"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import anime from "animejs";
import { ThreeBg } from "./three-bg";
import { Marquee } from "./marquee";
import { profile } from "@/lib/data";

const HEADLINE_TOP = ["FROM", "NAND"];
const HEADLINE_BOT = ["TO", "PRODUCTION."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.querySelectorAll<HTMLElement>(".reveal-line > span").forEach((s) => {
        s.style.transform = "translateY(0)";
      });
      return;
    }
    const tl = anime.timeline({ easing: "cubicBezier(.2,.8,.2,1)" });
    tl.add({
      targets: root.querySelectorAll(".pre-reveal"),
      translateY: ["100%", "0%"],
      duration: 700,
      delay: anime.stagger(60),
    })
      .add(
        {
          targets: root.querySelectorAll(".word-reveal > span"),
          translateY: ["110%", "0%"],
          rotate: ["6deg", "0deg"],
          duration: 900,
          delay: anime.stagger(80),
        },
        "-=400",
      )
      .add(
        {
          targets: root.querySelectorAll(".sub-reveal"),
          translateY: ["100%", "0%"],
          opacity: [0, 1],
          duration: 700,
          delay: anime.stagger(40),
        },
        "-=500",
      );
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden border-b-2 border-ink bg-bone pt-16 md:pt-[68px]"
    >
      <ThreeBg />

      {/* Status bar — wraps to multiple rows when needed, rows centered */}
      <div className="relative z-10 flex flex-wrap content-center items-center gap-x-4 gap-y-1 border-b-2 border-ink bg-bone/70 px-3 py-2 font-mono text-[10px] leading-none uppercase backdrop-blur-sm md:px-4 md:text-xs">
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          <span className="inline-block h-2 w-2 flex-shrink-0 animate-pulse bg-coral" />
          <span className="hidden md:inline">Available · AI &amp; SWE roles · consulting</span>
          <span className="md:hidden">Available · open</span>
        </span>
        <span className="whitespace-nowrap">{profile.location} · IST</span>
        <span className="ml-auto whitespace-nowrap">v1.0 · &apos;26</span>
      </div>

      {/* Top marquee */}
      <div className="relative z-10 border-b-2 border-ink bg-zap py-2">
        <Marquee
          items={[
            "OPEN TO WORK",
            "BUILDING CERNIS",
            "CERNIS.AI",
            "HIRING, OFF YOUR PLATE",
            "FROM NAND TO PRODUCTION",
            "LLMS · AGENTS · COMPILERS",
            "BENGALURU · IST",
            "EX-SIGMARED · EX-PIRAMAL · EX-FLAM",
            "IIT KGP '24",
          ]}
          size="sm"
          className="text-ink"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col gap-6 px-4 pb-10 pt-8 md:gap-10 md:px-8 md:pb-14 md:pt-12">
        {/* Top-row meta */}
        <div className="grid grid-cols-12 items-end gap-4 font-mono text-xs uppercase">
          <div className="col-span-12 md:col-span-7">
            <div className="reveal-line">
              <span className="pre-reveal inline-block">[ portfolio · 2026 — piyush gautam ]</span>
            </div>
          </div>
          <div className="col-span-12 md:col-span-5 md:text-right">
            <div className="reveal-line">
              <span className="pre-reveal inline-block">scroll &nbsp;↓</span>
            </div>
          </div>
        </div>

        {/* Headline + photo block */}
        <div className="grid grid-cols-12 items-start gap-6 md:gap-8">
          <h1 className="col-span-12 font-display uppercase leading-[0.85] lg:col-span-8">
            <span className="sr-only">
              Piyush Gautam — founder and AI engineer in Bengaluru, building Cernis.{" "}
            </span>
            <span className="block text-7xl md:text-8xl lg:text-9xl">
              {HEADLINE_TOP.map((word, i) => (
                <span
                  key={word}
                  className="word-reveal mr-3 inline-block overflow-hidden align-top md:mr-6"
                >
                  <span className="inline-block">{word}</span>
                  {i === 0 && (
                    <span className="ml-3 inline-block text-coral md:ml-6" aria-hidden>
                      →
                    </span>
                  )}
                </span>
              ))}
            </span>
            <span className="block pt-3 text-7xl md:text-8xl lg:text-9xl">
              <span className="word-reveal mr-3 inline-block overflow-hidden align-top md:mr-6">
                <span className="inline-block">{HEADLINE_BOT[0]}</span>
              </span>
              <span className="word-reveal mr-3 inline-block overflow-hidden align-top">
                <span className="inline-block bg-ink px-2 text-zap md:px-4">
                  {HEADLINE_BOT[1]}
                </span>
              </span>
            </span>
          </h1>

          {/* Hero portrait card */}
          <div className="col-span-12 lg:col-span-4">
            <div className="relative mx-auto w-full max-w-[260px] -rotate-2 sm:max-w-[300px] md:max-w-[360px] lg:ml-auto lg:mr-0 lg:max-w-[420px] xl:max-w-[480px]">
              <div
                aria-hidden
                className="absolute -left-2 -top-2 h-full w-full brut-border bg-zap md:-left-3 md:-top-3"
              />
              <div className="relative brut-border overflow-hidden bg-bone">
                <Image
                  src="/hero.jpg"
                  alt="Piyush Gautam, looking out at a hill view"
                  width={760}
                  height={1100}
                  priority
                  sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 30vw"
                  className="aspect-[3/4] w-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t-2 border-ink bg-bone px-3 py-2 font-mono text-[10px] uppercase">
                  <span>// piyush.g — looking ahead</span>
                  <span className="text-coral">●REC</span>
                </div>
              </div>
              <a
                href={profile.building.url}
                target="_blank"
                rel="noreferrer"
                className="absolute -bottom-3 -right-3 cursor-pointer brut-border bg-coral px-3 py-1 font-mono text-[10px] uppercase text-bone transition hover:bg-ink hover:text-zap"
              >
                Building {profile.building.name} ↗
              </a>
            </div>
          </div>
        </div>

        {/* Subhead grid */}
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <div className="reveal-line block">
              <span className="sub-reveal block max-w-md text-base leading-relaxed md:text-xl">
                Building{" "}
                <a
                  href={profile.building.url}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-coral decoration-2 underline-offset-4 hover:text-coral"
                >
                  <strong>Cernis</strong> ↗
                </a>
                , a hiring platform that takes the funnel off founders&apos; plates.
                Previously <strong>SigmaRed</strong>, <strong>Piramal</strong>, and{" "}
                <strong>Flam</strong>. LLMs, multi-agent systems, compilers, real-time
                graphics.
              </span>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-7 lg:flex lg:items-end lg:justify-end">
            <div className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="reveal-line inline-block"
                aria-label="See the work"
              >
                <span className="sub-reveal inline-block cursor-pointer brut-border bg-ink px-5 py-3 font-mono text-sm uppercase tracking-tight text-zap brut-shadow-coral transition hover:bg-coral hover:text-ink">
                  See the work →
                </span>
              </a>
              <a
                href="#contact"
                className="reveal-line inline-block"
                aria-label="Hire me"
              >
                <span className="sub-reveal inline-block cursor-pointer brut-border bg-bone px-5 py-3 font-mono text-sm uppercase tracking-tight text-ink brut-shadow transition hover:bg-zap">
                  Hire me ✦
                </span>
              </a>
              <a
                href={profile.socials.github.url}
                target="_blank"
                rel="noreferrer"
                className="reveal-line inline-block"
                aria-label="GitHub"
              >
                <span className="sub-reveal inline-block cursor-pointer brut-border bg-bone px-5 py-3 font-mono text-sm uppercase tracking-tight text-ink brut-shadow transition hover:bg-coral hover:text-bone">
                  /{profile.socials.github.handle}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom info row */}
        <div className="grid grid-cols-2 gap-4 border-t-2 border-ink pt-6 font-mono text-[11px] uppercase md:grid-cols-4 md:text-xs">
          {[
            { k: "Role", v: profile.role },
            { k: "At", v: profile.company },
            { k: "Before", v: "SigmaRed · Piramal · Flam" },
            { k: "Based", v: "Bengaluru, IN" },
          ].map((item) => (
            <div key={item.k} className="flex flex-col gap-1">
              <span className="opacity-50">{item.k}</span>
              <span>{item.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
