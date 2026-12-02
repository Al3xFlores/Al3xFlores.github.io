import { Reveal } from './reveal'
import { cn } from '@/lib/utils'

export function SectionHeading({ eyebrow, title, description, align = 'left' }: { eyebrow: string; title: string; description?: string; align?: 'left' | 'center' }) {
  return <Reveal className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
    <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{eyebrow}</span>
    <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
    {description && <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">{description}</p>}
  </Reveal>
}
