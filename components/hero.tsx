import { profile, thesis } from "@/lib/data";
import { BookButton } from "./book-button";
import { Jump } from "./jump";

export function Hero() {
  return (
    <section
      className="hero"
      data-field="portrait"
      data-label="00 Intro"
      data-fx="0.69" data-fy="0.46" data-fs="0.43" data-fit=".hero-name"
      data-mx="0.5" data-my="0.3" data-ms="0.2" data-mflow=""
    >
      <div className="hero-thesis">
        <p className="mono dim hero-label" data-rv>Portfolio, 2026</p>
        <p className="h-lg hero-line" data-rv style={{ "--d": "80ms" } as React.CSSProperties}>
          Noise in.<br />Signal out.
        </p>
        <p className="body dim hero-copy" data-rv style={{ "--d": "160ms" } as React.CSSProperties}>
          {thesis.body}
        </p>
        <div className="hero-cta">
          <span data-rv style={{ "--d": "240ms" } as React.CSSProperties}>
            <BookButton className="btn">
              {profile.booking.label} <span aria-hidden="true">↗</span>
            </BookButton>
          </span>
          <span data-rv style={{ "--d": "300ms" } as React.CSSProperties}>
            <Jump className="link mono" to="see">Follow the work <span aria-hidden="true">↓</span></Jump>
          </span>
        </div>
        <p className="mono dim hero-try" data-rv style={{ "--d": "360ms" } as React.CSSProperties}>
          Click anywhere to scatter the points · Press I to invert
        </p>
      </div>

      <div className="hero-foot">
        <dl className="hero-meta mono">
          <div><dt>Role</dt><dd>{profile.role}, {profile.company}</dd></div>
          <div><dt>Based</dt><dd>{profile.location}</dd></div>
        </dl>
        <h1 className="mega hero-name">
          <span className="line"><span data-rv="up">Piyush</span></span>{" "}
          <span className="line"><span data-rv="up" style={{ "--d": "90ms" } as React.CSSProperties}>Gautam</span></span>
        </h1>
      </div>
    </section>
  );
}
