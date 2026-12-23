import Link from 'next/link'
import type { SiteSettings } from '@/lib/types'

export default function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer>
      <div className="ft-grid">
        <div>
          <Link href="/" className="ft-logo">Design<em>Sprint</em><span>Co</span></Link>
          <div className="ft-tagline">"{settings.tagline}"</div>
          <p className="ft-desc">Speaking, facilitation and leadership coaching for teams people want to be part of.</p>
        </div>
        <div className="ft-col">
          <h5>Work With Me</h5>
          <ul>
            <li><Link href="/programs">Speaking</Link></li>
            <li><Link href="/programs">Leadership Workshops</Link></li>
            <li><Link href="/programs">1:1 Coaching</Link></li>
          </ul>
        </div>
        <div className="ft-col">
          <h5>Company</h5>
          <ul>
            <li><Link href="/about">About Anikesh</Link></li>
            <li><Link href="/testimonials">Reviews</Link></li>
            <li><Link href="/blog">Insights</Link></li>
          </ul>
        </div>
        <div className="ft-col">
          <h5>Connect</h5>
          <ul>
            <li><Link href="/contact">Book a Call</Link></li>
            {settings.linkedIn.startsWith('http') && <li><a href={settings.linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
            {settings.instagram.startsWith('http') && <li><a href={settings.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>}
            <li><a href={`mailto:${settings.email}`}>{settings.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="ft-bottom">
        <p>{settings.copyright} · {settings.website}</p>
        <p>{settings.location}</p>
      </div>
    </footer>
  )
}
