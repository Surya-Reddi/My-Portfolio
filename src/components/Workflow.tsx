"use client";

import { useEffect, useRef, useState } from "react";
import { workflow } from "@/lib/content";

const colors = ["#8ecae6", "#219ebc", "#ffb703", "#fb8500"];

/**
 * Pain point > Identify > Automate > Deploy.
 * Auto-advances (unless the user prefers reduced motion), pauses on hover or
 * focus, and every stage is a real button so it also works by tap or keyboard.
 */
export default function Workflow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [motionOk, setMotionOk] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMotionOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!motionOk || paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % workflow.length), 3200);
    return () => clearInterval(t);
  }, [motionOk, paused]);

  const pct = (active / (workflow.length - 1)) * 100;
  const cur = workflow[active];

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="rounded-[20px] border border-night-line bg-night-deep/70 p-5 sm:p-7"
    >
      <p className="text-sm font-medium text-night-soft">How I turn a pain point into a shipped tool</p>

      <div className="relative mt-6">
        {/* track (desktop) */}
        <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[22px] hidden h-0.5 bg-night-line md:block">
          <div className="h-full bg-gradient-to-r from-sky via-amber to-saffron transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
          <span className="packet absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white" />
        </div>

        <ol className="relative grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-0">
          {workflow.map((w, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <li key={w.stage} className="md:px-2">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className="wf-stage group flex w-full flex-col items-start gap-3 rounded-2xl border border-transparent p-3 text-left hover:border-night-line md:items-center md:text-center"
                  style={on ? { backgroundColor: "rgba(255,255,255,0.06)", borderColor: colors[i] } : undefined}
                >
                  <span
                    className="figures flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-500"
                    style={{
                      borderColor: colors[i],
                      backgroundColor: on || done ? colors[i] : "#01202f",
                      color: on || done ? "#023047" : colors[i],
                      transform: on ? "scale(1.12)" : "scale(1)",
                    }}
                  >
                    {i + 1}
                  </span>
                  <span className="font-display text-lg font-semibold leading-tight text-white">{w.stage}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div key={active} aria-live="polite" className="rise mt-5 border-t border-night-line pt-5" style={{ "--d": 0 } as React.CSSProperties}>
        <p className="font-display text-xl font-semibold text-white" style={{ color: colors[active] }}>
          {cur.title}
        </p>
        <p className="mt-1.5 max-w-[60ch] leading-relaxed text-night-soft">{cur.body}</p>
      </div>
    </div>
  );
}
