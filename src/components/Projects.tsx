import { projects, type Project } from "@/lib/content";
import { ExternalIcon, GithubIcon } from "./Icons";
import Reveal from "./Reveal";

function Flow({ nodes }: { nodes: string[] }) {
  return (
    <ol
      aria-label={`Architecture: ${nodes.join(", then ")}`}
      className="flex flex-col items-stretch sm:flex-row sm:items-center"
    >
      {nodes.map((n, i) => (
        <li key={n} className="flex flex-col items-center sm:flex-1 sm:flex-row sm:last:flex-none">
          <span className="w-full border border-ink bg-surface px-3 py-2 text-center text-[0.8rem] font-medium leading-tight sm:w-auto sm:whitespace-nowrap">
            {n}
          </span>
          {i < nodes.length - 1 && (
            <span aria-hidden className="h-4 w-px bg-ink sm:h-px sm:min-w-3 sm:flex-1" />
          )}
        </li>
      ))}
    </ol>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const hasLinks = p.live || p.github;
  return (
    <article className={`project-card flex h-full flex-col border-t border-ink ${p.featured ? "pt-8 md:pt-10" : "pt-7"}`}>
      {p.flow && (
        <div className={`mb-8 bg-paper p-4 ${p.featured ? "md:p-6" : ""}`}>
          <Flow nodes={p.flow} />
        </div>
      )}

      <p className="text-sm font-medium text-ultra">{p.kind}</p>
      <h3 className={`display mt-2 ${p.featured ? "h-md" : "h-sm"}`}>{p.title}</h3>
      <p className="mt-4 leading-relaxed text-ink">{p.summary}</p>

      {p.highlights.length > 0 ? (
        <ul className="mt-4 space-y-2.5 text-[0.98rem] leading-relaxed text-ink-soft">
          {p.highlights.map((h) => (
            <li key={h} className="relative pl-5 before:absolute before:left-0 before:top-[0.72em] before:h-px before:w-3 before:bg-ink-soft">
              {h}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-[0.98rem] text-ink-soft">Details to follow.</p>
      )}

      <div className="mt-auto pt-6">
        {p.stack.length > 0 && (
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft" aria-label="Tech stack">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}

        {hasLinks && (
          <div className="mt-5 flex flex-wrap gap-3 pb-7">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} live demo (opens in a new tab)`}
                className="btn btn-primary !min-h-10 !px-4 !text-sm"
              >
                Live demo <ExternalIcon />
              </a>
            )}
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} source on GitHub (opens in a new tab)`}
                className="btn btn-ghost !min-h-10 !px-4 !text-sm"
              >
                <GithubIcon /> GitHub
              </a>
            )}
          </div>
        )}
        {!hasLinks && <div className="pb-7" />}
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-t border-line bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display h-lg h-bar">Projects</h2>
          <p className="measure text-ink-soft">
            Services, apps and experiments I have built end to end, with the architecture shown where it matters.
          </p>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-14 lg:grid-cols-2">
          {featured.map((p) => (
            <Reveal key={p.slug}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 80}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
