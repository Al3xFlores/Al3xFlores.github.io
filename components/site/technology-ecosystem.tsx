'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { X } from 'lucide-react'

type CoreId = 'data-query' | 'programming' | 'data-platform' | 'integration'
type Point = { x: number; y: number }
type Technology = {
  id: string
  name: string
  core: CoreId
  description: string
  related: string[]
  desktop: Point
  mobile: Point
  positionClass: string
}

const cores: { id: CoreId; name: string; context: string; color: string; dot: string }[] = [
  { id: 'data-query', name: 'Data & Query', context: 'Consultas, exploração e análise de dados transacionais.', color: 'text-sky-300', dot: 'bg-sky-400' },
  { id: 'programming', name: 'Programming & Analytics', context: 'Análise, processamento e desenvolvimento de soluções.', color: 'text-violet-300', dot: 'bg-violet-400' },
  { id: 'data-platform', name: 'Data Platform & BI', context: 'Preparação, estruturas analíticas, indicadores e dashboards.', color: 'text-blue-300', dot: 'bg-blue-400' },
  { id: 'integration', name: 'Integration & Automation', context: 'Integração de sistemas e automação de processos.', color: 'text-purple-300', dot: 'bg-purple-400' },
]

const technologies: Technology[] = [
  { id: 'sql', name: 'SQL', core: 'data-query', description: 'Consultas, investigação de dados, relacionamentos entre tabelas e análise transacional.', related: ['oracle', 'databricks', 'power-bi'], desktop: { x: 15, y: 32 }, mobile: { x: 27, y: 13 }, positionClass: 'left-[27%] top-[13%] sm:left-[15%] sm:top-[32%]' },
  { id: 'oracle', name: 'Oracle', core: 'data-query', description: 'Fonte e ambiente de dados utilizado em consultas, exploração e análise de informações.', related: ['sql', 'power-bi'], desktop: { x: 15, y: 60 }, mobile: { x: 73, y: 13 }, positionClass: 'left-[73%] top-[13%] sm:left-[15%] sm:top-[60%]' },
  { id: 'python', name: 'Python', core: 'programming', description: 'Análise e processamento de informações, automações e desenvolvimento de soluções analíticas.', related: ['pandas', 'rest-apis', 'selenium'], desktop: { x: 39, y: 32 }, mobile: { x: 27, y: 28 }, positionClass: 'left-[27%] top-[28%] sm:left-[39%] sm:top-[32%]' },
  { id: 'pandas', name: 'Pandas', core: 'programming', description: 'Manipulação e análise de dados tabulares em fluxos analíticos desenvolvidos com Python.', related: ['python', 'databricks'], desktop: { x: 39, y: 60 }, mobile: { x: 73, y: 28 }, positionClass: 'left-[73%] top-[28%] sm:left-[39%] sm:top-[60%]' },
  { id: 'databricks', name: 'Databricks', core: 'data-platform', description: 'Preparação e processamento de dados, incluindo a organização de estruturas para consumo analítico.', related: ['sql', 'oracle', 'pandas', 'power-bi'], desktop: { x: 66, y: 32 }, mobile: { x: 27, y: 44 }, positionClass: 'left-[27%] top-[44%] sm:left-[66%] sm:top-[32%]' },
  { id: 'power-bi', name: 'Power BI', core: 'data-platform', description: 'Construção de dashboards, indicadores e análises para apoiar decisões de negócio.', related: ['sql', 'oracle', 'databricks'], desktop: { x: 82, y: 60 }, mobile: { x: 73, y: 44 }, positionClass: 'left-[73%] top-[44%] sm:left-[82%] sm:top-[60%]' },
  { id: 'rest-apis', name: 'REST APIs', core: 'integration', description: 'Integração de sistemas e fontes de informação para automatizar consultas e enriquecer dados.', related: ['python', 'power-automate'], desktop: { x: 35, y: 86 }, mobile: { x: 27, y: 62 }, positionClass: 'left-[27%] top-[62%] sm:left-[35%] sm:top-[86%]' },
  { id: 'power-automate', name: 'Power Automate', core: 'integration', description: 'Automação de rotinas e fluxos de trabalho para apoiar processos operacionais.', related: ['rest-apis', 'selenium'], desktop: { x: 56, y: 89 }, mobile: { x: 73, y: 62 }, positionClass: 'left-[73%] top-[62%] sm:left-[56%] sm:top-[89%]' },
  { id: 'selenium', name: 'Selenium', core: 'integration', description: 'Automação de interfaces para apoiar a execução de processos repetitivos.', related: ['python', 'power-automate'], desktop: { x: 78, y: 86 }, mobile: { x: 50, y: 81 }, positionClass: 'left-[50%] top-[81%] sm:left-[78%] sm:top-[86%]' },
]

