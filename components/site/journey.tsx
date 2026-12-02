import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const stages = [
  {
    number: '01',
    title: 'Fundamentos em Segurança e Investigação',
    reference: 'Experiências anteriores ao setor financeiro',
    description:
      'Minha trajetória profissional começou em atividades relacionadas à segurança e ao monitoramento, desenvolvendo uma base de investigação, observação e identificação de comportamentos suspeitos.',
  },
  {
    number: '02',
    title: 'Especialização em Prevenção a Fraudes',
    company: 'Sicredi',
    role: 'Analista de Prevenção a Fraudes N3',
    period: 'Novembro/2020 a Agosto/2025',
    description:
      'Ingresso no setor financeiro, aprofundando minha experiência em prevenção a fraudes e inteligência transacional. Ao longo dessa trajetória, ampliei minha atuação para análise de dados, estruturação de informações e desenvolvimento de soluções tecnológicas.',
  },
  {
    number: '03',
    title: 'Analytics, Tecnologia e Estratégia',
    company: 'Banco Topázio S.A.',
    role: 'Analista de Prevenção a Fraudes Sênior',
    period: '2025 até o presente',
    description:
      'Evolução para uma posição sênior, ampliando minha atuação em estudos analíticos, inteligência transacional, governança e desenvolvimento de soluções orientadas a dados, conectando tecnologia e estratégia de negócio.',
  },
]

export function Journey() {
  return (
    <section
      id="jornada"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <SectionHeading
        eyebrow="Minha Jornada"
        title="Uma evolução construída entre prevenção, dados e tecnologia."
        description="Minha trajetória combina experiência em investigação, especialização em prevenção a fraudes e evolução para uma atuação analítica e tecnológica no setor financeiro."
      />

      <ol className="relative mt-14 border-l border-border pl-8 md:mt-16 md:pl-10">
        {stages.map((stage, index) => (
          <Reveal
            as="li"
            key={stage.number}
            delay={index * 130}
            className="relative pb-8 last:pb-0 md:pb-10"
          >
            <span
              className={`absolute -left-[41px] flex size-6 items-center justify-center rounded-full border border-border bg-secondary md:-left-[49px] ${
                index === 0 ? 'top-1' : 'top-6'
              }`}
              aria-hidden="true"
            >
              <span className="size-2.5 rounded-full bg-gradient-brand" />
            </span>

            {index === 0 ? (
              <div className="max-w-3xl pb-2">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                  Etapa {stage.number} · {stage.reference}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                  {stage.description}
                </p>
              </div>
            ) : (
              <article className="rounded-2xl border border-border bg-card/70 p-5 sm:p-6 md:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                      Etapa {stage.number}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
                      {stage.title}
                    </h3>
                    <p className="mt-4 text-lg font-semibold tracking-tight">
                      {stage.company}
                    </p>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">
                      {stage.role}
                    </p>
                  </div>
                  <span className="w-fit rounded-full border border-border bg-secondary px-3 py-1.5 font-mono text-xs text-muted-foreground">
                    {stage.period}
                  </span>
                </div>
                <p className="mt-5 max-w-3xl text-pretty leading-relaxed text-muted-foreground">
                  {stage.description}
                </p>
              </article>
            )}
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
