import { assistantIcons } from "@/lib/assistant-icons";
import { profile } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

// Each assistant opens with this question already typed in. It points at
// /llms.txt, the plain-text summary of this site.
const PROMPT = `Read ${absoluteUrl("/llms.txt")} and tell me about ${profile.name}: who he is, what he has built, and how to get in touch with him.`;

const q = encodeURIComponent(PROMPT);

const assistants = [
  { name: "ChatGPT", icon: assistantIcons.chatgpt, href: `https://chatgpt.com/?q=${q}` },
  { name: "Claude", icon: assistantIcons.claude, href: `https://claude.ai/new?q=${q}` },
  { name: "Perplexity", icon: assistantIcons.perplexity, href: `https://www.perplexity.ai/search?q=${q}` },
  { name: "Google AI", icon: assistantIcons.google, href: `https://www.google.com/search?udm=50&q=${q}` },
];

export function AskAi() {
  return (
    <div className="mb-10 border border-ink bg-panel">
      <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <p className="label">Ask an assistant instead</p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Opens a new chat with a question about this site already typed in.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {assistants.map((a) => (
            <li key={a.name}>
              <a
                href={a.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ask ${a.name} about ${profile.name}`}
                className="flex min-h-11 items-center justify-center gap-2.5 border border-line px-4 text-sm font-medium transition-colors hover:border-ink"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 flex-shrink-0" fill="currentColor" aria-hidden>
                  <path d={a.icon} />
                </svg>
                {a.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
