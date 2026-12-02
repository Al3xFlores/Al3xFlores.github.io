'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [ ['#jornada','Jornada'],['#especialidades','Especialidades'],['#entregas','Entregas'],['#plataformas','Plataformas'],['#tecnologias','Tecnologias'],['#contato','Contato'] ]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false), [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <header className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-300', scrolled ? 'glass border-b border-border py-3' : 'border-b border-transparent py-5')}>
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-6">
      <a href="#hero" className="flex items-center gap-2 text-sm font-semibold tracking-tight"><span className="flex size-7 items-center justify-center rounded-lg bg-gradient-brand text-xs font-bold text-primary-foreground">AF</span><span className="hidden sm:inline">Alexis Flores</span></a>
      <ul className="hidden items-center gap-4 lg:flex xl:gap-6">{links.map(([href,label]) => <li key={href}><a href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{label}</a></li>)}</ul>
      <div className="hidden lg:block"><a href="#contato" className="rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary">Fale comigo</a></div>
      <button type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(v => !v)} className="flex size-9 items-center justify-center rounded-lg border border-border lg:hidden">{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
    </nav>
    {open && <div className="glass mt-3 border-t border-border lg:hidden"><ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">{links.map(([href,label]) => <li key={href}><a href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground">{label}</a></li>)}</ul></div>}
  </header>
}
