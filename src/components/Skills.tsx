import { skills } from "@/lib/content";
import Reveal from "./Reveal";

const dots = ["#fb8500", "#219ebc", "#ffb703", "#8ecae6"];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="display h-lg h-bar lg:sticky lg:top-28">Skills</h2>
          </div>
          <Reveal className="lg:col-span-8">
            <dl className="border-b border-line">
              {skills.map((s, i) => (
                <div key={s.group} className="grid gap-2 border-t border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="flex items-start gap-3 font-display text-lg font-semibold tracking-tight"><span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: dots[i % dots.length] }} />{s.group}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-ink-soft">
                      {s.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
