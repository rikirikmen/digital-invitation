import { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { db } from '../lib/supabase'
import './Invitation.css'

export default function Invitation() {
  const { slug } = useParams()
  const [invitation, setInvitation] = useState(null)
  const [guestData, setGuestData] = useState({ name: 'Honored Guest', event: 'both' })
  const [isOpened, setIsOpened] = useState(false)
  const [loading, setLoading] = useState(true)
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [rsvpForm, setRsvpForm] = useState({ name: '', attending: '', events: [], guests: 1, message: '' })
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false)
  const [wishForm, setWishForm] = useState({ name: '', message: '' })
  const [wishes, setWishes] = useState([])
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const audioRef = useRef(null)

  const galleryImages = [
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=600&h=800&fit=crop'
  ]

  useEffect(() => {
    // Parse URL parameters for guest data
    const params = new URLSearchParams(window.location.search)
    const code = params.get('code')
    if (code) {
      try {
        const decoded = decodeInvitation(code)
        if (decoded) {
          setGuestData({ name: decoded.name || 'Honored Guest', event: decoded.event || 'both' })
        }
      } catch (e) {
        console.warn('Invalid invitation code')
      }
    } else {
      const name = params.get('to') || params.get('guest')
      if (name) {
        setGuestData(prev => ({ ...prev, name: name.replace(/[-_+]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) }))
      }
      const event = params.get('event')
      if (event) {
        setGuestData(prev => ({ ...prev, event: event.toLowerCase().trim() }))
      }
    }

    // Load invitation
    loadInvitation()
  }, [slug])

  useEffect(() => {
    if (invitation?.wedding_date) {
      const timer = setInterval(() => updateCountdown(), 1000)
      return () => clearInterval(timer)
    }
  }, [invitation])

  function decodeInvitation(code) {
    try {
      if (code && code.startsWith('INV-')) {
        const encoded = code.replace('INV-', '')
        const str = decodeURIComponent(escape(atob(encoded)))
        const [name, event] = str.split('|')
        return { name, event }
      }
    } catch (e) {
      console.warn('Invalid invitation code format')
    }
    return null
  }

  async function loadInvitation() {
    try {
      const data = await db.getInvitationBySlug(slug)
      setInvitation(data)
      
      // Load wishes
      const wishesData = await db.getWishes(data.id)
      setWishes(wishesData || [])
    } catch (error) {
      console.error('Error loading invitation:', error)
    } finally {
      setLoading(false)
    }
  }

  function updateCountdown() {
    if (!invitation?.wedding_date) return
    const target = new Date(invitation.wedding_date).getTime()
    const now = new Date().getTime()
    const diff = target - now

    if (diff > 0) {
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      })
    }
  }

  function openInvitation() {
    setIsOpened(true)
    document.body.style.overflow = 'auto'
    if (audioRef.current) {
      audioRef.current.volume = 0.4
      audioRef.current.play().catch(() => {})
    }
  }

  async function handleRsvpSubmit(e) {
    e.preventDefault()
    if (!invitation) return

    try {
      await db.addRsvpResponse(invitation.id, {
        guest_name: rsvpForm.name,
        attending: rsvpForm.attending === 'yes',
        events: rsvpForm.events,
        guest_count: rsvpForm.guests,
        message: rsvpForm.message
      })
      setRsvpSubmitted(true)
    } catch (error) {
      console.error('Error submitting RSVP:', error)
    }
  }

  async function handleWishSubmit(e) {
    e.preventDefault()
    if (!invitation) return

    try {
      const wish = await db.addWish(invitation.id, {
        guest_name: wishForm.name,
        message: wishForm.message
      })
      setWishes([wish, ...wishes])
      setWishForm({ name: '', message: '' })
    } catch (error) {
      console.error('Error submitting wish:', error)
    }
  }

  if (loading) {
    return (
      <div className="invitation-loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (!invitation) {
    return (
      <div className="invitation-error">
        <h1>Invitation Not Found</h1>
        <p>This invitation may not exist or has been removed.</p>
      </div>
    )
  }

  const weddingDate = invitation.wedding_date ? new Date(invitation.wedding_date) : new Date('2026-08-24')
  const formattedDate = weddingDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <div className="invitation">
      {/* Cover */}
      {!isOpened && (
        <div className="cover">
          <div className="cover__overlay"></div>
          <div className="cover__particles" id="coverParticles"></div>
          <div className="cover__content">
            <div className="cover__ornament cover__ornament--top">
              <svg viewBox="0 0 200 60" fill="none">
                <path d="M100 55 C60 55 20 40 5 10" stroke="currentColor" strokeWidth="1" fill="none" />
                <path d="M100 55 C140 55 180 40 195 10" stroke="currentColor" strokeWidth="1" fill="none" />
                <circle cx="100" cy="55" r="3" fill="currentColor" />
              </svg>
            </div>

            <p className="cover__label">The Wedding of</p>
            <h1 className="cover__names">
              <span className="cover__name">{invitation.groom_name || 'Romeo'}</span>
              <span className="cover__ampersand">&</span>
              <span className="cover__name">{invitation.bride_name || 'Juliet'}</span>
            </h1>

            <div className="cover__guest">
              <p className="cover__guest-label">Dear,</p>
              <p className="cover__guest-name">{guestData.name}</p>
            </div>

            <button className="cover__btn" onClick={openInvitation}>
              <span className="cover__btn-icon">✉</span>
              Open Invitation
            </button>

            <div className="cover__ornament cover__ornament--bottom">
              <svg viewBox="0 0 200 60" fill="none">
                <path d="M100 5 C60 5 20 20 5 50" stroke="currentColor" strokeWidth="1" fill="none" />
                <path d="M100 5 C140 5 180 20 195 50" stroke="currentColor" strokeWidth="1" fill="none" />
                <circle cx="100" cy="5" r="3" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Music Player */}
      <button className="music-toggle" style={{ display: isOpened ? 'flex' : 'none' }}>
        <div className="music-toggle__disc spinning">
          <span className="music-toggle__note">♪</span>
        </div>
      </button>
      <audio ref={audioRef} loop preload="auto">
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>

      {/* Main Content */}
      <main className="main-content" style={{ display: isOpened ? 'block' : 'none' }}>
        {/* Quote */}
        <section className="section section--quote">
          <div className="container">
            <div className="decorative-line"></div>
            <blockquote className="quote reveal">
              <p className="quote__text">"{invitation.quote_text || 'Love is composed of a single soul inhabiting two bodies.'}"</p>
              <cite className="quote__author">— {invitation.quote_author || 'Aristotle'}</cite>
            </blockquote>
            <div className="decorative-line"></div>
          </div>
        </section>

        {/* Couple */}
        <section className="section section--couple">
          <div className="container">
            <h2 className="section__title reveal">
              <span className="section__title-script">The Groom & The Bride</span>
            </h2>

            <div className="couple">
              <div className="couple__person reveal">
                <div className="couple__photo-wrapper">
                  <div className="couple__photo" style={{ backgroundImage: `url('${invitation.groom_photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face'}')` }}></div>
                  <div className="couple__photo-frame"></div>
                </div>
                <h3 className="couple__name">{invitation.groom_name || 'Romeo Montague'}</h3>
              </div>

              <div className="couple__divider reveal">
                <span className="couple__divider-text">&</span>
              </div>

              <div className="couple__person reveal">
                <div className="couple__photo-wrapper">
                  <div className="couple__photo" style={{ backgroundImage: `url('${invitation.bride_photo || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop&crop=face'}')` }}></div>
                  <div className="couple__photo-frame"></div>
                </div>
                <h3 className="couple__name">{invitation.bride_name || 'Juliet Capulet'}</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Countdown */}
        <section className="section section--countdown">
          <div className="container">
            <h2 className="section__title reveal">
              <span className="section__title-script">Save The Date</span>
            </h2>
            <p className="countdown__date reveal">{formattedDate}</p>
            <div className="countdown reveal">
              <div className="countdown__item">
                <span className="countdown__number">{String(countdown.days).padStart(2, '0')}</span>
                <span className="countdown__label">Days</span>
              </div>
              <div className="countdown__separator">:</div>
              <div className="countdown__item">
                <span className="countdown__number">{String(countdown.hours).padStart(2, '0')}</span>
                <span className="countdown__label">Hours</span>
              </div>
              <div className="countdown__separator">:</div>
              <div className="countdown__item">
                <span className="countdown__number">{String(countdown.minutes).padStart(2, '0')}</span>
                <span className="countdown__label">Minutes</span>
              </div>
              <div className="countdown__separator">:</div>
              <div className="countdown__item">
                <span className="countdown__number">{String(countdown.seconds).padStart(2, '0')}</span>
                <span className="countdown__label">Seconds</span>
              </div>
            </div>
          </div>
        </section>

        {/* Events */}
        <section className="section section--events">
          <div className="container">
            <h2 className="section__title reveal">
              <span className="section__title-script">Wedding Events</span>
            </h2>

            <div className="events">
              <div className="event-card reveal">
                <div className="event-card__icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </div>
                <h3 className="event-card__title">Akad Nikah / Holy Matrimony</h3>
                <div className="event-card__divider"></div>
                <p className="event-card__detail">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {formattedDate}
                </p>
                <p className="event-card__detail">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  10:00 AM — 11:00 AM
                </p>
                <p className="event-card__detail">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {invitation.venue_name || 'Gereja St. Maria'}
                </p>
                <p className="event-card__address">{invitation.venue_address || 'Jl. Gereja No. 123, Jakarta Pusat'}</p>
                <div className="event-card__actions">
                  {invitation.venue_maps_url && (
                    <a href={invitation.venue_maps_url} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      Open Maps
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="section section--gallery">
          <div className="container">
            <h2 className="section__title reveal">
              <span className="section__title-script">Our Gallery</span>
            </h2>

            <div className="gallery reveal">
              {galleryImages.map((img, index) => (
                <div key={index} className={`gallery__item ${index === 1 || index === 5 ? 'gallery__item--tall' : ''} ${index === 3 ? 'gallery__item--wide' : ''}`} onClick={() => { setLightboxIndex(index); setLightboxOpen(true); }}>
                  <img src={img} alt={`Couple Photo ${index + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {lightboxOpen && (
          <div className="lightbox lightbox--active" onClick={() => setLightboxOpen(false)}>
            <button className="lightbox__close" onClick={() => setLightboxOpen(false)}>&times;</button>
            <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length) }}>&#10094;</button>
            <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % galleryImages.length) }}>&#10095;</button>
            <img className="lightbox__img" src={galleryImages[lightboxIndex]} alt="Gallery" onClick={e => e.stopPropagation()} />
          </div>
        )}

        {/* RSVP */}
        <section className="section section--rsvp">
          <div className="container">
            <h2 className="section__title reveal">
              <span className="section__title-script">RSVP</span>
            </h2>
            <p className="section__subtitle reveal">Kindly confirm your attendance</p>

            {rsvpSubmitted ? (
              <div className="rsvp-success reveal">
                <div className="rsvp-success__icon">✓</div>
                <h3 className="rsvp-success__title">Thank You!</h3>
                <p className="rsvp-success__text">Your RSVP has been recorded. We look forward to celebrating with you!</p>
              </div>
            ) : (
              <form className="rsvp-form reveal" onSubmit={handleRsvpSubmit}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-input" placeholder="Enter your full name" value={rsvpForm.name} onChange={e => setRsvpForm({ ...rsvpForm, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Will you attend?</label>
                  <div className="form-radio-group">
                    <label className="form-radio">
                      <input type="radio" name="attendance" value="yes" onChange={e => setRsvpForm({ ...rsvpForm, attending: e.target.value })} required />
                      <span className="form-radio__check"></span>
                      <span>Joyfully Accept</span>
                    </label>
                    <label className="form-radio">
                      <input type="radio" name="attendance" value="no" onChange={e => setRsvpForm({ ...rsvpForm, attending: e.target.value })} />
                      <span className="form-radio__check"></span>
                      <span>Regretfully Decline</span>
                    </label>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Number of Guests</label>
                  <select className="form-input" value={rsvpForm.guests} onChange={e => setRsvpForm({ ...rsvpForm, guests: parseInt(e.target.value) })}>
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                    <option value="5">5 People</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Message (Optional)</label>
                  <textarea className="form-input form-input--textarea" placeholder="Send your wishes to the couple..." rows={3} value={rsvpForm.message} onChange={e => setRsvpForm({ ...rsvpForm, message: e.target.value })}></textarea>
                </div>
                <button type="submit" className="btn btn--primary btn--full">Send RSVP</button>
              </form>
            )}
          </div>
        </section>

        {/* Wishes */}
        <section className="section section--wishes">
          <div className="container">
            <h2 className="section__title reveal">
              <span className="section__title-script">Wedding Wishes</span>
            </h2>
            <p className="section__subtitle reveal">Leave your heartfelt wishes for the couple</p>

            <form className="wish-form reveal" onSubmit={handleWishSubmit}>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input type="text" className="form-input" placeholder="Enter your name" value={wishForm.name} onChange={e => setWishForm({ ...wishForm, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Your Wishes</label>
                <textarea className="form-input form-input--textarea" placeholder="Write your beautiful wishes here..." rows={4} value={wishForm.message} onChange={e => setWishForm({ ...wishForm, message: e.target.value })} required></textarea>
              </div>
              <button type="submit" className="btn btn--primary btn--full">Send Wishes</button>
            </form>

            <div className="wishes-list">
              {wishes.map(wish => (
                <div key={wish.id} className="wish-card reveal">
                  <h4 className="wish-card__name">{wish.guest_name}</h4>
                  <p className="wish-card__message">{wish.message}</p>
                  <span className="wish-card__date">{new Date(wish.created_at).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
