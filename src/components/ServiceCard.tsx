import type { Service } from '../content'

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-cyan/50 hover:bg-white/[0.06]">
      <h3 className="text-lg font-semibold text-ink">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{service.desc}</p>
    </article>
  )
}
