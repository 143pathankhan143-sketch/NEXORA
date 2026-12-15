import type { Project } from '../content'

const ART_LABELS = ['FIELD NOTES / 01', 'IDENTITY STUDY / 02', 'INTERFACE STUDY / 03', 'SPATIAL STUDY / 04']

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const artIndex = index % ART_LABELS.length

  return (
    <article className="project-card group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]">
      <div className={`project-art project-art--${artIndex} relative flex aspect-[16/10] items-center justify-center overflow-hidden`} aria-hidden="true">
        <span className="project-art__label absolute left-5 top-5 z-10 font-mono text-[0.6rem] tracking-[0.2em] text-white/55">
          {ART_LABELS[artIndex]}
        </span>
        {artIndex === 0 && (
          <div className="commerce-mockup relative z-10 w-[62%] rounded-xl border border-white/20 bg-[#111629]/90 p-3 shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="mb-3 flex items-center justify-between"><span className="h-1.5 w-12 rounded bg-white/50" /><span className="h-1.5 w-5 rounded bg-cyan/70" /></div>
            <div className="grid grid-cols-[1fr_0.8fr] gap-2">
              <div className="flex h-20 items-end rounded-lg bg-gradient-to-br from-orange/80 via-[#C46C6B] to-violet/70 p-2"><span className="h-2 w-9 rounded bg-white/70" /></div>
              <div className="space-y-2 py-1"><span className="block h-1.5 w-full rounded bg-white/25" /><span className="block h-1.5 w-3/4 rounded bg-white/15" /><span className="mt-4 block h-5 w-14 rounded-full bg-cyan/75" /></div>
            </div>
          </div>
        )}
        {artIndex === 1 && (
          <div className="identity-mark relative z-10 flex h-36 w-36 items-center justify-center rounded-full border border-white/25 transition-transform duration-700 group-hover:rotate-12">
            <span className="absolute inset-3 rounded-full border border-white/15" /><span className="absolute inset-7 rounded-full border border-white/10" />
            <span className="font-serif text-6xl italic text-white/80">N</span>
            <span className="absolute -right-3 top-5 h-3 w-3 rounded-full bg-orange shadow-[0_0_24px_rgba(255,135,87,0.8)]" />
          </div>
        )}
        {artIndex === 2 && (
          <div className="dashboard-mockup relative z-10 w-[70%] rounded-xl border border-white/20 bg-[#101426]/90 p-3 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
            <div className="mb-3 flex gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-white/25" /><i className="h-1.5 w-1.5 rounded-full bg-white/25" /><i className="h-1.5 w-1.5 rounded-full bg-white/25" /></div>
            <div className="grid grid-cols-3 gap-2"><span className="h-8 rounded bg-violet/20" /><span className="h-8 rounded bg-cyan/15" /><span className="h-8 rounded bg-orange/15" /></div>
            <div className="mt-2 flex h-14 items-end gap-1 rounded bg-white/[0.035] p-2">{[35, 60, 44, 76, 52, 90, 68, 82].map((height, i) => <i key={i} className="flex-1 rounded-t bg-gradient-to-t from-violet/40 to-cyan/80" style={{ height: `${height}%` }} />)}</div>
          </div>
        )}
        {artIndex === 3 && (
          <div className="spatial-orbit relative z-10 flex h-44 w-44 items-center justify-center transition-transform duration-700 group-hover:rotate-12">
            <span className="absolute h-28 w-40 rotate-[-30deg] rounded-[50%] border border-cyan/50" /><span className="absolute h-40 w-28 rotate-[32deg] rounded-[50%] border border-magenta/40" />
            <span className="h-14 w-14 rounded-full bg-gradient-to-br from-cyan via-violet to-magenta shadow-[0_0_45px_rgba(69,107,255,0.45)]" />
            <span className="absolute right-4 top-8 h-2 w-2 rounded-full bg-cyan shadow-[0_0_16px_rgba(53,217,255,0.9)]" />
          </div>
        )}
        <span className="absolute bottom-5 right-5 font-mono text-[0.6rem] tracking-[0.2em] text-white/35">N / 0{artIndex + 1}</span>
      </div>
      <div className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-ink">{project.title}</h3>
          <span className="rounded-full border border-cyan/25 bg-cyan/[0.06] px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-cyan">
            {project.tag} · Illustrative
          </span>
        </div>
        <p className="mt-2 text-xs uppercase tracking-widest text-subtle">
          {project.category} <span className="px-1 text-cyan/50">/</span> {project.role}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.desc}</p>
      </div>
    </article>
  )
}
