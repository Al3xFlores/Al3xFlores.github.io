import Image from 'next/image'
import { ArrowRight, FileText } from 'lucide-react'
import { DataNetwork } from './data-network'
import { LinkedInIcon } from './linkedin-icon'

const roles = ['Fraud Intelligence', 'Data Analytics', 'Risk Strategy']

export function Hero() {
  return <section id="hero" className="relative isolate overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
    <DataNetwork />
    <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]" style={{ background: 'radial-gradient(closest-side, #3b82f6, transparent 70%)' }} />
    <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.15fr_0.85fr]">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground"><span className="size-1.5 rounded-full bg-primary" />Prevenção a Fraudes · Mercado Financeiro</span>
        <h1 className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">Alexis Flores</h1>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm md:text-base">{roles.map((role, i) => <span key={role} className="flex items-center gap-3"><span className="text-gradient font-medium">{role}</span>{i < roles.length - 1 && <span className="text-muted-foreground/40">/</span>}</span>)}</div>
        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">Transformando dados em decisões estratégicas para prevenção a fraudes no mercado financeiro.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#entregas" className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">Entregas<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></a>
          <a href="/curriculo/Alexis_Flores_Curriculo.pdf" download="Alexis_Flores_Curriculo.pdf" className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-6 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"><FileText className="size-4" />Currículo</a>
          <a href="https://www.linkedin.com/in/alexis-flores-252aa4197" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-6 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"><LinkedInIcon className="size-4" />LinkedIn</a>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-sm">
        <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] bg-gradient-brand opacity-25 blur-2xl" />
        <div className="glass relative aspect-[8/9] overflow-hidden rounded-[1.75rem] border border-border">
          <Image src="/images/alexis-portrait.png" alt="Retrato profissional de Alexis Flores" width={800} height={800} priority className="h-full w-full object-cover" />
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl glass border border-border px-4 py-3"><div><p className="text-sm font-medium">Alexis Flores</p><p className="text-xs text-muted-foreground">Fraud &amp; Data Strategy</p></div><span className="rounded-full bg-primary/15 px-2.5 py-1 font-mono text-xs text-primary">+8 anos</span></div>
        </div>
      </div>
    </div>
  </section>
}
