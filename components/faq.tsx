import { faqs } from "@/lib/data";

/**
 * Server-rendered Q&A. Uses native <details> so every answer is in the HTML
 * for crawlers and AI assistants, and it works without JavaScript.
 */
export function Faq() {
  return (
    <section id="faq" className="relative w-full border-b-2 border-ink bg-sand">
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-6 px-4 py-16 md:gap-8 md:px-8 md:py-24">
        <div className="col-span-12 lg:col-span-4">
          <div className="font-mono text-xs uppercase opacity-60">§ 03 — Quick answers</div>
          <h2 className="mt-2 font-display uppercase text-7xl md:text-8xl">
            THE SHORT <span className="text-coral">VERSION.</span>
          </h2>
          <p className="mt-4 max-w-sm font-mono text-xs uppercase leading-relaxed opacity-70 md:text-sm">
            Straight answers to what people usually ask before they email.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <ul className="flex flex-col gap-3">
            {faqs.map((f, i) => (
              <li key={f.q}>
                <details
                  className="faq-item group brut-border bg-bone"
                  {...(i === 0 ? { open: true } : {})}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 md:p-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-2xl uppercase leading-tight md:text-3xl">
                      {f.q}
                    </h3>
                    <span
                      aria-hidden
                      className="flex h-8 w-8 flex-shrink-0 items-center justify-center brut-border bg-zap font-mono text-lg leading-none"
                    >
                      <span className="transition-transform group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="border-t-2 border-dashed border-ink p-4 text-base leading-relaxed md:p-5 md:text-lg">
                    {f.a}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
