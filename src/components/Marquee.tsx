import { marquee } from "@/lib/content";

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {marquee.map((m) => (
        <li key={m} className="flex items-center whitespace-nowrap font-display text-xl font-semibold tracking-tight">
          <span className="px-6">{m}</span>
          <svg aria-hidden viewBox="0 0 10 10" width="10" height="10" className="text-night/60" fill="currentColor">
            <path d="M5 0 10 5 5 10 0 5Z" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <div className="marquee overflow-hidden bg-amber py-4 text-night" aria-label="Technologies I work with">
      <div className="marquee-track">
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}
