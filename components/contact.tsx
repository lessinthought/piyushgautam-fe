"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { profile } from "@/lib/data";
import { Marquee } from "./marquee";

export function Contact() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || reduce) return;
    const big = root.querySelector<HTMLElement>(".email-big");
    if (!big) return;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        anime({
          targets: big,
          translateX: [-30, 0],
          opacity: [0, 1],
          duration: 800,
          easing: "cubicBezier(.2,.8,.2,1)",
        });
      },
      { threshold: 0.4 },
    );
    observer.observe(big);
    return () => observer.disconnect();
  }, [reduce]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="relative w-full border-t-2 border-ink bg-ink text-bone"
    >
      <div className="border-y-2 border-zap bg-zap py-2 text-ink">
        <Marquee
          items={["GET IN TOUCH", "OPEN FOR WORK", "DM ME", "PIYUSH GAUTAM", "BENGALURU IST"]}
          size="sm"
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-7">
            <div className="font-mono text-xs uppercase opacity-60">§ 03 — Contact</div>
            <h2 className="mt-3 font-display uppercase text-7xl md:text-9xl lg:text-10xl">
              LET&apos;S
              <br />
              <span className="text-zap">SHIP.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed opacity-80 md:text-xl">
              Need someone to architect AI systems, ship fast backends, or build real-time
              graphics that don&apos;t lag a phone? I&apos;m building{" "}
              <a
                href={profile.building.url}
                target="_blank"
                rel="noreferrer"
                className="text-zap underline underline-offset-4 hover:text-coral"
              >
                Cernis ↗
              </a>{" "}
              full time, and open to{" "}
              <strong className="text-zap">consulting and select senior roles</strong> out of
              Bengaluru.
            </p>
          </div>

          <div className="col-span-12 md:col-span-5">
            <motion.a
              href={`mailto:${profile.email}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="block brut-border bg-zap p-5 text-ink transition-transform hover:translate-x-[-3px] hover:translate-y-[-3px] md:p-6"
              style={{ boxShadow: "8px 8px 0 0 var(--coral)" }}
            >
              <div className="font-mono text-xs uppercase opacity-70">primary CTA</div>
              <div className="mt-1 font-display text-3xl uppercase md:text-4xl">
                Write me an email →
              </div>
              <div className="mt-2 break-all font-mono text-sm">{profile.email}</div>
            </motion.a>

            <button
              type="button"
              onClick={copyEmail}
              className="mt-3 inline-flex cursor-pointer items-center gap-2 brut-border bg-bone px-4 py-2 font-mono text-xs uppercase text-ink transition hover:bg-coral hover:text-bone"
              aria-label="Copy email to clipboard"
            >
              {copied ? "✓ Copied" : "Copy email"}
            </button>
          </div>
        </div>

        {/* Big email row */}
        <a
          href={`mailto:${profile.email}`}
          className="email-big mt-12 block break-all border-y-2 border-bone py-6 font-display uppercase leading-none transition hover:text-zap md:mt-16 md:py-10"
          style={{ fontSize: "clamp(2.4rem, 9vw, 9rem)" }}
        >
          {profile.email} ↗
        </a>

        {/* Channels grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-4">
          <Channel
            label="Phone / WhatsApp"
            value={profile.phone}
            href={`https://wa.me/${profile.phoneRaw.replace("+", "")}`}
            accent="coral"
          />
          <Channel
            label="Building"
            value={`${profile.building.name} ↗`}
            href={profile.building.url}
            accent="zap"
          />
          <Channel
            label="GitHub"
            value={`@${profile.socials.github.handle}`}
            href={profile.socials.github.url}
            accent="zap"
          />
          <Channel
            label="LinkedIn"
            value={`/${profile.socials.linkedin.handle}`}
            href={profile.socials.linkedin.url}
            accent="coral"
          />
          <Channel
            label="Instagram"
            value={`@${profile.socials.instagram.handle}`}
            href={profile.socials.instagram.url}
            accent="coral"
          />
          <Channel
            label="Facebook"
            value={`/${profile.socials.facebook.handle}`}
            href={profile.socials.facebook.url}
            accent="zap"
          />
          <Channel label="School" value={profile.education} href={null} accent="zap" />
          <Channel label="Status" value="Open · Bengaluru" href={null} accent="coral" />
        </div>

        {/* Bottom legend */}
        <div className="mt-16 flex flex-col gap-6 border-t-2 border-bone pt-6 font-mono text-xs uppercase opacity-90 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/mark.png"
              alt="Piyush Gautam monogram"
              width={40}
              height={40}
              className="h-10 w-10 brut-border border-bone"
            />
            <span className="opacity-70">© 2026 Piyush Gautam · Made with ◆ in Bengaluru</span>
          </div>
          <span className="opacity-70">v1.0 · Next.js · Three.js · Anime.js · Framer Motion</span>
          <a href="#home" className="cursor-pointer underline-offset-4 hover:underline">
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}

function Channel({
  label,
  value,
  href,
  accent,
}: {
  label: string;
  value: string;
  href: string | null;
  accent: "zap" | "coral";
}) {
  const accentClass = accent === "zap" ? "hover:bg-zap hover:text-ink" : "hover:bg-coral hover:text-ink";
  const inner = (
    <div className={`group h-full brut-border bg-ink p-4 transition ${href ? `cursor-pointer ${accentClass}` : ""}`}>
      <div className="font-mono text-[10px] uppercase opacity-60">{label}</div>
      <div className="mt-2 break-words font-display text-xl uppercase leading-tight md:text-2xl">
        {value}
      </div>
    </div>
  );
  if (!href) return inner;
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label}>
      {inner}
    </a>
  );
}
