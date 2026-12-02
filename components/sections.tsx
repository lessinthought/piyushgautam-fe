import Image from "next/image";
import { aboutBio, certifications, experience, expertise, faqs, languages, profile, projects, writing } from "@/lib/data";
import { AskAi } from "./ask-ai";
import { BookButton } from "./book-button";
import { IndexList } from "./index-list";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function WorkIndex() {
  return (
    <section
      id="index"
      className="sec index flip"
      data-field="trace"
      data-label="05 Index"
      data-fx="0.5" data-fy="0.915" data-fs="0.5"
      data-mx="0.5" data-my="0.9" data-ms="0.22"
      data-ox="0.865" data-oy="0.38" data-os="0.17"
    >
      <header className="sec-head">
        <h2 className="mega"><span className="line"><span data-rv="up">Index</span></span></h2>
        <p className="mono sec-count">Selected work<br /><span className="dotm">({String(projects.length).padStart(2, "0")})</span></p>
      </header>
      <IndexList />
    </section>
  );
}

export function Profile() {
  return (
    <section id="profile" className="sec profile" data-field="trace" data-label="06 Profile" data-fx="0.5" data-fy="0.915" data-fs="0.5" data-mx="0.5" data-my="0.9" data-ms="0.22">
      <header className="sec-top mono">
        <span className="dotm">06</span><span>Profile</span>
      </header>
      <h2 className="h-xl profile-claim">
        <span className="line"><span data-rv="up">Product designer by training.</span></span>{" "}
        <span className="line"><span data-rv="up" style={delay(70)}>Engineer by trade.</span></span>{" "}
        <span className="line"><span data-rv="up" style={delay(140)}>Founder, twice.</span></span>
      </h2>

      <div className="profile-grid">
        <figure className="profile-photo" data-rv>
          <Image src="/avatar.jpg" alt="Portrait of Piyush Gautam" width={1000} height={1000} sizes="(max-width: 767px) 40vw, 220px" />
          <figcaption className="mono dim">Without the noise.</figcaption>
        </figure>
        <div className="profile-bio">
          {aboutBio.map((p, i) => (
            <p key={i} className={i === 0 ? "lead" : "body dim"} data-rv style={delay(i * 60)}>{p}</p>
          ))}
        </div>
        <dl className="profile-facts mono" data-rv>
          <div><dt>Now</dt><dd>{profile.role}, <a className="link" href={profile.building.url} target="_blank" rel="noreferrer">{profile.company}</a></dd></div>
          <div><dt>Based</dt><dd>{profile.location}</dd></div>
          <div><dt>Studied</dt><dd>Engineering Product Design, B.Tech + M.Tech, IIT Kharagpur, 2019–2024</dd></div>
          <div><dt>Speaks</dt><dd>{languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}</dd></div>
        </dl>
      </div>

      <div className="history">
        <h3 className="mono history-title">[History]</h3>
        <ol>
          {experience.map((r) => (
            <li key={`${r.org}-${r.title}`} className="history-row" data-rv>
              <span className="mono history-period">{r.period}</span>
              <span className="history-org">{r.org}</span>
              <span className="mono history-role">{r.title}<span className="dim"> · {r.place}</span></span>
              <span className="body dim history-note">{r.note}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="lists">
        <div data-rv>
          <h3 className="mono">[Works with]</h3>
          <ul className="mono">{expertise.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
        <div data-rv style={delay(60)}>
          <h3 className="mono">[Education]</h3>
          <ul className="mono">
            <li>IIT Kharagpur</li>
            <li className="dim">Integrated Dual Degree, B.Tech + M.Tech</li>
            <li className="dim">Engineering Product Design</li>
            <li className="dim">2019–2024</li>
          </ul>
        </div>
        <div data-rv style={delay(120)}>
          <h3 className="mono">[Certificates]</h3>
          <ul className="mono">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <div data-rv style={delay(180)}>
          <h3 className="mono">[Writing]</h3>
          <ul className="mono">
            {writing.map((w) => (
              <li key={w.href}>
                <a className="link" href={w.href} target="_blank" rel="noreferrer">{w.title}</a>
              </li>
            ))}
            <li>
              <a className="link" href={profile.socials.medium.url} target="_blank" rel="me noreferrer">
                All essays on Medium <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="sec faq" data-field="trace" data-label="07 Questions" data-fx="0.5" data-fy="0.915" data-fs="0.5" data-mx="0.5" data-my="0.9" data-ms="0.22">
      <header className="sec-top mono">
        <span className="dotm">07</span><span>Questions</span>
      </header>
      <div className="faq-grid">
        <div className="faq-side">
          <h2 className="h-xl">
            <span className="line"><span data-rv="up">Asked,</span></span>{" "}
            <span className="line"><span data-rv="up" style={delay(70)}>answered.</span></span>
          </h2>
          <AskAi />
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={f.q} className="faq-item" data-rv open={i === 0}>
              <summary>
                <span className="dotm">{String(i + 1).padStart(2, "0")}</span>
                <span className="faq-q">{f.q}</span>
                <span className="faq-x" aria-hidden="true" />
              </summary>
              <p className="body dim">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const channels = [
    { k: "Email", v: profile.email, href: `mailto:${profile.email}` },
    { k: "LinkedIn", v: `in/${profile.socials.linkedin.handle}`, href: profile.socials.linkedin.url },
    { k: "GitHub", v: profile.socials.github.handle, href: profile.socials.github.url },
    { k: "Writing", v: `Medium ${profile.socials.medium.handle}`, href: profile.socials.medium.url },
    { k: "Company", v: "cernis.ai", href: profile.building.url },
  ];
  return (
    <section
      id="contact"
      className="sec contact flip"
      data-field="ring"
      data-label="08 Contact"
      data-fx="0.76" data-fy="0.42" data-fs="0.34"
      data-mx="0.5" data-my="0.24" data-ms="0.16" data-mflow=""
    >
      <header className="sec-top mono">
        <span className="dotm">08</span><span>Contact</span>
      </header>
      <div className="contact-body">
        <p className="lead contact-lead" data-rv>
          Hiring for a seed or Series A team, or building something with agents? Fifteen minutes is enough to find out
          whether I can help.
        </p>
        <div data-rv style={delay(80)}>
          <BookButton className="btn btn-lg">
            {profile.booking.label} <span aria-hidden="true">↗</span>
          </BookButton>
        </div>
        <ul className="channels" data-rv style={delay(140)}>
          {channels.map((c) => (
            <li key={c.k}>
              <span className="mono dim">{c.k}</span>
              <a className="link" href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                {c.v}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <h2 className="mega contact-title">
        <span className="line"><span data-rv="up">Let’s talk<span className="signal">.</span></span></span>
      </h2>
      <footer className="foot mono">
        <span>© 2026 {profile.name}</span>
        <span className="dim">Instrument Sans · Doto · Geist Mono</span>
        <span className="dim">Drawn with points, not pictures</span>
        <span>
          <a className="link" href="/llms.txt">llms.txt</a> · <a className="link" href="/sitemap.xml">Sitemap</a>
        </span>
      </footer>
    </section>
  );
}
