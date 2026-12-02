import { faqs } from "@/lib/data";

/**
 * Server-rendered Q&A. Native <details> keeps every answer in the HTML for
 * crawlers and AI assistants, and works without JavaScript.
 */
export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap section-grid">
        <h2 className="eyebrow">Quick answers</h2>
        <ul className="max-w-2xl border-b border-line">
          {faqs.map((f, i) => (
            <li key={f.q} className="border-t border-line">
              <details className="group" {...(i === 0 ? { open: true } : {})}>
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-5">
                  <h3 className="text-lg font-medium leading-snug">{f.q}</h3>
                  <span
                    aria-hidden
                    className="flex-shrink-0 font-mono text-xl leading-none text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 pr-10 text-base leading-relaxed text-muted">{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
