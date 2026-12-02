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
    <div className="ask" data-rv>
      <p className="mono">Or ask a machine</p>
      <p className="body dim">Opens a new chat with a question about this site already typed in.</p>
      <ul>
        {assistants.map((a) => (
          <li key={a.name}>
            <a href={a.href} target="_blank" rel="noreferrer" aria-label={`Ask ${a.name} about ${profile.name}`} className="ask-btn mono">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d={a.icon} />
              </svg>
              {a.name}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
