import { hero, site } from "@/lib/content";
import PhotoCard from "./PhotoCard";
import Workflow from "./Workflow";

const d = (ms: number) => ({ "--d": ms }) as React.CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="hero-bg text-white">
      <div aria-hidden className="glow-a pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-blue/25 blur-3xl" />
      <div aria-hidden className="glow-b pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-saffron/15 blur-3xl" />

      <div className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-[calc(var(--nav-h)+2.5rem)] sm:px-8 md:pb-24 md:pt-[calc(var(--nav-h)+4rem)]">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="rise inline-flex items-center gap-2 rounded-full border border-night-line bg-white/5 px-3.5 py-1.5 text-sm font-medium text-night-soft" style={d(0)}>
              <span className="h-2 w-2 rounded-full bg-amber" />
              {site.role} at Axtria
            </p>

            <h1 className="display h-name rise mt-6" style={d(100)}>
              <span className="block">RTR Surya</span>
              <span className="block bg-gradient-to-r from-sky via-amber to-saffron bg-clip-text text-transparent">Prasad</span>
            </h1>

            <p className="display rise mt-8 max-w-[22ch] text-[clamp(1.5rem,3vw,2.25rem)] !leading-[1.1] text-sky" style={d(260)}>
              {hero.headline}
            </p>
            <p className="rise mt-6 max-w-[56ch] text-lg leading-relaxed text-night-soft" style={d(380)}>
              {hero.intro}
            </p>

            <div className="rise mt-9 flex flex-wrap gap-3" style={d(500)}>
              <a href="#projects" className="btn btn-amber">View projects</a>
              <a href="#contact" className="btn btn-ghost-night">Contact me</a>
            </div>
          </div>

          <div className="rise lg:col-span-5" style={d(300)}>
            <PhotoCard chips={hero.chips} />
          </div>
        </div>

        <div className="rise mt-16 md:mt-20" style={d(700)}>
          <Workflow />
        </div>
      </div>
    </section>
  );
}
