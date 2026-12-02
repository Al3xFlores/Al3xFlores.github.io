import { FileText, Mail, ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'
import { LinkedInIcon } from './linkedin-icon'

const channels = [
  { icon: LinkedInIcon, label: 'LinkedIn', value: '/in/alexis-flores-252aa4197', href: 'https://www.linkedin.com/in/alexis-flores-252aa4197' },
  { icon: FileText, label: 'Currículo', value: 'Baixar arquivo PDF', href: '/curriculo/Alexis_Flores_Curriculo.pdf' },
  { icon: Mail, label: 'Email', value: 'alexmoreirafloresvlf@gmail.com', href: 'mailto:alexmoreirafloresvlf@gmail.com' },
]

export function Contact() {
  return <section id="contato" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"><Reveal><div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-10 md:p-16"><div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-brand opacity-20 blur-[100px]" /><div className="relative max-w-2xl"><span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Contato</span><h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-5xl">Vamos conversar sobre dados, risco e estratégia</h2><p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">Aberto a oportunidades, projetos e trocas com times de bancos, fintechs e empresas de tecnologia.</p></div><div className="relative mt-10 grid gap-4 sm:grid-cols-3">{channels.map(c => <a key={c.label} href={c.href} download={c.label === 'Currículo' ? 'Alexis_Flores_Curriculo.pdf' : undefined} target={c.href.startsWith('http')?'_blank':undefined} rel={c.href.startsWith('http')?'noopener noreferrer':undefined} className="group flex flex-col gap-3 rounded-2xl border border-border bg-secondary/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"><span className="flex size-10 items-center justify-center rounded-xl border border-border bg-card text-primary"><c.icon className="size-5" aria-hidden /></span><span className="flex items-center justify-between"><span className="text-sm font-medium">{c.label}</span><ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" /></span><span className="text-sm text-muted-foreground">{c.value}</span></a>)}</div></div></Reveal></section>
}
