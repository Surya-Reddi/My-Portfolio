"use client";

import Image from "next/image";
import { useRef } from "react";
import portrait from "@/assets/surya.jpg";

/** Arched portrait with a gentle pointer tilt (fine pointers, motion allowed only). */
export default function PhotoCard({ chips }: { chips: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 5}deg)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <div className="relative mx-auto w-full max-w-[400px] lg:max-w-none" onPointerMove={onMove} onPointerLeave={reset}>
      {/* offset colour blocks */}
      <div aria-hidden className="absolute -bottom-4 -right-4 h-[88%] w-[88%] rounded-t-[999px] rounded-b-[28px] bg-amber" />
      <div aria-hidden className="absolute -left-4 top-10 h-[70%] w-[70%] rounded-t-[999px] rounded-b-[28px] border-2 border-sky/60" />

      <div ref={ref} className="relative transition-transform duration-200 ease-out will-change-transform">
        <div className="overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-night-deep ring-1 ring-white/10">
          <Image
            src={portrait}
            alt="Portrait of RTR Surya Prasad in a navy blazer"
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 420px, 80vw"
            className="h-auto w-full"
          />
        </div>
      </div>

      <ul aria-hidden className="pointer-events-none">
        {chips.map((c, i) => (
          <li
            key={c}
            className="floaty absolute rounded-full bg-paper px-3.5 py-1.5 text-sm font-semibold text-night shadow-lg"
            style={
              {
                "--d": i * 700,
                top: ["14%", "52%", "82%"][i % 3],
                [i % 2 === 0 ? "left" : "right"]: "2%",
              } as React.CSSProperties
            }
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: ["#fb8500", "#219ebc", "#ffb703"][i % 3] }} />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
