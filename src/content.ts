export const EMAIL = "marentesvejarj@gmail.com";

export const tabs = [
  { id: "work", label: "Latest work" },
  { id: "experience", label: "Experience" },
  { id: "tools", label: "Tools" },
  { id: "contact", label: "Contact" },
] as const;
export type TabId = (typeof tabs)[number]["id"];

export const projects: { name: string; url?: string; date?: string; text: string; stack: string }[] = [
  {
    name: "tesUAA", url: "https://tes.com.de",
    text: "Matches students with thesis advisors. Each university’s data stays isolated with PostgreSQL Row-Level Security. Real-time chat and over 85% backend test coverage.",
    stack: "Go, PostgreSQL, React, TypeScript",
  },
  {
    name: "Shellingo", url: "https://shellingo.app",
    text: "Learn English by growing a garden. Spaced repetition decides when each word comes back. Server-rendered, with types generated from the API.",
    stack: "Django, MongoDB, React 19, TanStack Start",
  },
  {
    name: "CreatorMarket", date: "2024",
    text: "Online store for buyers and sellers, with role-based access.",
    stack: "ASP.NET Core, Blazor, SQL Server",
  },
];

export const experience: { name: string; short?: string; date: string; text: string; current?: boolean }[] = [
  { name: "Universidad Autónoma de Aguascalientes", short: "UAA", date: "Expected Dec 2026", current: true, text: "B.S. in Computer Science and Computational Technologies. Teaching assistant in Databases and Data Structures & Algorithms." },
  { name: "INEGI", date: "Nov 2025 – Mar 2026", text: "Software developer intern. Built real-time notifications for citizen-facing services with SignalR and ASP.NET Core, now in production." },
  { name: "Eezo", date: "Mar 2025 – Feb 2026", text: "Full-stack developer. Built schema-driven application forms and the budget module for a grant management platform in React and Spring Boot." },
];

export const tools = [
  ["Languages", "Java, C#, Go, TypeScript, Python, Kotlin, SQL"],
  ["Frameworks", "Spring Boot, ASP.NET Core, Django, Node.js, React"],
  ["Data", "PostgreSQL, Oracle, SQL Server, MongoDB, Redis"],
  ["Cloud", "AWS, Cloudflare, Docker, Nginx, GitHub Actions"],
  ["Testing", "JUnit, Playwright, Vitest, Testcontainers"],
  ["Spoken", "Spanish (native), English (B2)"],
];

export const session = {
  commands: ["cat tools.txt", "./contact --status"],
  outputs: {
    0: tools.map(([k, v]) => `${k}: ${v}`),
    1: ["Open to backend and full-stack roles."],
  } as Record<number, string[]>,
};
