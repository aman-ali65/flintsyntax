"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GREETINGS } from "../data/greetings";
import { SparkCanvas, type SparkCanvasHandle } from "../components/SparkCanvas";
import { LocalClock } from "../components/LocalClock";

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [schemeLabel, setSchemeLabel] = useState<"Light" | "Dark">("Dark");
  const sparkRef = useRef<SparkCanvasHandle | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const current = GREETINGS[activeIndex];

  // Track pointer position via CSS custom properties (no React re-renders)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let rafId: number | null = null;
    let nextX = window.innerWidth * 0.5;
    let nextY = window.innerHeight * 0.4;

    const commit = () => {
      stage.style.setProperty("--pointer-x", `${nextX}px`);
      stage.style.setProperty("--pointer-y", `${nextY}px`);
      rafId = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(commit);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Sync theme label with rendered scheme
  useEffect(() => {
    const computeLabel = () => {
      const meta = document.querySelector('meta[name="color-scheme"]');
      const content = meta?.getAttribute("content") ?? "light dark";
      if (content === "light") return "Light";
      if (content === "dark") return "Dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "Dark"
        : "Light";
    };

    setSchemeLabel(computeLabel());

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setSchemeLabel(computeLabel());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Keyboard shortcuts 1-5 for switching greetings
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const num = Number(e.key);
      if (num >= 1 && num <= GREETINGS.length) {
        setActiveIndex(num - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleScheme = useCallback(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) return;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const currentlyDark = schemeLabel === "Dark";
    const target = currentlyDark ? "light" : "dark";
    const matchesSystem =
      (target === "dark" && systemDark) || (target === "light" && !systemDark);

    try {
      if (matchesSystem) {
        localStorage.removeItem("color-scheme");
        meta.setAttribute("content", "light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        meta.setAttribute("content", target);
      }
    } catch {
      meta.setAttribute("content", target);
    }

    setSchemeLabel(target === "dark" ? "Dark" : "Light");
  }, [schemeLabel]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }, [current.code]);

  const handleStrike = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      sparkRef.current?.burst(
        rect.left + rect.width * 0.5,
        rect.top + rect.height * 0.5
      );
      setActiveIndex((prev) => (prev + 1) % GREETINGS.length);
    },
    []
  );

  return (
    <>
      <SparkCanvas ref={sparkRef} />

      <div ref={stageRef} className="stage">
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true" />
            <span>FlintSyntax</span>
          </div>

          <div className="topbar-right">
            <LocalClock />
            <button
              type="button"
              className="theme-btn"
              onClick={toggleScheme}
              aria-label={`Switch to ${schemeLabel === "Dark" ? "light" : "dark"} theme`}
            >
              <span>{schemeLabel === "Dark" ? "Light" : "Dark"}</span>
            </button>
          </div>
        </header>

        <main className="canvas-grid">
          <section className="hero-block" aria-labelledby="hero-heading">
            <div className="eyebrow">
              <span className="eyebrow-accent">0{activeIndex + 1}</span>
              <span>Next.js App Router · {current.language}</span>
            </div>

            <h1
              id="hero-heading"
              key={current.id}
              dir={current.dir}
              className={`headline ${current.scriptClass === "urdu" ? "is-urdu" : ""}`}
            >
              <span className="headline-line">{current.lineOne}</span>
              <span className="headline-line headline-accent">
                {current.lineTwo}
              </span>
            </h1>

            <p className="lead-copy" aria-live="polite">
              {current.note}
            </p>

            <div
              className="lang-strip"
              role="group"
              aria-label="Select Hello World language"
            >
              {GREETINGS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="lang-pill"
                  aria-pressed={idx === activeIndex}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="lang-key">{item.keyHint}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="cta-row">
              <button
                type="button"
                className="spark-btn"
                onClick={handleStrike}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
                </svg>
                <span>Strike Flint</span>
              </button>
              <span className="hint-text">Press 1–5 to switch</span>
            </div>
          </section>

          <aside className="code-card" aria-label="Source snippet">
            <div className="code-header">
              <span className="code-file">
                <span>{current.filename}</span>
                <span className="code-lang-tag">· {current.language}</span>
              </span>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopy}
                aria-label="Copy code snippet"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <pre className="code-body">
              <code>{current.code}</code>
            </pre>

            <div className="code-output">
              <span className="output-label">stdout</span>
              <span className="output-val" dir={current.dir}>
                {current.output}
              </span>
            </div>
          </aside>
        </main>

        <footer className="bottombar">
          <span>
            Crafted with <strong>Next.js 15</strong> &amp;{" "}
            <strong>App Router</strong>
          </span>
          <span>FlintSyntax · Hello World Edition</span>
        </footer>
      </div>
    </>
  );
}
