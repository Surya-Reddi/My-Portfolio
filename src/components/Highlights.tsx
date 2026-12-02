"use client";

import { useEffect, useRef, useState } from "react";
import { featuredAwards } from "@/lib/content";

type Award = (typeof featuredAwards)[number];

function Value({ a }: { a: Award }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || a.countTo === undefined) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: show final
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1400, 1);
        setV(a.countTo! * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [a.countTo]);

  const shown =
    v === null || a.countTo === undefined
      ? a.value
      : `${a.prefix ?? ""}${v.toLocaleString("en-US", {
          minimumFractionDigits: a.decimals ?? 0,
          maximumFractionDigits: a.decimals ?? 0,
        })}`;
  return <span ref={ref}>{shown}</span>;
}

const tones = [
  { bg: "bg-amber", text: "text-night", soft: "text-night/75" },
  { bg: "bg-sky", text: "text-night", soft: "text-night/75" },
  { bg: "bg-saffron", text: "text-night", soft: "text-night/80" },
];

export default function Highlights() {
  return (
    <section aria-labelledby="highlights-h" className="bg-night py-20 text-white md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <h2 id="highlights-h" className="display h-lg h-bar max-w-[18ch]">
          Recognition I am proud of
        </h2>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {featuredAwards.map((a, i) => (
            <li
              key={a.title}
              className={`${tones[i].bg} ${tones[i].text} flex flex-col rounded-[22px] p-7 transition-transform duration-300 hover:-translate-y-1.5 md:p-8`}
            >
              <p className="display text-[clamp(3.25rem,6vw,5rem)] !leading-[0.95]">
                <Value a={a} />
              </p>
              <h3 className="mt-6 font-display text-xl font-semibold leading-tight tracking-tight">{a.title}</h3>
              <p className={`mt-2 leading-relaxed ${tones[i].soft}`}>{a.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
