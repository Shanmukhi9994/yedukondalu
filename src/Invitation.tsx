import { useRef } from 'react'
import type { ReactNode } from 'react'
import {
  CalendarHeart,
  Clock,
  MapPin,
  Navigation,
  Phone,
  MessageCircle,
} from 'lucide-react'
import Reveal from './components/Reveal'
import Countdown from './components/Countdown'
import OrnamentDivider from './components/OrnamentDivider'
import MusicToggle from './components/MusicToggle'
import {
  MUHURTHAM_LABEL,
  MUHURTHAM_TIME_PLACEHOLDER,
  NAKSHATRAM,
  IMAGES,
  COUPLE,
  TEMPLE_VENUE,
  RECEPTION_CONFIG,
  RECEPTION_DIRECTIONS,
  CONTACTS,
  COMPLIMENTS_FROM,
  SACRED_TEXT,
} from './config'

function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`
  }

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  )
}

export default function Invitation() {
  return (
    <main className="invitation">
      {/* ---------- Step 2 + 3: Hero (16:9) with Telugu welcome & countdown on image ---------- */}
      <section className="hero" id="hero">
        <img
          src={IMAGES.heroImage1}
          alt="Wedding couple"
          className="hero__photo"
        />
        <div className="hero__scrim" />
        <div className="hero__overlay">
          <div className="hero__text">
            <p className="hero__sacred shimmer-text">{SACRED_TEXT}</p>
            <h2 className="hero__telugu">రేవు వారి పెళ్ళికి ఆహ్వానము</h2>
            <p className="hero__subtitle">Revu Family Wedding Invitation</p>
            <p className="hero__invite">
              Cordially invite you and your family to the auspicious wedding celebration.
            </p>
          </div>
          <div className="hero__countdown">
            <p className="hero__countdown-label">
              Counting Down To
              <span className="hero__countdown-date">{MUHURTHAM_LABEL}</span>
            </p>
            <Countdown />
          </div>
        </div>
      </section>

      <MusicToggle />

      <OrnamentDivider />

      {/* ---------- Step 4: Groom & Bride showcase ---------- */}
      <section className="section couple">
        <Reveal>
          <p className="eyebrow">The Happy Couple</p>
        </Reveal>

        <div className="couple__row">
          <Reveal className="couple__side">
            <div className="portrait portrait--groom">
              <img src={IMAGES.groomPhoto} alt="Groom" className="portrait__img" />
            </div>
            <h3 className="couple__name">Chi. Yedukondalu</h3>
            <p className="couple__parents">{COUPLE.groom.parents}</p>
            <p className="couple__place">{COUPLE.groom.place}</p>
          </Reveal>

          <Reveal delay={200} className="couple__heart-wrap">
            <span className="couple__heart" aria-hidden="true">
              ♥
            </span>
          </Reveal>

          <Reveal delay={350} className="couple__side">
            <div className="portrait portrait--bride">
              <img src={IMAGES.bridePhoto} alt="Bride" className="portrait__img" />
            </div>
            <h3 className="couple__name">Chi. La. Sou. Pavani</h3>
            <p className="couple__parents">{COUPLE.bride.parents}</p>
            <p className="couple__place">{COUPLE.bride.place}</p>
          </Reveal>
        </div>
      </section>

      <OrnamentDivider />

      {/* ---------- Step 5: Sumuhurtham / Annavaram Temple (image first) ---------- */}
      <section className="section" id="muhurtham">
        <Reveal>
          <p className="eyebrow">Sumuhurtham</p>
          <h3 className="section__title">Wedding Ceremony</h3>
        </Reveal>

        <Reveal delay={120}>
          <div className="photo-frame">
            <img
              src={IMAGES.annavaramTemple}
              alt="Sri Veera Venkata Satyanarayana Swamy Temple, Annavaram"
              className="photo-frame__img"
            />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <TiltCard>
            <div className="event-card event-card--muhurtham">
              <ul className="event-card__list">
                <li>
                  <CalendarHeart size={18} />
                  <span>{MUHURTHAM_LABEL}</span>
                </li>
                <li>
                  <Clock size={18} />
                  <span>
                    Muhurtham: {MUHURTHAM_TIME_PLACEHOLDER} <em>({NAKSHATRAM})</em>
                  </span>
                </li>
                <li>
                  <MapPin size={18} />
                  <span>{TEMPLE_VENUE.name}</span>
                </li>
              </ul>
            </div>
          </TiltCard>
        </Reveal>

        <Reveal delay={260}>
          <div className="map-wrap">
            <iframe
              title="Map to Sri Veera Venkata Satyanarayana Swamy Temple, Annavaram"
              src={TEMPLE_VENUE.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>

        <Reveal delay={320}>
          <a
            className="btn-shimmer"
            href={TEMPLE_VENUE.directions}
            target="_blank"
            rel="noreferrer"
          >
            <Navigation size={16} />
            <span className="btn-shimmer__text">Get Directions</span>
          </a>
        </Reveal>
      </section>

      <OrnamentDivider />

      {/* ---------- Step 6: Reception & Dinner (image first) ---------- */}
      <section className="section" id="reception">
        <Reveal>
          <p className="eyebrow">Join Us For</p>
          <h3 className="section__title">{RECEPTION_CONFIG.event}</h3>
        </Reveal>

        <Reveal delay={120}>
          <div className="photo-frame">
            <img
              src={IMAGES.receptionVenue}
              alt="Reception venue"
              className="photo-frame__img"
            />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <TiltCard>
            <div className="event-card event-card--reception">
              <ul className="event-card__list">
                <li>
                  <CalendarHeart size={18} />
                  <span>{RECEPTION_CONFIG.dateLabel}</span>
                </li>
                <li>
                  <Clock size={18} />
                  <span>{RECEPTION_CONFIG.vratamTime}</span>
                </li>
                <li>
                  <Clock size={18} />
                  <span>{RECEPTION_CONFIG.lunchTime}</span>
                </li>
                <li>
                  <Clock size={18} />
                  <span>{RECEPTION_CONFIG.dinnerTime}</span>
                </li>
                <li>
                  <MapPin size={18} />
                  <span>
                    {RECEPTION_CONFIG.venue} <em>({RECEPTION_CONFIG.address})</em>
                  </span>
                </li>
              </ul>
            </div>
          </TiltCard>
        </Reveal>

        <Reveal delay={260}>
          <a
            className="btn-shimmer"
            href={RECEPTION_DIRECTIONS}
            target="_blank"
            rel="noreferrer"
          >
            <Navigation size={16} />
            <span className="btn-shimmer__text">Get Directions</span>
          </a>
        </Reveal>
      </section>

      {/* ---------- Step 7: Compliments & contact footer ---------- */}
      <footer className="footer">
        <OrnamentDivider />
        <Reveal>
          <p className="footer__compliments">
            With Best Compliments From
            <strong>{COMPLIMENTS_FROM}</strong>
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="footer__contacts">
            {CONTACTS.map((c) => (
              <div key={c.tel} className="contact-pill">
                <a href={c.tel} className="contact-pill__link" aria-label={`Call ${c.label}`}>
                  <Phone size={16} />
                  {c.label}
                </a>
                <a
                  href={c.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-pill__whatsapp"
                  aria-label={`WhatsApp ${c.label}`}
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={200}>
          <p className="footer__telugu">శుభం ఆయురారోగ్య సంపద అభివృద్ధిరస్తు</p>
          <p className="footer__fine shimmer-text">{SACRED_TEXT}</p>
          <p className="footer__fine">Edited by risewithshannu, 9347639994</p>
        </Reveal>
      </footer>
    </main>
  )
}
