import { Car, MessageCircle, ShieldCheck } from 'lucide-react'
import { ProjectGlassCard } from './projects/ProjectGlassCard'
import { SectionHeading } from './SectionHeading'

const projects = [
  {
    title: 'Lennon Car',
    subtitle: 'ERP customizado · visão 360º',
    description:
      'ERP customizado para gestão 360º de oficinas mecânicas: integrei OS, fluxo financeiro e inventário em tempo real num único produto — menos retrabalho, mais previsibilidade de caixa e de peças.',
    badges: ['PHP', 'Node.js', 'MySQL', 'OS · Financeiro · Estoque live'] as const,
    cover: 'cyan' as const,
    icon: Car,
  },
  {
    title: 'Hub de Mensageria',
    subtitle: 'WhatsApp Business API (Meta)',
    description:
      'Integrei oficialmente a API do WhatsApp (Meta) com n8n como middleware: otimizei fluxos de atendimento, automatizei gatilhos e reduzi custo operacional por interação — fila mais enxuta e SLA mensurável.',
    badges: ['Meta API', 'n8n', 'Webhooks', 'Automação'] as const,
    cover: 'emerald' as const,
    icon: MessageCircle,
  },
  {
    title: 'Customer Portal',
    subtitle: 'LGPD · arquitetura v1',
    description:
      'Arquitetura v1 de portal corporativo seguro: implementei camadas de conformidade LGPD, governança de dados e jornada clara para titulares — base para escala e auditoria.',
    badges: ['LGPD', 'Portal seguro', 'Privacidade by design'] as const,
    cover: 'violet' as const,
    icon: ShieldCheck,
  },
] as const

export function Projects() {
  return (
    <section
      id="projetos"
      className="border-t border-slate-800/60 bg-slate-950 px-6 py-16 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Portfólio"
          title="Projetos em destaque"
          description="Cases com impacto mensurável: produto, integração e compliance."
        />

        <ul className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.title}>
              <ProjectGlassCard {...p} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
