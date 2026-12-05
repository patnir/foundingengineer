import Image from "next/image";
import { EXPERIENCE, PROJECTS } from "./data";
import PrintBand from "./print-band";

function TopNav() {
  return (
    <section className="section hero no-top-border">
      <div className="topnav">
        <div className="logo">
          foundingengineer
          <span style={{ color: "var(--accent)" }}>.com</span>
        </div>
        <div className="links">
          <a
            href="https://blog.foundingengineer.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            blog ↗
          </a>
          <div className="hero-socials">
            <a
              href="https://github.com/patnir"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/rahulpatni/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
              </svg>
            </a>
            <a
              href="https://x.com/iamrahulpatni"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}

function ExperienceGrid() {
  return (
    <section id="experience" className="section">
      <div className="section-head">
        <h2
          className="mono"
          style={{
            fontSize: 12,
            margin: 0,
            color: "var(--indigo)",
            letterSpacing: "0.12em",
          }}
        >
          WORK
        </h2>
      </div>

      <div className="exp-grid">
        {EXPERIENCE.map((e) => {
          const acquired = e.tag.startsWith("acquired");
          return (
            <div
              key={e.company}
              className={`exp-cell${acquired ? " acquired" : ""}`}
            >
              <div className="exp-cell-head">
                <div
                  className="mono"
                  style={{ fontSize: 11, color: "var(--muted)" }}
                >
                  {e.year}
                </div>
                {acquired && e.newsHref ? (
                  <a
                    href={e.newsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill accent"
                    style={{ fontSize: 10, textDecoration: "none" }}
                  >
                    {e.tag.toUpperCase()} ↗
                  </a>
                ) : acquired ? (
                  <span className="pill accent" style={{ fontSize: 10 }}>
                    {e.tag.toUpperCase()}
                  </span>
                ) : (
                  <span
                    className="mono"
                    style={{ fontSize: 10, color: "var(--muted)" }}
                  >
                    {e.tag}
                  </span>
                )}
              </div>
              {e.href ? (
                <a
                  href={e.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="serif exp-company exp-company-link"
                >
                  {e.company}
                </a>
              ) : (
                <div className="serif exp-company">{e.company}</div>
              )}
              <div className="exp-note">{e.note}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ProjectsIndex() {
  return (
    <section id="work" className="section">
      <div className="section-head">
        <h2
          className="mono"
          style={{
            fontSize: 12,
            margin: 0,
            color: "var(--indigo)",
            letterSpacing: "0.12em",
          }}
        >
          PROJECTS
        </h2>
      </div>
      <ol className="project-list">
        {PROJECTS.map((p) => {
          const titleRowContent = (
            <>
              <span
                className="serif"
                style={{
                  fontSize: 14,
                  color: "var(--accent)",
                  fontStyle: "italic",
                }}
              >
                {p.n}.
              </span>
              <span className="serif project-title">{p.title}</span>
            </>
          );
          return (
            <li key={p.n} className="project-row">
              {p.href ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-title-row"
                >
                  {titleRowContent}
                </a>
              ) : (
                <div className="project-title-row">{titleRowContent}</div>
              )}
              <div
                style={{ display: "flex", flexDirection: "column", gap: 4 }}
              >
                <div
                  style={{
                    fontSize: 14,
                    color: "var(--ink)",
                    lineHeight: 1.45,
                  }}
                >
                  {p.blurb}
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: 11,
                    color: "var(--muted)",
                    display: "flex",
                    gap: 14,
                    flexWrap: "wrap",
                  }}
                >
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "var(--accent)",
                        textDecoration: "underline",
                        textUnderlineOffset: 2,
                      }}
                    >
                      {p.url}
                    </a>
                  ) : (
                    <span>{p.url}</span>
                  )}
                  <span>·</span>
                  <span>{p.tag}</span>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function SiteFooter() {
  return (
    <section className="section footer">
      <div className="footer-row">
        <div className="footer-me">
          <Image
            src="/avatar.jpg"
            alt="Rahul Patni"
            width={96}
            height={96}
            className="footer-avatar"
          />
          <span className="footer-name">Rahul Patni</span>
        </div>
        <div
          className="mono"
          style={{
            fontSize: 11,
            color: "var(--paper-2)",
            letterSpacing: "0.12em",
          }}
        >
          FOUNDINGENGINEER.COM
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main style={{ position: "relative", zIndex: 0 }}>
      <TopNav />
      <ProjectsIndex />
      <ExperienceGrid />
      <PrintBand />
      <SiteFooter />
    </main>
  );
}
