import { links, site } from "@/lib/content";
import { ExternalIcon } from "./Icons";

const rows = [
  { label: "Email", value: links.email, href: `mailto:${links.email}` },
  { label: "Phone", value: links.phoneDisplay, href: `tel:${links.phoneHref}` },
  { label: "LinkedIn", value: "reddi-taraka-rama-surya-prasad", href: links.linkedin, external: true },
  { label: "GitHub", value: "Surya-Reddi", href: links.github, external: true },
];

export default function Contact() {
  return (
    <footer id="contact" className="bg-night text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 md:py-32">
        <h2 className="display h-xl max-w-[16ch]">Have something that needs untangling? Let&apos;s talk.</h2>
        <p className="measure mt-8 text-lg text-night-soft">
          A rollout, a data pipeline or a workflow worth automating: send me the problem and we can work out an approach.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={`mailto:${links.email}?subject=${encodeURIComponent("Hello from your portfolio")}`}
            className="btn btn-light"
          >
            Email me
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-night">
            LinkedIn <ExternalIcon />
          </a>
        </div>

        <dl className="mt-16 border-t border-night-line md:mt-24">
          {rows.map((r) => (
            <div key={r.label} className="grid gap-1 border-b border-night-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="text-night-soft">{r.label}</dt>
              <dd className="break-all text-lg">
                <a
                  href={r.href}
                  className="link-u"
                  {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {r.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-12 text-sm text-night-soft">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
