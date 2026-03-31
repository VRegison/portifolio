import { motion } from 'framer-motion'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      className="mb-10 max-w-2xl md:mb-14"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
    >
      {eyebrow ? (
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/90">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
        <span className="bg-gradient-to-r from-cyan-300 via-cyan-200 to-emerald-400 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-slate-400 md:text-lg md:leading-relaxed">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}
