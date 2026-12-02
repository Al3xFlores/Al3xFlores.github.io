import {
  BarChart3,
  Boxes,
  Code2,
  Cpu,
  Database,
  LineChart,
  PieChart,
  Scale,
  Search,
  Server,
  ShieldCheck,
  Workflow,
  Zap,
} from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const pillars = [
  {
    number: '01',
    area: 'Negócio',
    title: 'Fraud Intelligence & Risk Management',
    description: 'Inteligência, prevenção e gestão de riscos financeiros.',
    items: [
      {
        icon: ShieldCheck,
        title: 'Prevenção a Fraudes',
        desc: 'Estratégias e mecanismos para identificar, monitorar e mitigar riscos de fraudes em operações financeiras.',
      },
      {
        icon: Search,
        title: 'Inteligência de Fraudes',
        desc: 'Análise de padrões, tipologias e vetores de fraude para identificar ameaças e oportunidades de prevenção.',
      },
      {
        icon: LineChart,
        title: 'Inteligência Transacional',
        desc: 'Investigação de comportamentos e movimentações financeiras para identificar padrões atípicos e situações de risco.',
      },
      {
        icon: Scale,
        title: 'Gestão de Riscos',
        desc: 'Equilíbrio entre exposição ao risco, experiência do cliente e eficiência dos controles preventivos.',
      },
      {
        icon: Workflow,
        title: 'Estratégias e Regras Antifraude',
        desc: 'Desenvolvimento, gestão, calibração e monitoramento de estratégias e regras para aprimorar a prevenção a fraudes.',
      },
      {
        icon: Zap,
        title: 'PIX e Meios de Pagamento',
        desc: 'Conhecimento dos fluxos transacionais, características operacionais e riscos associados aos meios de pagamento.',
      },
    ],
  },
  {
    number: '02',
    area: 'Dados',
    title: 'Data Analytics & Business Intelligence',
    description: 'Transformação de dados em inteligência para decisões.',
    items: [
      {
        icon: BarChart3,
        title: 'Análise Exploratória de Dados',
        desc: 'Investigação de grandes volumes de dados para identificar padrões, anomalias, tendências e oportunidades de análise.',
      },
      {
        icon: Search,
        title: 'Análise de Comportamento Transacional',
        desc: 'Estudo de padrões de movimentação financeira, frequência, valores e relacionamentos entre transações.',
      },
      {
        icon: PieChart,
        title: 'Business Intelligence',
        desc: 'Construção de indicadores, dashboards e estruturas analíticas para apoiar decisões de negócio.',
      },
      {
        icon: Database,
        title: 'Modelagem e Preparação de Dados',
        desc: 'Tratamento, integração, organização e relacionamento de fontes de dados para consumo analítico.',
      },
      {
        icon: LineChart,
        title: 'Estatística Aplicada',
        desc: 'Aplicação de métodos estatísticos, percentis, medianas e tratamento de valores atípicos para compreender comportamentos e apoiar decisões.',
      },
      {
        icon: BarChart3,
        title: 'Indicadores e Inteligência de Negócio',
        desc: 'Estruturação e análise de indicadores para acompanhar desempenho, identificar desvios e subsidiar decisões estratégicas.',
      },
    ],
  },
  {
    number: '03',
    area: 'Tecnologia',
    title: 'Technology & Automation',
    description: 'Desenvolvimento de soluções, integrações e automações.',
    items: [
      {
        icon: Workflow,
        title: 'Automação de Processos',
        desc: 'Desenvolvimento de soluções para reduzir atividades manuais, padronizar rotinas e aumentar a eficiência operacional.',
      },
      {
        icon: Server,
        title: 'Integração de Sistemas e APIs',
        desc: 'Conexão entre diferentes sistemas e fontes de informação para automatizar consultas e enriquecer dados.',
      },
      {
        icon: Database,
        title: 'Preparação e Transformação de Dados',
        desc: 'Processamento, tratamento e transformação de dados para disponibilização em estruturas analíticas.',
      },
      {
        icon: Code2,
        title: 'Desenvolvimento de Soluções Analíticas',
        desc: 'Construção de soluções tecnológicas para atender necessidades operacionais, analíticas e de negócio.',
      },
      {
        icon: Cpu,
        title: 'Orquestração de Processos e Jobs',
        desc: 'Estruturação e execução de fluxos automatizados para processamento e integração de informações.',
      },
    ],
  },
]

export function Specialties() {
  return (
    <section
      id="especialidades"
      className="scroll-mt-24 border-y border-border bg-secondary/30 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Especialidades"
          title="Onde tecnologia, dados e risco se encontram."
          description="Um conjunto de competências que conecta a inteligência de prevenção a fraudes à análise de dados e ao desenvolvimento de soluções tecnológicas."
        />

        <div className="mt-14 space-y-14 md:mt-16 md:space-y-16">
          {pillars.map((pillar) => (
            <section
              key={pillar.number}
              aria-labelledby={`pillar-${pillar.number}`}
            >
              <Reveal>
                <div className="border-b border-border pb-5">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    Pilar {pillar.number} | {pillar.area}
                  </p>
                  <h3
                    id={`pillar-${pillar.number}`}
                    className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl"
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pillar.items.map((item, index) => (
                  <Reveal
                    as="article"
                    key={item.title}
                    delay={(index % 3) * 100}
                  >
                    <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-300 group-hover:opacity-[0.06]"
                      />
                      <div className="relative flex size-11 items-center justify-center rounded-xl border border-border bg-secondary text-primary">
                        <item.icon className="size-5" aria-hidden="true" />
                      </div>
                      <h4 className="relative mt-4 text-lg font-medium tracking-tight">
                        {item.title}
                      </h4>
                      <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
