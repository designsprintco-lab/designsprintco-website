import type { Metadata } from 'next'
import Link from 'next/link'
import AnimateIn from '@/components/AnimateIn'
import PageHero from '@/components/PageHero'
import { getFrameworkPage } from '@/lib/content'

export const metadata: Metadata = {
  title: 'How It Works',
  description: 'Culture first, then structure. How Anikesh Sasmal helps leaders build engaged teams that deliver.',
}

const subtitleColors = ['var(--crimson)', 'var(--amber)', 'var(--gold)', 'var(--crimson)']

export default function FrameworkPage() {
  const fw = getFrameworkPage()

  return (
    <>
      <PageHero tag="How It Works" title="Culture First. Then Structure." subtitle="Four things decide whether people love being on your team. We work through them together." />

      <section style={{ background: 'var(--obsidian)' }}>
        <AnimateIn>
          <h2 className="s-title">{fw.why.title}</h2>
          <p className="s-sub" style={{ maxWidth: 640 }}>{fw.why.text}</p>
          <div className="fw-grid two">
            {fw.pillars.map((p, i) => (
              <div key={p.num} className="fw-card">
                <div className="fw-accent" />
                <div className="fw-num">{p.num}</div>
                <div className="fw-pillar">{p.pillar}</div>
                <div className="fw-subtitle" style={{ color: subtitleColors[i] }}>{p.subtitle}</div>
                <p className="fw-desc">{p.description}</p>
                <ul className="fw-items">
                  {p.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </AnimateIn>
      </section>

      <section style={{ background: 'var(--deep)' }}>
        <AnimateIn>
          <div className="s-tag">Meta Dynamics Profiling</div>
          <h2 className="s-title">{fw.profile.title}</h2>
          <p className="s-sub" style={{ maxWidth: 640, marginBottom: 32 }}>{fw.profile.text}</p>
          <Link href="/contact" className="btn-fire">Book a Free Discovery Call →</Link>
          <div className="section-photo">
            <div className="photo-frame">
              <img src={fw.sessionImage} alt="Anikesh Sasmal facilitating a group session at a whiteboard" />
            </div>
          </div>
        </AnimateIn>
      </section>
    </>
  )
}
