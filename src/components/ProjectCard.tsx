import type { Project } from '../content'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
      <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-surface-soft to-bg-elevated">
        <span className="text-5xl font-bold text-white/10">NEXORA</span>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-ink">{project.title}</h3>
          <span className="rounded-full border border-white/15 px-2 py-1 text-[0.65rem] uppercase tracking-widest text-muted">
            {project.tag}
          </span>
        </div>
        <p className="mt-1 text-xs uppercase tracking-widest text-cyan">
          {project.category} · {project.role}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.desc}</p>
      </div>
    </article>
  )
}
