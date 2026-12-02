'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { Reveal } from './reveal'

export interface Delivery {
  title: string
  category: string
  summary: string
  context: string
  challenge: string
  participation: string
  solution: string[]
  delivery: string
  results: string[]
  technologies: string[]
  competencies?: string[]
  status?: string
  presentation?: 'topazio'
}

export function DeliveriesGallery({ deliveries }: { deliveries: Delivery[] }) {
  const [active, setActive] = useState<Delivery | null>(null)
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  useEffect(() => {
    if (!active) return
    const previousOverflow = document.body.style.overflow
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActive(null)
        return
      }
      if (e.key !== 'Tab') return
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    closeButtonRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      triggerRef.current?.focus()
    }
  }, [active])
  return <>
    <div className="grid gap-4 md:grid-cols-2">{deliveries.map((delivery, i) => <Reveal as="article" key={delivery.title} delay={(i % 2) * 130}>
      <button type="button" onClick={e => { triggerRef.current = e.currentTarget; setActive(delivery) }} className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-brand opacity-0 transition-opacity duration-300 group-hover:opacity-[0.07]" />
        <span className="relative mb-4 w-fit rounded-full border border-border bg-secondary px-2.5 py-1 font-mono text-[11px] leading-4 text-primary">{delivery.category}</span>
        <div className="relative flex items-start justify-between gap-4"><h3 className="text-xl font-medium tracking-tight md:text-2xl">{delivery.title}</h3><span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary"><ArrowUpRight className="size-4" aria-hidden /></span></div>
        <p className="relative mt-3 flex-1 text-pretty leading-relaxed text-muted-foreground">{delivery.summary}</p>
        <div className="relative mt-6 flex flex-wrap items-center gap-2">{delivery.technologies.map(t => <span key={t} className="rounded-full border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-muted-foreground">{t}</span>)}{delivery.status && <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">{delivery.status}</span>}</div>
      </button>
    </Reveal>)}</div>
    {active && typeof document !== 'undefined' && createPortal(<div role="presentation" className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-background/80 p-3 backdrop-blur-sm sm:p-6" onMouseDown={e => { if (e.target === e.currentTarget) setActive(null) }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="delivery-dialog-title" className="glass relative my-auto max-h-[90dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-border p-5 sm:p-8" onMouseDown={e => e.stopPropagation()}>
        <button ref={closeButtonRef} type="button" aria-label="Fechar detalhes da entrega" onClick={() => setActive(null)} className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary sm:right-5 sm:top-5"><X className="size-4" aria-hidden /></button>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{active.category}</span><h3 id="delivery-dialog-title" className="mt-3 pr-10 text-2xl font-semibold tracking-tight sm:text-3xl">{active.title}</h3><p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">{active.summary}</p>
        <div className="mt-6 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
          <Detail term="Contexto" value={active.context} />
          <Detail term="Desafio" value={active.challenge} />
        </div>
        {active.presentation === 'topazio' ? <>
          <section className="mt-6 rounded-2xl border border-primary/25 bg-primary/5 p-4 sm:p-5"><h4 className="text-sm font-semibold text-primary">Atuação e desenvolvimento</h4><p className="mt-2 text-pretty leading-relaxed text-foreground/90">{active.participation}</p><ul className="mt-4 space-y-2.5">{active.solution.map(item => <li key={item} className="flex gap-3 text-pretty leading-relaxed text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-brand" aria-hidden="true" />{item}</li>)}</ul></section>
          <ModalList title="Resultados e contribuição" items={active.results} />
          {active.competencies && <div className="mt-6 border-t border-border pt-6"><p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Competências demonstradas</p><div className="flex flex-wrap gap-2">{active.competencies.map(item => <span key={item} className="rounded-full border border-border bg-secondary px-3 py-1.5 text-sm">{item}</span>)}</div></div>}
        </> : <>
          <section className="mt-6 rounded-2xl border border-primary/25 bg-primary/5 p-4 sm:p-5"><h4 className="text-sm font-semibold text-primary">Minha participação</h4><p className="mt-2 text-pretty leading-relaxed text-foreground/90">{active.participation}</p></section>
          <ModalList title="Solução desenvolvida" items={active.solution} />
          <Detail term="Entrega" value={active.delivery} className="mt-6 border-t border-border pt-6" />
          <ModalList title="Resultados e impactos" items={active.results} />
          <div className="mt-6 border-t border-border pt-6"><p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Tecnologias utilizadas</p><div className="flex flex-wrap gap-2">{active.technologies.map(t => <span key={t} className="rounded-full border border-border bg-secondary px-3 py-1.5 text-sm">{t}</span>)}</div></div>
        </>}
      </div>
    </div>, document.body)}
  </>
}

function Detail({ term, value, className }: { term: string; value: string; className?: string }) {
  return <div className={className}><h4 className="text-sm font-semibold text-primary">{term}</h4><p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{value}</p></div>
}

function ModalList({ title, items }: { title: string; items: string[] }) {
  return <section className="mt-6 border-t border-border pt-6"><h4 className="text-sm font-semibold text-primary">{title}</h4><ul className="mt-3 space-y-2.5">{items.map(item => <li key={item} className="flex gap-3 text-pretty leading-relaxed text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-brand" aria-hidden="true" />{item}</li>)}</ul></section>
}
