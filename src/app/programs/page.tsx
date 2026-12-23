import type { Metadata } from 'next'
import Link from 'next/link'
import AnimateIn from '@/components/AnimateIn'
import PageHero from '@/components/PageHero'
import { getProgramsPage } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Work With Me',
  description: 'Keynotes, leadership workshops and 1:1 coaching for leaders who want a team people are glad to be part of.',
}

const subtitleColors = ['var(--crimson)', 'var(--amber)', 'var(--gold)', 'var(--crimson)']

export default function ProgramsPage() {
  const p = getProgramsPage()

  return (
    <>
      <PageHero tag="Work With Me" title="Speaking, Workshops and Coaching" subtitle={p.intro} />

      <section style={{ background: 'var(--obsidian)' }}>
        <AnimateIn>
          <div className="fw-grid">
            {p.ways.map((w, i) => (
              <div key={w.title} className="fw-card">
                <div className="fw-accent" />
                <div className="fw-pillar">{w.title}</div>
                <div className="fw-subtitle" style={{ color: subtitleColors[i] }}>{w.subtitle}</div>
                <p className="fw-desc">{w.description}</p>
                <ul className="fw-items">
                  {w.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </AnimateIn>
      </section>

      <section style={{ background: 'var(--mid)' }}>
        <AnimateIn>
          <div className="s-tag">{p.blueprint.tag}</div>
          <h2 className="s-title">{p.blueprint.title}</h2>
          <p className="s-sub" style={{ maxWidth: 640, marginBottom: 32 }}>{p.blueprint.text}</p>
          <Link href="/contact" className="btn-fire">Ask About a Team Blueprint →</Link>
        </AnimateIn>
      </section>

      <section style={{ background: 'var(--deep)' }}>
        <AnimateIn>
          <div className="s-tag">Signature Program</div>
          <h2 className="s-title">{p.phasesTitle}</h2>
          <p className="s-sub">{p.phasesIntro}</p>
          <div className="fw-grid two">
            {p.phases.map((s, i) => (
              <div key={s.num} className="fw-card">
                <div className="fw-accent" />
                <div className="fw-num">{s.num}</div>
                <div className="fw-pillar">{s.title}</div>
                <div className="fw-subtitle" style={{ color: subtitleColors[i] }}>{s.subtitle}</div>
                <p className="fw-desc" style={{ marginBottom: 0 }}>{s.description}</p>
              </div>
            ))}
          </div>
        </AnimateIn>
      </section>

      <section style={{ background: 'var(--obsidian)', textAlign: 'center' }}>
        <AnimateIn>
          <h2 className="s-title">Let&apos;s Find Your Starting Point</h2>
          <p className="s-sub" style={{ margin: '0 auto 40px' }}>A free 45-minute call. Tell me about your team, and I&apos;ll tell you honestly what I&apos;d do first.</p>
          <Link href="/contact" className="btn-fire">Book a Free Discovery Call →</Link>
        </AnimateIn>
      </section>
    </>
  )
}
