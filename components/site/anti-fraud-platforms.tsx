import { Cpu, Database, ShieldCheck, Workflow } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const platformGroups = [
  {
    id: 'sicredi',
    company: 'Sicredi',
    period: 'Novembro/2020 a Agosto/2025',
    platforms: [
      {
        icon: ShieldCheck,
        name: 'Paytrue',
        provider: 'Evertech',
        category: 'Transações financeiras',
        description:
          'Motor de decisão utilizado no monitoramento de transações financeiras, apoiando a identificação de comportamentos suspeitos e estratégias de prevenção a fraudes.',
      },
      {
        icon: Workflow,
        name: 'Topaz',
        provider: 'Topaz',
        category: 'Transações não financeiras',
        description:
          'Plataforma utilizada no monitoramento de operações não financeiras, incluindo logins e comportamentos dos dispositivos.',
      },
    ],
  },
  {
    id: 'banco-topazio',
    company: 'Banco Topázio S.A.',
    period: '2025 até o presente',
    platforms: [
      {
        icon: Database,
        name: 'YNIO',
        provider: 'CPQD',
        category: 'Transações financeiras',
        description:
          'Motor de decisão transacional utilizado na construção, configuração e execução de estratégias antifraude, incluindo regras, contadores e cenários.',
        technology: 'IBM ODM',
      },
      {
        icon: Cpu,
        name: 'AllowMe',
        provider: 'Serasa',
        category: 'Transações não financeiras',
        description:
          'Plataforma utilizada na prevenção de fraudes relacionadas a dispositivos, acessos e comportamentos digitais.',
      },
    ],
  },
]

export function AntiFraudPlatforms() {
  return (
    <section
      id="plataformas"
      className="scroll-mt-24 border-y border-border py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Plataformas e Motores Antifraude"
          title="Tecnologias que impulsionam a inteligência de prevenção."
          description="Experiência com motores de decisão e plataformas antifraude aplicados ao monitoramento de transações financeiras e comportamentos digitais."
        />

        <div className="mt-14 space-y-14 md:mt-16 md:space-y-16">
          {platformGroups.map((group) => (
            <section key={group.id} aria-labelledby={`platforms-${group.id}`}>
              <Reveal>
                <div className="mb-6 flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                      Experiência profissional
                    </p>
                    <h3
                      id={`platforms-${group.id}`}
                      className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl"
                    >
                      {group.company}
                    </h3>
                  </div>
                  <span className="w-fit rounded-full border border-border bg-secondary px-3 py-1.5 font-mono text-xs text-muted-foreground">
                    {group.period}
                  </span>
                </div>
              </Reveal>

              <div className="grid gap-4 md:grid-cols-2">
                {group.platforms.map((platform, index) => (
                  <Reveal
                    as="article"
                    key={platform.name}
                    delay={index * 100}
                  >
                    <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-300 group-hover:opacity-[0.06]"
                      />
                      <div className="relative flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                            Fornecedor · {platform.provider}
                          </p>
                          <h4 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                            {platform.name}
                          </h4>
                        </div>
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-primary">
                          <platform.icon className="size-5" aria-hidden="true" />
                        </span>
                      </div>
                      <span className="relative mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
                        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                        {platform.category}
                      </span>
                      <p className="relative mt-4 text-pretty leading-relaxed text-muted-foreground">
                        {platform.description}
                      </p>
                      {platform.technology && (
                        <div className="relative mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                          <span className="text-xs text-muted-foreground">
                            Tecnologia subjacente
                          </span>
                          <span className="rounded-full border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-foreground">
                            {platform.technology}
                          </span>
                        </div>
                      )}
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