const connections = [
  ['sql', 'oracle'], ['sql', 'databricks'], ['sql', 'power-bi'], ['oracle', 'power-bi'],
  ['python', 'pandas'], ['python', 'rest-apis'], ['python', 'selenium'], ['pandas', 'databricks'],
  ['databricks', 'power-bi'], ['rest-apis', 'power-automate'], ['power-automate', 'selenium'],
] as const

const technologyNames = Object.fromEntries(technologies.map((technology) => [technology.id, technology.name]))

export function TechnologyEcosystem() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [networkReady, setNetworkReady] = useState(false)
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const syncMotionPreference = () => {
      setReducedMotion(media.matches)
      if (media.matches) {
        setNetworkReady(true)
        cancelAnimationFrame(frame)
      } else {
        frame = requestAnimationFrame(() => setNetworkReady(true))
      }
    }
    syncMotionPreference()
    media.addEventListener('change', syncMotionPreference)
    return () => {
      media.removeEventListener('change', syncMotionPreference)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!selectedId) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedId(null)
        requestAnimationFrame(() => nodeRefs.current[selectedId]?.focus())
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedId])

  const activeId = hoveredId ?? selectedId
  const activeTechnology = useMemo(
    () => technologies.find((technology) => technology.id === selectedId) ?? null,
    [selectedId],
  )
  const activeCore = activeTechnology
    ? cores.find((core) => core.id === activeTechnology.core)
    : null

  const isRelated = (id: string) => {
    if (!activeId) return true
    if (id === activeId) return true
    const active = technologies.find((technology) => technology.id === activeId)
    return Boolean(active?.related.includes(id))
  }

  const pointFor = (id: string, layout: 'desktop' | 'mobile') => {
    const point = technologies.find((technology) => technology.id === id)![layout]
    return layout === 'desktop'
      ? { x: point.x * 10, y: point.y * 6.8 }
      : { x: point.x * 3.6, y: point.y * 7.6 }
  }

  const renderConnections = (layout: 'desktop' | 'mobile') => connections.map(([from, to], index) => {
    const start = pointFor(from, layout)
    const end = pointFor(to, layout)
    const related = !activeId || from === activeId || to === activeId
    return (
      <line
        key={`${layout}-${from}-${to}`}
        x1={start.x}
        y1={start.y}
        x2={end.x}
        y2={end.y}
        stroke={index % 2 === 0 ? '#3b82f6' : '#8b5cf6'}
        strokeWidth={related ? 1.6 : 1}
        strokeOpacity={related ? (activeId ? 0.75 : 0.38) : 0.08}
        strokeDasharray="1000"
        strokeDashoffset={reducedMotion || networkReady ? 0 : 1000}
        style={{ transition: reducedMotion ? 'none' : `stroke-dashoffset 900ms ease ${index * 45}ms, stroke-opacity 250ms ease` }}
      />
    )
  })

  return (
    <div>
      <p className="mb-4 text-sm text-muted-foreground">
        Selecione um nó para ver como cada tecnologia se conecta ao ecossistema.
      </p>

      <div className="relative mx-auto min-h-[760px] w-full overflow-hidden rounded-3xl border border-border bg-card/60 sm:aspect-[1000/680] sm:min-h-0">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(59,130,246,.09),transparent_68%)]" />

        <svg className="absolute inset-0 hidden h-full w-full sm:block" viewBox="0 0 1000 680" fill="none" aria-hidden="true" focusable="false">
          {renderConnections('desktop')}
        </svg>
        <svg className="absolute inset-0 h-full w-full sm:hidden" viewBox="0 0 360 760" fill="none" aria-hidden="true" focusable="false">
          {renderConnections('mobile')}
        </svg>

        {technologies.map((technology) => {
          const core = cores.find((item) => item.id === technology.core)!
          const related = isRelated(technology.id)
          const selected = selectedId === technology.id
          return (
            <button
              key={technology.id}
              ref={(element) => { nodeRefs.current[technology.id] = element }}
              type="button"
              aria-label={`${technology.name}, núcleo ${core.name}`}
              aria-pressed={selected}
              aria-expanded={selected}
              aria-controls="technology-detail"
              onClick={() => setSelectedId((current) => current === technology.id ? null : technology.id)}
              onMouseEnter={() => setHoveredId(technology.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(technology.id)}
              onBlur={() => setHoveredId(null)}
              className={`absolute z-10 flex min-h-14 w-[8.25rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-center text-xs font-semibold shadow-lg shadow-background/40 transition-[opacity,transform,border-color,box-shadow] duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-36 sm:text-sm motion-reduce:transition-none motion-reduce:hover:scale-100 ${technology.positionClass} ${selected ? 'border-primary bg-primary/20 text-foreground shadow-primary/20' : `border-border ${related ? 'bg-secondary text-foreground' : 'bg-secondary/50 text-muted-foreground/50'}`}`}
            >
              <span className={`size-2 shrink-0 rounded-full ${core.dot}`} aria-hidden="true" />
              <span>{technology.name}</span>
            </button>
          )
        })}

        <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap gap-2 sm:inset-x-6 sm:top-5">
          {cores.map((core) => (
            <span key={core.id} className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/70 px-2.5 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur sm:text-[11px]">
              <span className={`size-1.5 rounded-full ${core.dot}`} aria-hidden="true" />
              {core.name}
            </span>
          ))}
        </div>
      </div>

      {activeTechnology && activeCore && (
        <section
          id="technology-detail"
          aria-live="polite"
          aria-labelledby="technology-detail-title"
          className="mt-4 rounded-2xl border border-primary/30 bg-card p-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className={`font-mono text-xs uppercase tracking-[0.16em] ${activeCore.color}`}>
                {activeCore.name}
              </p>
              <h3 id="technology-detail-title" className="mt-2 text-xl font-semibold tracking-tight">
                {activeTechnology.name}
              </h3>
            </div>
            <button
              type="button"
              aria-label="Fechar detalhes da tecnologia"
              onClick={() => {
                const previousId = selectedId
                setSelectedId(null)
                if (previousId) requestAnimationFrame(() => nodeRefs.current[previousId]?.focus())
              }}
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-3 max-w-3xl text-pretty leading-relaxed text-muted-foreground">
            {activeTechnology.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs text-muted-foreground">Tecnologias relacionadas</span>
            {activeTechnology.related.map((relatedId) => (
              <button
                key={relatedId}
                type="button"
                onClick={() => setSelectedId(relatedId)}
                className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs text-foreground transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {technologyNames[relatedId]}
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cores.map((core) => (
          <div key={core.id} className="rounded-2xl border border-border bg-card/70 p-4">
            <p className={`font-mono text-xs uppercase tracking-[0.14em] ${core.color}`}>
              {core.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {core.context}
            </p>
            <p className="mt-3 text-xs text-foreground/80">
              {technologies.filter((technology) => technology.core === core.id).map((technology) => technology.name).join(' · ')}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
