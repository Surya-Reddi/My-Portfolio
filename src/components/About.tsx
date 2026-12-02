import { about } from "@/lib/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 className="display h-lg h-bar lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            {about.statement}
          </h2>
          <Reveal className="space-y-6 text-lg text-ink-soft lg:col-span-7">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={`measure ${i === 0 ? "text-xl leading-relaxed text-ink" : ""}`}>
                {p}
              </p>
            ))}
          </Reveal>
        </div>

        <div className="mt-20 md:mt-28">
          <h3 className="display h-md">How I work</h3>
          <ul className="mt-8 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
            {about.principles.map((p, i) => (
              <li
                key={p.title}
                className={`border-b border-line py-7 sm:pr-8 lg:border-b-0 lg:py-8 ${
                  i > 0 ? "lg:border-l lg:pl-8" : ""
                } ${i % 2 === 1 ? "sm:border-l sm:pl-8 lg:pl-8" : ""}`}
              >
                <Reveal delay={i * 70}>
                  <h4 className="font-display text-xl font-semibold leading-tight tracking-tight">{p.title}</h4>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{p.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
