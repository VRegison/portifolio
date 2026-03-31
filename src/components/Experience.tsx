import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import {
  experienceRoles,
  type ExperienceRoleId,
} from '../data/experienceRoles'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  const [active, setActive] = useState<ExperienceRoleId>('tech-lead')
  const current =
    experienceRoles.find((r) => r.id === active) ?? experienceRoles[0]
  const CurrentIcon = current.icon

  return (
    <section
      id="experiencia"
      className="border-t border-slate-800/60 px-6 py-16 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Grupo Tijuca Alimentos"
          title="Experiência profissional"
          description="Impacto em liderança e entrega: selecione o papel para ver escopo e resultados."
        />

        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          <nav
            className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:w-56 lg:flex-shrink-0 lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Cargos"
          >
            {experienceRoles.map((role) => {
              const Icon = role.icon
              const isOn = active === role.id
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  aria-controls={`exp-panel-${role.id}`}
                  id={`exp-tab-${role.id}`}
                  onClick={() => setActive(role.id)}
                  className={`flex min-w-[160px] shrink-0 flex-col gap-0.5 rounded-xl border px-4 py-3 text-left transition-colors lg:min-w-0 ${
                    isOn
                      ? 'border-slate-700/90 bg-slate-800/70 text-slate-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]'
                      : 'border-transparent bg-slate-900/30 text-slate-500 hover:border-slate-800/80 hover:bg-slate-900/50 hover:text-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon
                      className={`size-4 shrink-0 ${isOn ? 'text-slate-200' : 'text-slate-600'}`}
                      aria-hidden
                    />
                    <span className="text-sm font-medium leading-tight">
                      {role.title}
                    </span>
                  </span>
                  {role.period ? (
                    <span className="pl-6 text-[11px] text-slate-500">
                      {role.period}
                    </span>
                  ) : null}
                </button>
              )
            })}
          </nav>

          <div className="min-h-[260px] min-w-0 flex-1 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/25 p-6 backdrop-blur-xl md:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={active}
                role="tabpanel"
                id={`exp-panel-${current.id}`}
                aria-labelledby={`exp-tab-${current.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  duration: 0.28,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
              >
                <div className="mb-6 flex flex-wrap items-start gap-4 border-b border-slate-800/80 pb-4">
                  <span className="flex size-12 items-center justify-center rounded-xl border border-slate-800/80 bg-slate-950/50">
                    <CurrentIcon className="size-6 text-slate-400" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-semibold text-slate-50">
                      {current.title}
                    </h3>
                    {current.period ? (
                      <p className="mt-1 text-sm font-medium text-slate-400">
                        {current.period}
                      </p>
                    ) : null}
                    <p className="mt-1 text-sm text-slate-500">{current.org}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">
                  {current.summary}
                </p>
                <ul className="mt-6 space-y-3">
                  {current.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-3 rounded-xl border border-slate-800/50 bg-slate-950/30 px-4 py-3 text-sm leading-relaxed text-slate-300 backdrop-blur-sm"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-slate-500" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
