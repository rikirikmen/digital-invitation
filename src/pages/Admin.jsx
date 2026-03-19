import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../App'
import { auth, db } from '../lib/supabase'
import './Admin.css'

const GUEST_GROUPS = [
  { id: 'family', label: 'Family', color: '#9CAF88' },
  { id: 'friends', label: 'Friends', color: '#C9A96E' },
  { id: 'office', label: 'Office', color: '#667eea' },
  { id: 'vendor', label: 'Vendor', color: '#f472b6' },
  { id: 'other', label: 'Other', color: '#94a3b8' }
]

const SESSION_OPTIONS = [
  { id: 'akad', label: 'Akad Nikah' },
  { id: 'reception', label: 'Resepsi' },
  { id: 'sangjit', label: 'Sangjit' },
  { id: 'party', label: 'After Party' }
]

export default function Admin() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [invitation, setInvitation] = useState(null)
  const [guests, setGuests] = useState([])
  const [rsvps, setRsvps] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('guests')
  const [showAddGuest, setShowAddGuest] = useState(false)
  const [showBulkImport, setShowBulkImport] = useState(false)
  const [showLinkGenerator, setShowLinkGenerator] = useState(false)
  const [filter, setFilter] = useState({ group: '', status: '', search: '' })
  const [selectedGuests, setSelectedGuests] = useState([])
  const [copiedLink, setCopiedLink] = useState('')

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
      const [invData, guestsData, rsvpData] = await Promise.all([
        db.getInvitation(id),
        db.getGuests(id),
        db.getRsvpResponses(id)
      ])
      setInvitation(invData)
      setGuests(guestsData || [])
      setRsvps(rsvpData || [])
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

  async function handleAddGuest(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    
    // Get selected sessions
    const sessions = []
    SESSION_OPTIONS.forEach(session => {
      if (formData.get(`session_${session.id}`)) {
        sessions.push(session.id)
      }
    })

    try {
      await db.addGuest(id, {
        name: formData.get('name'),
        greeting_name: formData.get('greetingName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        group: formData.get('group'),
        max_pax: parseInt(formData.get('maxPax')) || 1,
        allowed_sessions: sessions.length > 0 ? sessions : ['reception'],
        rsvp_status: 'pending'
      })
      setShowAddGuest(false)
      loadInvitationData()
    } catch (error) {
      console.error('Error adding guest:', error)
    }
  }

  async function handleBulkImport(e) {
    e.preventDefault()
    const file = e.target.bulkFile.files[0]
    if (!file) return

    try {
      const text = await file.text()
      const lines = text.split('\n').filter(line => line.trim())
      const guests = []

      // Skip header row if present
      const startIndex = lines[0].toLowerCase().includes('name') ? 1 : 0
      
      for (let i = startIndex; i < lines.length; i++) {
        const [name, email, phone, group, maxPax] = lines[i].split(',').map(s => s?.trim() || '')
        if (name) {
          guests.push({
            name,
            email,
            phone,
            group: group || 'other',
            max_pax: parseInt(maxPax) || 1,
            allowed_sessions: ['reception'],
            rsvp_status: 'pending'
          })
        }
      }

      await db.bulkAddGuests(id, guests)
      setShowBulkImport(false)
      loadInvitationData()
    } catch (error) {
      console.error('Error importing guests:', error)
    }
  }

  async function handleDeleteGuest(guestId) {
    if (!confirm('Are you sure you want to delete this guest?')) return
    
    try {
      await db.deleteGuest(guestId)
      loadInvitationData()
    } catch (error) {
      console.error('Error deleting guest:', error)
    }
  }

  async function handleDeleteSelected() {
    if (!confirm(`Are you sure you want to delete ${selectedGuests.length} guests?`)) return
    
    try {
      for (const guestId of selectedGuests) {
        await db.deleteGuest(guestId)
      }
      setSelectedGuests([])
      loadInvitationData()
    } catch (error) {
      console.error('Error deleting guests:', error)
    }
  }

  function generateGuestLink(guest) {
    return `${window.location.origin}/invitation/${invitation.slug}?t=${guest.unique_code}`
  }

  function generatePublicLink() {
    return `${window.location.origin}/invitation/${invitation.slug}`
  }

  async function copyLink(link) {
    try {
      await navigator.clipboard.writeText(link)
      setCopiedLink(link)
      setTimeout(() => setCopiedLink(''), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  function sendWhatsApp(guest) {
    const link = generateGuestLink(guest)
    const message = `Kepada Yth. ${guest.greeting_name || guest.name},\n\nDengan hormat,\nKami mengundang Anda untuk hadir di pernikahan kami.\n\nSilakan klik tautan berikut untuk melihat undangan:\n${link}\n\nHormat kami,\n${invitation.groom_name} & ${invitation.bride_name}`
    
    const phone = guest.phone?.replace(/[^0-9]/g, '')
    if (phone) {
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank')
    }
  }

  function getStatusBadge(status) {
    const badges = {
      pending: { label: 'Pending', class: 'badge--gold' },
      yes: { label: 'Confirmed', class: 'badge--green' },
      no: { label: 'Declined', class: 'badge--red' }
    }
    return badges[status] || badges.pending
  }

  function getGroupBadge(group) {
    const groupData = GUEST_GROUPS.find(g => g.id === group)
    return groupData || GUEST_GROUPS[4]
  }

  // Filter guests
  const filteredGuests = guests.filter(guest => {
    if (filter.group && guest.group !== filter.group) return false
    if (filter.status && guest.rsvp_status !== filter.status) return false
    if (filter.search) {
      const search = filter.search.toLowerCase()
      if (!guest.name?.toLowerCase().includes(search) && 
          !guest.greeting_name?.toLowerCase().includes(search) &&
          !guest.phone?.includes(search)) return false
    }
    return true
  })

  const stats = {
    total: guests.length,
    attending: guests.filter(g => g.rsvp_status === 'yes').length,
    notAttending: guests.filter(g => g.rsvp_status === 'no').length,
    pending: guests.filter(g => !g.rsvp_status || g.rsvp_status === 'pending').length
  }

  if (loading) {
    return (
      <div className="admin-page">
        <div className="loading visible">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-page">
      <header className="top-bar">
        <div className="top-bar__text">
          <div className="top-bar__eyebrow">Guest Management</div>
          <h1 className="top-bar__title">
            {invitation?.groom_name} & {invitation?.bride_name}
          </h1>
        </div>
        <div className="top-bar__actions">
          <Link to="/dashboard" className="btn btn--outline">← Back</Link>
          <button onClick={() => setShowLinkGenerator(true)} className="btn btn--outline">
            🔗 Get Links
          </button>
          <Link to={`/invitation/${invitation?.slug}`} target="_blank" className="btn btn--gold">
            View Live
          </Link>
          <button className="btn btn--danger" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="container">
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-card__value">{stats.total}</div>
            <div className="stat-card__label">Total Guests</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__value stat-card__value--green">{stats.attending}</div>
            <div className="stat-card__label">Confirmed</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__value stat-card__value--red">{stats.notAttending}</div>
            <div className="stat-card__label">Declined</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__value stat-card__value--gold">{stats.pending}</div>
            <div className="stat-card__label">Pending</div>
          </div>
        </section>

        <div className="admin-tabs">
          <button 
            className={`admin-tab ${activeTab === 'guests' ? 'admin-tab--active' : ''}`}
            onClick={() => setActiveTab('guests')}
          >
            👥 Guests
          </button>
          <button 
            className={`admin-tab ${activeTab === 'rsvp' ? 'admin-tab--active' : ''}`}
            onClick={() => setActiveTab('rsvp')}
          >
            📝 RSVP Responses
          </button>
        </div>

        {activeTab === 'guests' && (
          <div className="guests-section">
            {/* Toolbar */}
            <div className="guests-toolbar">
              <div className="guests-toolbar__filters">
                <input 
                  type="text" 
                  placeholder="Search guests..."
                  className="guests-search"
                  value={filter.search}
                  onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                />
                <select 
                  value={filter.group}
                  onChange={(e) => setFilter({ ...filter, group: e.target.value })}
                  className="guests-select"
                >
                  <option value="">All Groups</option>
                  {GUEST_GROUPS.map(g => (
                    <option key={g.id} value={g.id}>{g.label}</option>
                  ))}
                </select>
                <select 
                  value={filter.status}
                  onChange={(e) => setFilter({ ...filter, status: e.target.value })}
                  className="guests-select"
                >
                  <option value="">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="yes">Confirmed</option>
                  <option value="no">Declined</option>
                </select>
              </div>
              <div className="guests-toolbar__actions">
                {selectedGuests.length > 0 && (
                  <button onClick={handleDeleteSelected} className="btn btn--danger btn--sm">
                    Delete ({selectedGuests.length})
                  </button>
                )}
                <button onClick={() => setShowBulkImport(true)} className="btn btn--outline btn--sm">
                  📥 Import CSV
                </button>
                <button onClick={() => setShowAddGuest(true)} className="btn btn--primary btn--sm">
                  + Add Guest
                </button>
              </div>
            </div>

            {/* Guests Table */}
            {filteredGuests.length === 0 ? (
              <div className="empty-state">
                <p>No guests found</p>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>
                      <input 
                        type="checkbox"
                        checked={selectedGuests.length === filteredGuests.length && filteredGuests.length > 0}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedGuests(filteredGuests.map(g => g.id))
                          } else {
                            setSelectedGuests([])
                          }
                        }}
                      />
                    </th>
                    <th>Name</th>
                    <th>Greeting</th>
                    <th>Phone</th>
                    <th>Group</th>
                    <th>Sessions</th>
                    <th>Pax</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredGuests.map(guest => (
                    <tr key={guest.id}>
                      <td>
                        <input 
                          type="checkbox"
                          checked={selectedGuests.includes(guest.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedGuests([...selectedGuests, guest.id])
                            } else {
                              setSelectedGuests(selectedGuests.filter(id => id !== guest.id))
                            }
                          }}
                        />
                      </td>
                      <td>{guest.name}</td>
                      <td>{guest.greeting_name || '-'}</td>
                      <td>{guest.phone || '-'}</td>
                      <td>
                        <span 
                          className="group-badge"
                          style={{ background: getGroupBadge(guest.group).color }}
                        >
                          {getGroupBadge(guest.group).label}
                        </span>
                      </td>
                      <td>{guest.allowed_sessions?.join(', ') || 'reception'}</td>
                      <td>1 / {guest.max_pax || 1}</td>
                      <td>
                        <span className={`badge ${getStatusBadge(guest.rsvp_status).class}`}>
                          {getStatusBadge(guest.rsvp_status).label}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            onClick={() => sendWhatsApp(guest)}
                            className="btn btn--sm btn--whatsapp"
                            title="Send via WhatsApp"
                          >
                            💬
                          </button>
                          <button 
                            onClick={() => copyLink(generateGuestLink(guest))}
                            className="btn btn--sm btn--outline"
                            title="Copy Link"
                          >
                            🔗
                          </button>
                          <button 
                            onClick={() => handleDeleteGuest(guest.id)}
                            className="btn btn--sm btn--danger"
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'rsvp' && (
          <div className="rsvp-section">
            {rsvps.length === 0 ? (
              <div className="empty-state">
                <p>No RSVPs yet</p>
              </div>
            ) : (
              <div className="rsvp-cards">
                {rsvps.map(rsvp => (
                  <div key={rsvp.id} className="rsvp-card">
                    <div className="rsvp-card__header">
                      <h3>{rsvp.guest_name}</h3>
                      <span className={`badge ${rsvp.attending ? 'badge--green' : 'badge--red'}`}>
                        {rsvp.attending ? 'Attending' : 'Not Attending'}
                      </span>
                    </div>
                    <div className="rsvp-card__body">
                      {rsvp.events && <p><strong>Events:</strong> {rsvp.events.join(', ')}</p>}
                      {rsvp.guest_count && <p><strong>Guests:</strong> {rsvp.guest_count}</p>}
                      {rsvp.message && <p><strong>Message:</strong> {rsvp.message}</p>}
                    </div>
                    <div className="rsvp-card__footer">
                      {new Date(rsvp.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Add Guest Modal */}
      {showAddGuest && (
        <div className="modal-overlay" onClick={() => setShowAddGuest(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Add New Guest</h2>
            <form onSubmit={handleAddGuest}>
              <div className="form-group">
                <label className="form-label">Guest Name *</label>
                <input type="text" name="name" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">Greeting Name</label>
                <input type="text" name="greetingName" className="form-input" placeholder="e.g., Bapak John" />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">WhatsApp Number</label>
                  <input type="tel" name="phone" className="form-input" placeholder="6281234567890" />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" name="email" className="form-input" />
                </div>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Group</label>
                  <select name="group" className="form-input">
                    {GUEST_GROUPS.map(g => (
                      <option key={g.id} value={g.id}>{g.label}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Max Guests</label>
                  <input type="number" name="maxPax" className="form-input" defaultValue="1" min="1" max="10" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Allowed Sessions</label>
                <div className="checkbox-group">
                  {SESSION_OPTIONS.map(session => (
                    <label key={session.id} className="checkbox-label">
                      <input type="checkbox" name={`session_${session.id}`} defaultValue={session.id} />
                      {session.label}
                    </label>
                  ))}
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn--outline" onClick={() => setShowAddGuest(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary">
                  Add Guest
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bulk Import Modal */}
      {showBulkImport && (
        <div className="modal-overlay" onClick={() => setShowBulkImport(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Import Guests from CSV</h2>
            <p className="modal-desc">Upload a CSV file with columns: name, email, phone, group, max_pax</p>
            <form onSubmit={handleBulkImport}>
              <div className="form-group">
                <label className="form-label">CSV File</label>
                <input type="file" name="bulkFile" className="form-input" accept=".csv" required />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn--outline" onClick={() => setShowBulkImport(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary">
                  Import Guests
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Link Generator Modal */}
      {showLinkGenerator && (
        <div className="modal-overlay" onClick={() => setShowLinkGenerator(false)}>
          <div className="modal modal--lg" onClick={e => e.stopPropagation()}>
            <h2>Invitation Links</h2>
            
            <div className="link-section">
              <h3>Public Link (No Token)</h3>
              <p className="link-desc">Share this link without personalization. Guests will need to enter their name.</p>
              <div className="link-box">
                <input type="text" readOnly value={generatePublicLink()} className="form-input" />
                <button 
                  onClick={() => copyLink(generatePublicLink())}
                  className="btn btn--primary"
                >
                  {copiedLink === generatePublicLink() ? '✓ Copied!' : 'Copy'}
                </button>
              </div>
              <a href={generatePublicLink()} target="_blank" className="btn btn--outline btn--sm">
                Open Link ↗
              </a>
            </div>

            <div className="link-section">
              <h3>Personalized Links</h3>
              <p className="link-desc">Individual links for each guest (already in the table above)</p>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn btn--outline" onClick={() => setShowLinkGenerator(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
