import Link from 'next/link'
import AnimateIn from '@/components/AnimateIn'
import { getHomePage, getProgramsPage, getAllTestimonials, getAllPostFrontmatter } from '@/lib/content'

const avatarStyles: Record<string, React.CSSProperties> = {
  crimson: { background: 'rgba(255,69,0,0.15)', color: 'var(--crimson)' },
  amber: { background: 'rgba(255,140,0,0.15)', color: 'var(--amber)' },
  gold: { background: 'rgba(255,215,0,0.1)', color: 'var(--gold)' },
}

export default function HomePage() {
  const home = getHomePage()
  const programs = getProgramsPage()
  const testimonials = getAllTestimonials().slice(0, 3)
  const posts = getAllPostFrontmatter().slice(0, 3)

  return (
    <>
      {/* HERO */}
      <section id="hero">
        <div className="hero-glow" />
        <div className="hero-glow2" />
        <div className="hero-with-photo">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" />{home.eyebrow}</div>
            <h1>
              {home.h1Line1}<br />
              <span className="cr">{home.h1Line2}</span><br />
              {home.h1Line3}<br />
              <span className="grad">{home.h1Line4}</span>
            </h1>
            <p className="hero-sub">{home.subtitle}</p>
            <div className="cta-row">
              <Link href="/contact" className="btn-fire">{home.ctaPrimary}</Link>
              <Link href="/programs" className="btn-ghost">{home.ctaSecondary} →</Link>
            </div>
            <div className="stats-bar">
              {home.stats.map(s => (
                <div key={s.label}>
                  <div className="stat-val">{s.value}</div>
                  <div className="stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-photo">
            <div className="photo-frame">
              <img src={home.heroImage} alt={home.heroImageAlt} />
            </div>
          </div>
        </div>
        <div className="scroll-hint"><div className="scroll-line" />Scroll to explore</div>
      </section>

      {/* SIGNS */}
      <section style={{ background: 'var(--deep)' }}>
        <AnimateIn>
          <h2 className="s-title">{home.signsTitle}</h2>
          <p className="s-sub">{home.signsIntro}</p>
          <div className="pos-grid">
            {home.signs.map(cell => (
              <div key={cell.label} className="pos-cell">
                <div className="pos-label">{cell.label}</div>
                <div className="pos-text">{cell.text}</div>
              </div>
            ))}
          </div>
        </AnimateIn>
      </section>

      {/* WAYS TO WORK */}
      <section style={{ background: 'var(--obsidian)' }}>
        <AnimateIn>
          <div className="s-tag">Work With Me</div>
          <h2 className="s-title">For One Leader, One Team<br />or the Whole Room</h2>
          <p className="s-sub">{programs.intro}</p>
          <div className="fw-grid">
            {programs.ways.map((w, i) => (
              <div key={w.title} className="fw-card">
                <div className="fw-accent" />
                <div className="fw-pillar">{w.title}</div>
                <div className="fw-subtitle" style={{ color: ['var(--crimson)', 'var(--amber)', 'var(--gold)'][i] }}>{w.subtitle}</div>
                <p className="fw-desc" style={{ marginBottom: 0 }}>{w.description}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/programs" className="btn-ghost">See What&apos;s Included →</Link>
          </div>
        </AnimateIn>
      </section>

      {/* TESTIMONIALS PREVIEW */}
      <section style={{ background: 'var(--deep)' }}>
        <AnimateIn>
          <div className="s-tag">Reviews</div>
          <h2 className="s-title">What People Say</h2>
          <p className="s-sub">Rated 5.0 from 6 reviews on Google.</p>
        </AnimateIn>
        <AnimateIn>
          <div className="testi-grid">
            {testimonials.map(t => (
              <div key={t.slug} className="testi-card">
                <div className="stars">{'★'.repeat(t.stars)}</div>
                <p className="testi-q">"{t.quote}"</p>
                <div className="testi-author">
                  <div className="t-avatar" style={avatarStyles[t.avatarColor]}>{t.initials}</div>
                  <div>
                    <div className="t-name">{t.authorName}</div>
                    <div className="t-role">{t.authorRole}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/testimonials" className="btn-ghost">Read the Reviews →</Link>
          </div>
        </AnimateIn>
      </section>

      {/* BLOG PREVIEW */}
      <section style={{ background: 'var(--obsidian)' }}>
        <AnimateIn>
          <div className="s-tag">Insights & Resources</div>
          <h2 className="s-title">Ideas for Leaders</h2>
          <p className="s-sub">Practical ideas on culture, leadership and teams people want to be part of.</p>
        </AnimateIn>
        <AnimateIn>
          <div className="blog-grid">
            {posts.map(p => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="blog-card">
                <div className="blog-thumb" style={{ background: p.emojiBackground }}>{p.emoji}</div>
                <div className="blog-body">
                  <div className="blog-cat">{p.category}</div>
                  <div className="blog-title">{p.title}</div>
                  <div className="blog-excerpt">{p.excerpt}</div>
                  <div className="blog-meta"><span>{p.readTime}</span><span>{p.category}</span></div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/blog" className="btn-ghost">View All Insights →</Link>
          </div>
        </AnimateIn>
      </section>

      {/* CTA BAND */}
      <section style={{ background: 'var(--mid)', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
        <AnimateIn>
          <div className="s-tag" style={{ textAlign: 'center' }}>Ready to Start?</div>
          <h2 className="s-title" style={{ textAlign: 'center' }}>Let&apos;s Talk About<br />Your Team</h2>
          <p style={{ fontSize: 16, color: 'var(--sub)', maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.75 }}>
            A free 45-minute call about what's happening in your team, and the best place to start.
          </p>
          <Link href="/contact" className="btn-fire">Book a Free Discovery Call →</Link>
        </AnimateIn>
      </section>
    </>
  )
}
