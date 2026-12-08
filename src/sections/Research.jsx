import { publications, researchInterests, researchProjects, researchStatement } from '../constants';
import { Particles } from '../components/Particles';

const Research = () => (
  <section
    id="research"
    className="relative isolate overflow-hidden section-soft-edges c-space pt-20 pb-24 md:pt-24 scroll-mt-24"
  >
    <Particles className="absolute inset-0 z-0 opacity-70" quantity={120} ease={70} size={1} color={'#d9e7ff'} refresh />
    <div className="relative z-10">
      <h2 className="text-heading">Research &amp; Publications</h2>

      <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-white/10 bg-midnight/60 p-5 backdrop-blur-sm md:p-7 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <h3 className="text-xl font-semibold text-[#f3c57a] md:text-2xl">Research statement</h3>
          <div className="mt-4 space-y-4 leading-relaxed text-neutral-300 md:text-lg">
            {researchStatement.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mint">What I want to work on next</p>
          <ol className="mt-4 space-y-3">
            {researchStatement.directions.map((direction, index) => (
              <li key={direction} className="flex gap-3 text-neutral-200">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-mint/15 text-sm font-semibold text-mint">
                  {index + 1}
                </span>
                <span className="leading-snug">{direction}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-neutral-400 md:text-base">{researchStatement.closing}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        {researchInterests.map((interest) => (
          <span key={interest} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-neutral-200 md:text-sm">
            {interest}
          </span>
        ))}
      </div>
      <div className="bg-linear-to-r from-transparent via-neutral-700 to-transparent mt-10 h-px w-full" />

      <h3 className="mt-10 text-xl font-semibold text-[#f3c57a] md:text-2xl">Publications</h3>
      <ol className="mt-5 space-y-4">
        {publications.map((pub) => (
          <li key={pub.id} className="rounded-2xl border border-white/10 bg-midnight/60 p-5 backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mint">{pub.kind}</p>
            <p className="mt-2 text-lg leading-snug text-white md:text-xl">{pub.title}</p>
            <p className="mt-2 text-sm text-neutral-300">
              <span className="italic">{pub.venue}</span>
              {pub.year && <span>, {pub.year}</span>}
              <span className="text-neutral-500"> · {pub.role}</span>
            </p>
            {pub.href && (
              <a
                href={pub.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-sand hover-animation"
              >
                Read the paper
                <img src="assets/arrow-up.svg" className="size-4" alt="" />
              </a>
            )}
          </li>
        ))}
      </ol>

      <h3 className="mt-12 text-xl font-semibold text-[#f3c57a] md:text-2xl">Research experience</h3>
      <div className="grid grid-cols-1 gap-4 mt-5 lg:grid-cols-2">
        {researchProjects.map((project) => (
          <article key={project.id} className="flex flex-col rounded-2xl border border-white/10 bg-midnight/60 p-5 backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mint">{project.status}</p>
            <h4 className="mt-2 text-xl text-white">{project.title}</h4>
            <p className="mt-1 text-sm text-neutral-400">{project.role}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-neutral-300 list-disc pl-5">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {project.metrics.length > 0 && (
              <dl className="grid grid-cols-3 gap-2 pt-5 mt-auto">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <dt className="text-[11px] text-neutral-400 md:text-xs">{metric.label}</dt>
                    <dd className="mt-1 text-lg font-semibold text-white md:text-xl">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Research;
