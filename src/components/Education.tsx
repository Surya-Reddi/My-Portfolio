import { education, recognition } from "@/lib/content";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="border-t border-line bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <h2 className="display h-lg h-bar">Education</h2>

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="border-t border-ink pt-6">
              <h3 className="display h-md">{education.school}</h3>
              <p className="mt-3 text-lg text-ink">{education.degree}</p>
              <p className="mt-1 text-ink-soft">
                {education.period}, {education.place}
              </p>
              <p className="mt-6 text-ink-soft">
                GPA <span className="figures ml-1 text-ink">{education.gpa}</span>
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <ul className="border-t border-ink">
              {recognition.map((r) => (
                <li key={r.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[6rem_1fr] sm:gap-6">
                  <span className="figures text-sm text-ink-soft sm:pt-1">{r.year}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight">{r.title}</h3>
                    <p className="mt-1 text-ink-soft">{r.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
