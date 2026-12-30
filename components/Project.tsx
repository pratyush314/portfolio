import type { Project } from "@/constants/projects";
import { labels } from "@/constants/labels";
import { GitHub } from "./GitHub";
import Media from "./Media";

export function ProjectRow({ project: p }: { project: Project }) {
  return (
    <article className="grid min-w-0 items-center gap-y-6 border-t border-white/15 py-10 first:border-0 first:pt-0 last:pb-0 md:grid-cols-[49%_1fr] md:gap-x-[5%] lg:grid-cols-[51%_1fr]">
      <Media name={p.name} poster={p.poster} video={p.video} />
      <div className="min-w-0">
        <div className="meta text-accent">{p.role}</div>
        <h3 className="mt-2 text-4xl lg:text-5xl">{p.name}</h3>
        <p className="mt-3 mb-5">{p.summary}</p>
        <ul className="flex flex-wrap gap-2">
          {p.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-white/15 bg-white/5 px-2 py-1 text-sm text-zinc-300"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {p.repo && (
            <a
              className="flex items-center gap-2"
              href={p.repo}
              target="_blank"
              rel="noopener"
            >
              <GitHub />
              {labels.repo}
            </a>
          )}
          {p.live && (
            <a
              className="underline underline-offset-4"
              href={p.live}
              target="_blank"
              rel="noopener"
            >
              {labels.live}
            </a>
          )}
          <details className="group">
            <summary className="cursor-pointer list-none hover:text-accent">
              <span className="group-open:hidden">
                {labels.details} <span className="text-accent">＋</span>
              </span>
              <span className="hidden group-open:inline">
                {labels.hide} <span className="text-accent">−</span>
              </span>
            </summary>
            <div className="mt-4 space-y-4">
              <p>{p.problem}</p>
              <p>{p.solution}</p>
            </div>
          </details>
        </div>
      </div>
    </article>
  );
}
