import type { Service } from '../content'

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="service-card group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/35 hover:bg-white/[0.06]">
      <div className="relative z-10 flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan/20 bg-cyan/[0.07] font-mono text-xs font-semibold tracking-wider text-cyan">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span aria-hidden="true" className="text-xl text-white/20 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan/80">
          ↗
        </span>
      </div>
      <h3 className="relative z-10 mt-7 text-lg font-semibold text-ink">{service.title}</h3>
      <p className="relative z-10 mt-3 text-sm leading-relaxed text-muted">{service.desc}</p>
      <div aria-hidden="true" className="service-card__glow pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-cyan/10 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </article>
  )
}
