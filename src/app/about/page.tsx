import type { Metadata } from 'next'
import Link from 'next/link'
import AnimateIn from '@/components/AnimateIn'
import PageHero from '@/components/PageHero'
import { getAboutPage } from '@/lib/content'

export const metadata: Metadata = {
  title: 'About Anikesh',
  description: 'Anikesh Sasmal is a leadership speaker, facilitator and coach based in Melbourne, and the founder of DesignSprintCo.',
}

export default function AboutPage() {
  const about = getAboutPage()

  return (
    <>
      <PageHero
        tag={about.sectionTag}
        title={about.headline.join(' ')}
        accentWord="the System"
      />

      {/* ABOUT */}
      <section style={{ background: 'var(--obsidian)' }}>
        <AnimateIn>
          <div className="about-grid">
            <div className="about-card">
              <div className="about-avatar-photo">
                <img src={about.founderPhoto} alt={about.founderName} />
              </div>
              <div className="about-name">{about.founderName}</div>
              <div className="about-role">{about.founderRole}</div>
              <div className="divider" />
              <div className="about-chips">
                {about.chips.map(c => <span key={c} className="chip">{c}</span>)}
              </div>
            </div>
            <div>
              {about.paragraphs.map((p, i) => (
                <p key={i} className="about-p">{p}</p>
              ))}
              <div className="values">
                {about.values.map(v => (
                  <div key={v.title} className="val-row">
                    <div className="val-icon">{v.icon}</div>
                    <div className="val-body">
                      <h4>{v.title}</h4>
                      <p>{v.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimateIn>
      </section>

      {/* WHERE WE'RE HEADING */}
      <section style={{ background: 'var(--deep)' }}>
        <AnimateIn>
          <div className="s-tag">DesignSprintCo</div>
          <h2 className="s-title">{about.missionTitle}</h2>
          <p className="s-sub" style={{ maxWidth: 640, marginBottom: 32 }}>{about.mission}</p>
          <Link href="/contact" className="btn-fire">Book a Free Discovery Call →</Link>
        </AnimateIn>
      </section>
    </>
  )
}
