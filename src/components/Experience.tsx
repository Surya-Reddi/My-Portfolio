import { experience } from "@/lib/content";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <h2 className="display h-lg h-bar">Experience</h2>

        <ol className="mt-12 md:mt-16">
          {experience.map((role, idx) => {
            const current = role.period.includes("Present");
            return (
              <li key={role.title} className="grid gap-6 border-t border-ink py-10 md:grid-cols-12 md:gap-10 md:py-14">
                <div className="md:col-span-3">
                  <p className="flex items-center gap-2 font-semibold">
                    {current && <span aria-hidden className="h-2 w-2 rounded-full bg-ultra" />}
                    {role.period}
                  </p>
                  <p className="mt-1 text-[0.95rem] text-ink-soft">{role.place}</p>
                </div>

                <div className="md:col-span-9">
                  <h3 className="display h-md">{role.title}</h3>
                  <p className="mt-2 text-lg font-medium text-ultra">{role.org}</p>

                  <ul className="mt-8 space-y-6">
                    {role.highlights.map((h, i) => (
                      <li key={h.lead}>
                        <Reveal delay={idx === 0 ? 0 : i * 60}>
                          <p className="measure leading-relaxed text-ink-soft">
                            <strong className="font-semibold text-ink">{h.lead}</strong> {h.body}
                          </p>
                        </Reveal>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-8 flex flex-wrap gap-2" aria-label={`Technologies used at ${role.org}`}>
                    {role.stack.map((s) => (
                      <li key={s} className="rounded-[4px] border border-line bg-surface px-2.5 py-1 text-sm text-ink-soft">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
