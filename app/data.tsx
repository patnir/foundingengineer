import type { ReactNode } from "react";

export type Project = {
  n: string;
  title: string;
  blurb: string;
  url: string;
  href?: string;
  tag: string;
  year: string;
};

export type ExperienceEntry = {
  year: string;
  company: string;
  role: string;
  note: ReactNode;
  tag: string;
  href?: string;
  newsHref?: string;
};

const inlineLinkStyle: React.CSSProperties = {
  color: "var(--accent)",
  textDecoration: "underline",
  textUnderlineOffset: 2,
};

export const PROJECTS: Project[] = [
  {
    n: "01",
    title: "Grateful",
    blurb: "A social app for daily gratitude, on iOS and Android.",
    url: "grateful.so",
    href: "https://grateful.so",
    tag: "Mobile",
    year: "2025",
  },
  {
    n: "02",
    title: "Waypoint",
    blurb:
      "Website and online booking for a plumber in Indianapolis.",
    url: "waypointindy.com",
    href: "https://waypointindy.com",
    tag: "Client",
    year: "2026",
  },
  {
    n: "03",
    title: "Googoobear",
    blurb:
      "Illustrated short stories for kids.",
    url: "googoobear.com",
    href: "https://googoobear.com",
    tag: "Product",
    year: "2025",
  },
  {
    n: "04",
    title: "Dials",
    blurb: "Online stores for independent watch shops.",
    url: "dials.dev",
    href: "https://dials.dev",
    tag: "Client",
    year: "2024",
  },
  {
    n: "05",
    title: "starter-mini-app",
    blurb: "Open-source starter for building mini apps.",
    url: "npm",
    href: "https://www.npmjs.com/package/starterminiapp",
    tag: "DevTool",
    year: "2024",
  },
  {
    n: "06",
    title: "Mini App Assets",
    blurb: "Free assets for mini app developers.",
    url: "miniappassets.com",
    href: "https://miniappassets.com",
    tag: "DevTool",
    year: "2024",
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    year: "2025 →",
    company: "Coinbase",
    role: "Technical Lead · Base Privacy",
    note: "Lead engineer on Base Privacy. Launched Base Verify.",
    tag: "now",
    href: "https://www.coinbase.com/",
  },
  {
    year: "2023–25",
    company: "Ironfish",
    role: "Staff Software Engineer",
    note: "Led the cross-chain bridge work.",
    tag: "acquired → Coinbase",
    href: "https://ironfish.network/",
    newsHref:
      "https://www.coinbase.com/blog/Coinbase-acquires-team-to-accelerate-privacy-efforts-on-Base",
  },
  {
    year: "2021–23",
    company: "Fire",
    role: "Co-Founder · Lead Engineer",
    note: (
      <>
        Co-founder. Grew to 500K weekly users. Incubated at{" "}
        <a
          href="https://www.atomic.vc/"
          target="_blank"
          rel="noopener noreferrer"
          style={inlineLinkStyle}
        >
          Atomic
        </a>
        .
      </>
    ),
    tag: "acquired → Kerberus",
    href: "https://www.kerberus.com/articles/fire/",
    newsHref: "https://www.kerberus.com/articles/fire/",
  },
  {
    year: "2018–21",
    company: "Ridgeline",
    role: "Technical Lead · Accounting",
    note: (
      <>
        15th employee. Built the double-entry accounting system. Now valued at{" "}
        <a
          href="https://www.wealthmanagement.com/advisor-support-platforms/investment-management-platform-ridgeline-raises-250m-series-e"
          target="_blank"
          rel="noopener noreferrer"
          style={inlineLinkStyle}
        >
          $1.4B
        </a>
        .
      </>
    ),
    tag: "now 500+ people",
    href: "https://ridgeline.ai/",
  },
];
