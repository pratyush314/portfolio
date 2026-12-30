import { profile as p } from "@/constants/profile";
import { experience } from "@/constants/experience";
import { labels, sections } from "@/constants/labels";
import { projects } from "@/constants/projects";
import { ProjectRow } from "@/components/Project";
import { GitHub } from "@/components/GitHub";

function Heading({ children }: { children: string }) {
  return (
    <h2 className="heading">
      {children}
      <span className="text-accent">.</span>
    </h2>
  );
}

export default function Page() {
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-y-3 border-b border-white/15 py-4 md:py-6">
        <a
          aria-label={p.name + " " + labels.home}
          className="text-3xl font-bold tracking-[-.1em] md:text-4xl"
          href="#top"
        >
          {p.initials}
          <span className="text-accent">.</span>
        </a>
        <nav className="order-last flex w-full flex-wrap justify-between gap-2 text-sm text-zinc-300 sm:order-none sm:w-auto sm:gap-5 md:gap-9 md:text-base">
          {Object.entries(sections).map(([id, name]) => (
            <a className="py-2" href={"#" + id} key={id}>
              {name}
            </a>
          ))}
        </nav>
        <a
          className="pill compact"
          href={p.resume}
          target="_blank"
          rel="noopener"
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M6 2h8l5 5v15H5V2zM14 2v6h5M9 12h6m-6 4h5" />
          </svg>
          {labels.resume}
        </a>
      </header>
      <main>
        <div className="hero">
          <div className="art" aria-hidden="true" />
          {p.availability && (
            <div className="meta flex items-center gap-3 text-zinc-200">
              <span className="ml-1 size-2 rounded-full bg-emerald-300 ring-5 ring-emerald-300/10" />
              {p.availability}
            </div>
          )}
          <h1>
            {p.name}
            <span className="text-accent">.</span>
          </h1>
          <h2 className="text-[clamp(1.18rem,5.65vw,2rem)] tracking-[-.045em] md:text-[clamp(1.5rem,2.55vw,2.6rem)]">
            {p.role}
          </h2>
          <p className="mt-4 mb-7 max-w-[460px] md:w-[48%]">
            {p.introduction} {labels.based} {p.location}.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="pill primary" href="#work">
              {labels.explore}
            </a>
            <a className="pill" href="#contact">
              {labels.contact}
            </a>
          </div>
        </div>
        <section id="work">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <Heading>{labels.projects}</Heading>
            <a
              className="flex items-center gap-2 text-sm sm:text-base"
              href={p.socials.GitHub}
            >
              <GitHub />
              {labels.github}
            </a>
          </div>
          {projects.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </section>
        <section id="experience">
          <Heading>{sections.experience}</Heading>
          {experience.map((job) => (
            <article className="row" key={job.company}>
              <div className="meta text-zinc-400">{job.dates}</div>
              <div>
                <h3>{job.company}</h3>
                <div className="mt-2 mb-4">{job.role}</div>
                <p>{job.summary}</p>
              </div>
            </article>
          ))}
        </section>
        <section id="about">
          <Heading>{labels.about}</Heading>
          <div className="row">
            <div className="meta text-zinc-400">{p.location}</div>
            <div className="space-y-5">
              <p>{p.bio}</p>
              <p>
                {p.education} {labels.solved}{" "}
                <a
                  className="underline underline-offset-4"
                  href={p.socials.LeetCode}
                >
                  {p.achievement}
                </a>
                .
              </p>
              <h3>{labels.skills}</h3>
              <p>{p.skills.join(", ")}.</p>
            </div>
          </div>
        </section>
        <section id="contact">
          <Heading>{labels.contact}</Heading>
          <p className="mt-4 mb-5">{p.contact}</p>
          <a
            className="text-[clamp(1.1rem,5.6vw,4.5rem)] tracking-tight text-accent hover:text-white"
            href={"mailto:" + p.email}
          >
            {p.email}
          </a>
        </section>
      </main>
      <footer className="flex flex-wrap gap-4 border-t border-white/15 py-8 text-sm md:gap-7 md:text-base">
        {Object.entries(p.socials).map(([label, url]) => (
          <a href={url} key={label}>
            {label}
          </a>
        ))}
        <a href="#top" className="ml-auto">
          {labels.back}
        </a>
      </footer>
    </>
  );
}
