import { SectionHeading } from './SectionHeading'
import { TechStackTabs } from './tech-stack/TechStackTabs'

export function TechStack() {
  return (
    <section
      id="stack"
      className="border-t border-slate-800/60 bg-slate-950 px-6 py-16 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Stack técnico"
          title="Tech stack"
          description="Terminologia alinhada ao mercado: ecossistemas, automação e persistência."
        />
        <TechStackTabs />
      </div>
    </section>
  )
}
