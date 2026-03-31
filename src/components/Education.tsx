import { motion } from 'framer-motion'
import { ArrowUpRight, Award, GraduationCap } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const SCRUM_VERIFY = 'https://www.scrum.org/user/1649013'

function PalSealPremium() {
  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[220px] items-center justify-center sm:max-w-[260px]"
      role="img"
      aria-label="Selo Professional Agile Leadership I, Scrum.org"
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-500/25 via-transparent to-cyan-500/20 blur-2xl" />
      <div className="relative flex aspect-square w-[85%] flex-col items-center justify-center rounded-full border-2 border-dashed border-emerald-500/40 bg-slate-950/70 p-6 text-center shadow-[0_0_64px_-12px_rgba(16,185,129,0.4)] backdrop-blur-xl">
        <Award className="mb-2 size-8 text-emerald-400/90" aria-hidden />
        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-cyan-400">
          Scrum.org
        </p>
        <p className="mt-3 text-3xl font-bold tabular-nums text-slate-50 sm:text-4xl">
          PAL I
        </p>
        <p className="mt-2 max-w-[11rem] text-[10px] font-medium uppercase leading-snug tracking-wide text-slate-500">
          Professional Agile Leadership
        </p>
      </div>
    </div>
  )
}

export function Education() {
  return (
    <section
      id="educacao"
      className="border-t border-slate-800/60 bg-slate-950 px-6 py-16 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Trajetória"
          title="Educação e certificados"
          description="Formação acadêmica e credencial internacional reconhecida pelo mercado."
        />

        <div className="space-y-16 md:space-y-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
              Formação acadêmica
            </p>
            <div className="mt-5 rounded-2xl border border-slate-800/90 bg-slate-900/40 p-6 backdrop-blur-md md:flex md:items-center md:gap-8 md:p-8">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-950/60 text-slate-300">
                <GraduationCap className="size-7" aria-hidden />
              </div>
              <div className="mt-5 min-w-0 md:mt-0">
                <h3 className="text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
                  Bacharelado em Análise e Desenvolvimento de Sistemas (ADS)
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-400">
                  <span className="text-slate-200">UNIFOR</span>
                  {' · '}
                  Universidade de Fortaleza
                </p>
                <p className="mt-3 inline-flex items-center rounded-full border border-slate-700/80 bg-slate-950/50 px-3 py-1 text-xs font-medium text-slate-400">
                  Conclusão: <span className="ml-1 text-slate-200">2026</span>
                </p>
              </div>
            </div>
          </motion.div>

          <div
            className="h-px w-full bg-gradient-to-r from-transparent via-slate-700/80 to-transparent"
            aria-hidden
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
              duration: 0.5,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-500/80">
              Certificações
            </p>
            <div className="mt-6 grid gap-10 rounded-2xl border border-emerald-500/20 bg-gradient-to-b from-emerald-500/[0.07] to-slate-900/40 p-8 backdrop-blur-xl md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-center md:gap-12 md:p-10">
              <PalSealPremium />
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
                  Professional Agile Leadership I
                </h3>
                <p className="mt-2 text-sm font-medium text-emerald-500/90">
                  (PAL I) · Scrum.org
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-400 md:text-base">
                  Certificação internacional que valida competência em
                  liderança ágil, foco em entrega de valor e suporte a times
                  autogeridos em ambientes complexos.
                </p>
                <motion.a
                  href={SCRUM_VERIFY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:bg-white md:inline-flex"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Verificar credencial
                  <ArrowUpRight className="size-4" aria-hidden />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
