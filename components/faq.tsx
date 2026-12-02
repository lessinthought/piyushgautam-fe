import { faqs } from "@/lib/data";
import { AskAi } from "./ask-ai";

/**
 * Server-rendered Q&A. Native <details> keeps every answer in the HTML for
 * crawlers and AI assistants, and works without JavaScript.
 */
export function Faq() {
  return (
    <section id="faq" className="section border-t border-line">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Questions</h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            What people usually ask before they write.
          </p>
        </div>

        <AskAi />

        <ul className="gap-x-10 md:columns-2">
          {faqs.map((f, i) => (
            <li key={f.q} className="break-inside-avoid border-b border-line">
              <details className="group" {...(i === 0 ? { open: true } : {})}>
                <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-6 py-4">
                  <h3 className="text-[17px] font-medium leading-snug">{f.q}</h3>
                  <span
                    aria-hidden
                    className="flex h-6 w-6 flex-shrink-0 items-center justify-center border border-line font-mono text-sm leading-none text-muted transition-colors group-open:border-accent group-open:bg-accent group-open:text-accent-ink"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="pb-6 pr-10 text-[15px] leading-relaxed text-muted">{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
