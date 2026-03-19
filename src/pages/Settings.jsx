import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../App'
import { auth, db } from '../lib/supabase'
import './Settings.css'

const EVENT_TYPES = [
  { id: 'akad', label: 'Akad Nikah', defaultTime: '09:00' },
  { id: 'reception', label: 'Resepsi', defaultTime: '11:00' },
  { id: 'sangjit', label: 'Sangjit', defaultTime: '18:00' },
  { id: 'party', label: 'After Party', defaultTime: '20:00' }
]

const TIMEZONES = [
  { value: 'Asia/Jakarta', label: 'WIB (Jakarta)' },
  { value: 'Asia/Ujung_Pandang', label: 'WITA (Sulawesi)' },
  { value: 'Asia/Jayapura', label: 'WIT (Papua)' }
]

export default function Settings() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [invitation, setInvitation] = useState(null)
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [activeTab, setActiveTab] = useState('couple')

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    if (id) {
      loadInvitationData()
    }
  }, [user, id])

  async function loadInvitationData() {
    try {
      const data = await db.getInvitation(id)
      setInvitation(data)
      
      // Load events if any
      try {
        const eventsData = await db.getEvents(id)
        setEvents(eventsData || [])
      } catch (e) {
        setEvents([])
      }
    } catch (error) {
      console.error('Error loading invitation:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleLogout() {
    await auth.signOut()
    navigate('/login')
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const formData = new FormData(e.target)
      
      // Parse events from form
      const formEvents = []
      EVENT_TYPES.forEach(type => {
        const eventDate = formData.get(`event_${type.id}_date`)
        const eventTime = formData.get(`event_${type.id}_time`)
        const eventVenue = formData.get(`event_${type.id}_venue`)
        const eventAddress = formData.get(`event_${type.id}_address`)
        const eventMaps = formData.get(`event_${type.id}_maps`)
        
        if (eventDate || eventVenue) {
          formEvents.push({
            event_type: type.id,
            title: type.label,
            date: eventDate,
            time: eventTime,
            venue: eventVenue,
            address: eventAddress,
            maps_url: eventMaps,
            sort_order: EVENT_TYPES.indexOf(type)
          })
        }
      })

      // Update invitation
      await db.updateInvitation(id, {
        // Couple details
        groom_name: formData.get('groomName'),
        groom_full_name: formData.get('groomFullName'),
        groom_father: formData.get('groomFather'),
        groom_mother: formData.get('groomMother'),
        
        bride_name: formData.get('brideName'),
        bride_full_name: formData.get('brideFullName'),
        bride_father: formData.get('brideFather'),
        bride_mother: formData.get('brideMother'),
        
        couple_nickname: formData.get('coupleNickname'),
        hashtag: formData.get('hashtag'),
        
        // Wedding details
        wedding_date: formData.get('mainWeddingDate'),
        timezone: formData.get('timezone'),
        
        // Photos
        groom_photo: formData.get('groomPhoto'),
        bride_photo: formData.get('bridePhoto'),
        
        // Quote
        quote_text: formData.get('quoteText'),
        quote_author: formData.get('quoteAuthor'),
        
        // Greeting
        greeting_text: formData.get('greetingText'),
        
        // Story
        story_text: formData.get('storyText'),
        
        // Bank info
        bank_name: formData.get('bankName'),
        bank_account: formData.get('bankAccount'),
        bank_holder: formData.get('bankHolder'),
        bank_qr_url: formData.get('bankQrUrl')
      })

      // Save events
      // First delete existing events and create new ones
      for (const event of formEvents) {
        await db.createEvent(id, event)
      }

      setMessage('Settings saved successfully!')
      loadInvitationData()
    } catch (error) {
      console.error('Error saving settings:', error)
      setMessage('Error saving settings: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="settings-page">
        <div className="loading visible">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'couple', label: '👰 Couple', icon: '💒' },
    { id: 'events', label: '📅 Events', icon: '🎉' },
    { id: 'media', label: '📸 Media', icon: '📷' },
    { id: 'greeting', label: '💌 Greeting', icon: '✉️' },
    { id: 'story', label: '❤️ Story', icon: '📖' },
    { id: 'gift', label: '🎁 Gift', icon: '🎁' }
  ]

  return (
    <div className="settings-page">
      <header className="top-bar">
        <div className="top-bar__text">
          <div className="top-bar__eyebrow">Edit Invitation</div>
          <h1 className="top-bar__title">
            {invitation?.couple_nickname || invitation?.groom_name + ' & ' + invitation?.bride_name}
          </h1>
        </div>
        <div className="top-bar__actions">
          <Link to="/dashboard" className="btn btn--outline">← Back to Dashboard</Link>
          <Link to={`/admin/${id}`} className="btn btn--gold">Manage Guests</Link>
          <Link to={`/invitation/${invitation?.slug}`} target="_blank" className="btn btn--outline">Preview</Link>
          <button className="btn btn--danger" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      {/* Tabs */}
      <div className="settings-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`settings-tab ${activeTab === tab.id ? 'settings-tab--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="settings-tab__icon">{tab.icon}</span>
            <span className="settings-tab__label">{tab.label}</span>
          </button>
        ))}
      </div>

      <main className="container">
        {message && (
          <div className={`alert ${message.includes('Error') ? 'alert--error' : 'alert--success'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSave} className="settings-form">
          {/* Couple Information Tab */}
          {activeTab === 'couple' && (
            <div className="settings-tab-content">
              <section className="settings-section">
                <h2>Couple Details</h2>
                <p className="settings-section-desc">Basic information about the couple</p>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Couple Nickname</label>
                    <input type="text" name="coupleNickname" className="form-input" 
                      defaultValue={invitation?.couple_nickname} 
                      placeholder="Riki & Sari" />
                    <span className="form-hint">Short name displayed on invitation</span>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Wedding Hashtag</label>
                    <input type="text" name="hashtag" className="form-input" 
                      defaultValue={invitation?.hashtag} 
                      placeholder="#RikiSariWedding" />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Groom's Name (Short)</label>
                    <input type="text" name="groomName" className="form-input" 
                      defaultValue={invitation?.groom_name} required 
                      placeholder="Romeo" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Groom's Full Name</label>
                    <input type="text" name="groomFullName" className="form-input" 
                      defaultValue={invitation?.groom_full_name} 
                      placeholder="Romeo Montague" />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Bride's Name (Short)</label>
                    <input type="text" name="brideName" className="form-input" 
                      defaultValue={invitation?.bride_name} required 
                      placeholder="Juliet" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Bride's Full Name</label>
                    <input type="text" name="brideFullName" className="form-input" 
                      defaultValue={invitation?.bride_full_name} 
                      placeholder="Juliet Capulet" />
                  </div>
                </div>
              </section>

              <section className="settings-section">
                <h2>Parents / Hosts</h2>
                <p className="settings-section-desc">Information about the parents or hosts</p>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Groom's Father</label>
                    <input type="text" name="groomFather" className="form-input" 
                      defaultValue={invitation?.groom_father} 
                      placeholder="Bapak John Montague" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Groom's Mother</label>
                    <input type="text" name="groomMother" className="form-input" 
                      defaultValue={invitation?.groom_mother} 
                      placeholder="Ibu Victoria Montague" />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Bride's Father</label>
                    <input type="text" name="brideFather" className="form-input" 
                      defaultValue={invitation?.bride_father} 
                      placeholder="Bapak William Capulet" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Bride's Mother</label>
                    <input type="text" name="brideMother" className="form-input" 
                      defaultValue={invitation?.bride_mother} 
                      placeholder="Ibu Caroline Capulet" />
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* Events Tab */}
          {activeTab === 'events' && (
            <div className="settings-tab-content">
              <section className="settings-section">
                <h2>Wedding Date & Timezone</h2>
                <p className="settings-section-desc">Set your main wedding date and timezone</p>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Main Wedding Date</label>
                    <input type="date" name="mainWeddingDate" className="form-input" 
                      defaultValue={invitation?.wedding_date?.split('T')[0]} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Timezone</label>
                    <select name="timezone" className="form-input" 
                      defaultValue={invitation?.timezone || 'Asia/Jakarta'}>
                      {TIMEZONES.map(tz => (
                        <option key={tz.value} value={tz.value}>{tz.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </section>

              <section className="settings-section">
                <h2>Event Sessions</h2>
                <p className="settings-section-desc">Add details for each event session</p>
                
                {EVENT_TYPES.map(eventType => (
                  <div key={eventType.id} className="event-session-card">
                    <h3 className="event-session-title">{eventType.label}</h3>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Date</label>
                        <input 
                          type="date" 
                          name={`event_${eventType.id}_date`} 
                          className="form-input" 
                          defaultValue={events.find(e => e.event_type === eventType.id)?.date?.split('T')[0]}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Start Time</label>
                        <input 
                          type="time" 
                          name={`event_${eventType.id}_time`} 
                          className="form-input" 
                          defaultValue={events.find(e => e.event_type === eventType.id)?.time || eventType.defaultTime}
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Venue Name</label>
                      <input 
                        type="text" 
                        name={`event_${eventType.id}_venue`} 
                        className="form-input" 
                        placeholder="Grand Ballroom Hotel"
                        defaultValue={events.find(e => e.event_type === eventType.id)?.venue}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Venue Address</label>
                      <input 
                        type="text" 
                        name={`event_${eventType.id}_address`} 
                        className="form-input" 
                        placeholder="Jl. Sudirman No. 123, Jakarta Pusat"
                        defaultValue={events.find(e => e.event_type === eventType.id)?.address}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Google Maps Link</label>
                      <input 
                        type="url" 
                        name={`event_${eventType.id}_maps`} 
                        className="form-input" 
                        placeholder="https://maps.google.com/..."
                        defaultValue={events.find(e => e.event_type === eventType.id)?.maps_url}
                      />
                    </div>
                  </div>
                ))}
              </section>
            </div>
          )}

          {/* Media Tab */}
          {activeTab === 'media' && (
            <div className="settings-tab-content">
              <section className="settings-section">
                <h2>Couple Photos</h2>
                <p className="settings-section-desc">Add photos of the couple</p>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Groom's Photo URL</label>
                    <input type="url" name="groomPhoto" className="form-input" 
                      defaultValue={invitation?.groom_photo} 
                      placeholder="https://example.com/groom.jpg" />
                    <span className="form-hint">Recommended size: 400x500px</span>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Bride's Photo URL</label>
                    <input type="url" name="bridePhoto" className="form-input" 
                      defaultValue={invitation?.bride_photo} 
                      placeholder="https://example.com/bride.jpg" />
                    <span className="form-hint">Recommended size: 400x500px</span>
                  </div>
                </div>
              </section>

              <section className="settings-section">
                <h2>Quote</h2>
                <p className="settings-section-desc">Add a meaningful quote for your invitation</p>
                
                <div className="form-group">
                  <label className="form-label">Quote Text</label>
                  <textarea name="quoteText" className="form-input form-textarea" 
                    defaultValue={invitation?.quote_text} 
                    placeholder="Love is composed of a single soul inhabiting two bodies." 
                    rows={3} />
                </div>
                <div className="form-group">
                  <label className="form-label">Quote Author</label>
                  <input type="text" name="quoteAuthor" className="form-input" 
                    defaultValue={invitation?.quote_author} 
                    placeholder="Aristotle" />
                </div>
              </section>
            </div>
          )}

          {/* Greeting Tab */}
          {activeTab === 'greeting' && (
            <div className="settings-tab-content">
              <section className="settings-section">
                <h2>Greeting Message</h2>
                <p className="settings-section-desc">Customize the greeting message for your guests</p>
                
                <div className="form-group">
                  <label className="form-label">Greeting Text</label>
                  <textarea name="greetingText" className="form-input form-textarea" 
                    defaultValue={invitation?.greeting_text} 
                    placeholder="With joyful hearts, we invite you to share in our special day..." 
                    rows={5} />
                  <span className="form-hint">This will appear at the beginning of your invitation</span>
                </div>
              </section>
            </div>
          )}

          {/* Story Tab */}
          {activeTab === 'story' && (
            <div className="settings-tab-content">
              <section className="settings-section">
                <h2>Love Story</h2>
                <p className="settings-section-desc">Share your love story with your guests</p>
                
                <div className="form-group">
                  <label className="form-label">Our Story</label>
                  <textarea name="storyText" className="form-input form-textarea" 
                    defaultValue={invitation?.story_text} 
                    placeholder="We first met at a coffee shop in 2020... Our first date was... We knew we were meant to be when..." 
                    rows={8} />
                  <span className="form-hint">This section will appear as a timeline or story section in your invitation</span>
                </div>
              </section>
            </div>
          )}

          {/* Gift Tab */}
          {activeTab === 'gift' && (
            <div className="settings-tab-content">
              <section className="settings-section">
                <h2>Gift Information</h2>
                <p className="settings-section-desc">Add bank account details for gift contributions (optional)</p>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Bank Name</label>
                    <input type="text" name="bankName" className="form-input" 
                      defaultValue={invitation?.bank_name} 
                      placeholder="Bank Central Asia (BCA)" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Account Number</label>
                    <input type="text" name="bankAccount" className="form-input" 
                      defaultValue={invitation?.bank_account} 
                      placeholder="1234567890" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Account Holder Name</label>
                  <input type="text" name="bankHolder" className="form-input" 
                    defaultValue={invitation?.bank_holder} 
                    placeholder="Romeo Montague" />
                </div>
                
                <div className="form-group">
                  <label className="form-label">QR Code Image URL</label>
                  <input type="url" name="bankQrUrl" className="form-input" 
                    defaultValue={invitation?.bank_qr_url} 
                    placeholder="https://example.com/qr-code.jpg" />
                  <span className="form-hint">Optional: Add a QR code image for easy bank transfer</span>
                </div>
              </section>
            </div>
          )}

          <div className="form-actions">
            <Link to="/dashboard" className="btn btn--outline">Cancel</Link>
            <button type="submit" className="btn btn--primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save All Changes'}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}
