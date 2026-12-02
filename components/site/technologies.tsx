import { SectionHeading } from './section-heading'
import { TechnologyEcosystem } from './technology-ecosystem'

export function Technologies() {
  return (
    <section id="tecnologias" className="scroll-mt-24 border-t border-border bg-secondary/30 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Technology Stack | Ecossistema Tecnológico"
          title="Ferramentas que conectam dados, inteligência e soluções."
          description="Um ecossistema tecnológico aplicado à análise de dados, automação, integração de sistemas e desenvolvimento de soluções analíticas."
        />
        <div className="mt-10 md:mt-14">
          <TechnologyEcosystem />
        </div>
      </div>
    </section>
  )
}
