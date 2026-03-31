import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

export type ProjectGlassCardProps = {
  title: string
  subtitle: string
  description: string
  badges: readonly string[]
  cover: 'cyan' | 'violet' | 'emerald'
  icon: LucideIcon
  index: number
}

const coverGradients = {
  cyan: 'from-cyan-600/40 via-slate-900/20 to-slate-950',
  violet: 'from-violet-600/35 via-slate-900/20 to-slate-950',
  emerald: 'from-emerald-600/35 via-slate-900/20 to-slate-950',
} as const

export function ProjectGlassCard({
  title,
  subtitle,
  description,
  badges,
  cover,
  icon: Icon,
  index,
}: ProjectGlassCardProps) {
  return (
    <motion.article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      whileHover={{ y: -4 }}
    >
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${coverGradients[cover]}`}
      >
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        <div className="absolute bottom-4 left-4 flex size-14 items-center justify-center rounded-2xl border border-white/20 bg-slate-950/50 text-white shadow-lg backdrop-blur-md">
          <Icon className="size-7" aria-hidden />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          {subtitle}
        </p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight text-slate-50">
          {title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
          {description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {badges.map((b) => (
            <li
              key={b}
              className="rounded-full border border-slate-700/80 bg-slate-950/50 px-2.5 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-sm"
            >
              {b}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}
