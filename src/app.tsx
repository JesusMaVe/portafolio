import { useEffect, useRef, useState, type MouseEvent } from "react";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { Terminal } from "@/components/ui/terminal";
import { cn } from "@/lib/utils";
import { experience, projects, session, tabs, tools, EMAIL, type TabId } from "./content";

const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const fromHash = (): TabId => tabs.find((t) => `#${t.id}` === location.hash)?.id ?? "work";
// Anything done from the keyboard changes at once, with no animation
const byKeyboard = (e: MouseEvent) => e.detail === 0;

// Text that decodes itself once; plain text for people who ask for less motion
const Decoded = ({ text, ms }: { text: string; ms: number }) =>
  calm() ? text : <EncryptedText text={text} revealDelayMs={ms} className="whitespace-nowrap" encryptedClassName="text-neutral-500" />;

function Work() {
  return (
    <ul className="rows">
      {projects.map((p) => (
        <li key={p.name}>
          <h3>{p.name}</h3>
          <a href={p.url}>{p.url.replace("https://", "")}</a>
          <p className="lead">{p.text}</p>
          <p>{p.stack}</p>
        </li>
      ))}
    </ul>
  );
}

function Timeline({ draw }: { draw: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  // Draws itself the first time it is opened, never again
  useEffect(() => {
    if (!draw || !ref.current) return;
    const fill = "backwards" as const, still = calm();
    if (!still) ref.current.querySelectorAll(".rail").forEach((r, i) =>
      r.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }], { duration: 400, delay: [80, 260][i], easing: "cubic-bezier(.23,1,.32,1)", fill }));
    ref.current.querySelectorAll("li").forEach((li, i) =>
      li.animate([still ? { opacity: 0 } : { opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 300, delay: [0, 80, 150][i], easing: "cubic-bezier(.23,1,.32,1)", fill }));
  }, [draw]);
  return (
    <div className="time" ref={ref}>
      <ul>
        {experience.map((e, i) => (
          <li key={e.name} className={cn(e.current && "now")}>
            <h3>{e.short ? <><span className="big">{e.name}</span><span className="small">{e.short}</span></> : e.name}</h3>
            <span className="soft">{e.date}</span>
            <p>{e.text}</p>
            {i < experience.length - 1 && <i className="rail" aria-hidden />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Contact() {
  const [label, setLabel] = useState("Copy");
  const timer = useRef(0);
  const copy = async () => {
    clearTimeout(timer.current);
    try { await navigator.clipboard.writeText(EMAIL); setLabel("Copied"); }
    catch { setLabel("Select it to copy"); }
    timer.current = window.setTimeout(() => setLabel("Copy"), 2000);
  };
  return (
    <>
      <p>Open to backend and full-stack roles, remote or in Aguascalientes.</p>
      <div className="line"><a href={`mailto:${EMAIL}`}><Decoded text={EMAIL} ms={25} /></a><button type="button" id="copy" aria-live="polite" onClick={copy}>{label}</button></div>
      <div className="line"><a href="https://github.com/JesusMaVe">GitHub</a><a href="https://www.linkedin.com/in/jesus-marentes-4779aa322/">LinkedIn</a></div>
    </>
  );
}

export function App() {
  const [page, setPage] = useState<TabId>(fromHash);
  const [draw, setDraw] = useState(page === "experience");
  const seen = useRef(page === "experience");
  const main = useRef<HTMLElement>(null);

  const go = (next: TabId, still: boolean) => {
    if (next === page) return;
    const first = next === "experience" && !seen.current;
    if (first) { seen.current = true; setDraw(!still); }
    setPage(next);
    if (!still && !first) main.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease" });
  };
  // Tabs live in the address, so Back works and a tab can be linked
  useEffect(() => {
    const sync = () => { if (fromHash() === "experience") seen.current = true; setPage(fromHash()); };
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  return (
    <>
      <BackgroundCubesGrid className="fixed -z-10" topColor="#ffffff" />
      <div className="veil" aria-hidden />
      <header>
        <h1><Decoded text="Jesús Emilio Marentes Véjar" ms={50} /></h1>
        <p>Full-stack developer, Aguascalientes, Mexico</p>
      </header>
      <nav id="nav" aria-label="Main">
        {tabs.map((t) => (
          <a key={t.id} href={`#${t.id}`} aria-current={t.id === page ? "page" : undefined} onClick={(e) => go(t.id, byKeyboard(e))}>{t.label}</a>
        ))}
      </nav>
      <main ref={main}>
        <section className="panel" id="p-work" hidden={page !== "work"}><h2 className="vh">Latest work</h2><Work /></section>
        <section className="panel" id="p-experience" hidden={page !== "experience"}><h2 className="vh">Experience</h2><Timeline draw={draw} /></section>
        <section className="panel" id="p-tools" hidden={page !== "tools"}>
          <h2 className="vh">Tools</h2>
          {/* The terminal types the list out; screen readers get the list itself */}
          <div aria-hidden>
            <Terminal
              commands={session.commands}
              outputs={session.outputs}
              username="jesus"
              typingSpeed={45}
              delayBetweenCommands={500}
              enableSound={false}
              className="max-w-none px-0 [&_.h-80]:h-[min(20rem,calc(100svh-17rem))]"
            />
          </div>
          <dl className="vh">{tools.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>
        <section className="panel" id="p-contact" hidden={page !== "contact"}><h2 className="vh">Contact</h2><Contact /></section>
      </main>
    </>
  );
}
