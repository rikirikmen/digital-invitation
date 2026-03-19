import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../App'
import { auth, db } from '../lib/supabase'
import './Dashboard.css'

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [invitations, setInvitations] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [copiedId, setCopiedId] = useState(null)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    loadInvitations()
  }, [user])

  async function loadInvitations() {
    try {
      const data = await db.getInvitations(user.id)
      
      // Load RSVP stats for each invitation
      const invitationsWithStats = await Promise.all(
        (data || []).map(async (invitation) => {
          try {
            const guests = await db.getGuests(invitation.id)
            const confirmed = guests?.filter(g => g.rsvp_status === 'yes').length || 0
            const declined = guests?.filter(g => g.rsvp_status === 'no').length || 0
            const pending = guests?.filter(g => !g.rsvp_status || g.rsvp_status === 'pending').length || 0
            const totalGuests = guests?.length || 0
            
            return {
              ...invitation,
              guestStats: { confirmed, declined, pending, total: totalGuests }
            }
          } catch (e) {
            return {
              ...invitation,
              guestStats: { confirmed: 0, declined: 0, pending: 0, total: 0 }
            }
          }
        })
      )
      
      setInvitations(invitationsWithStats)
    } catch (error) {
      console.error('Error loading invitations:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleLogout() {
    await auth.signOut()
    navigate('/login')
  }

  async function handleCreateInvitation(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    
    try {
      await db.createInvitation(user.id, {
        groom_name: formData.get('groomName'),
        bride_name: formData.get('brideName'),
        wedding_date: formData.get('weddingDate'),
        couple_nickname: formData.get('coupleNickname'),
        is_published: false,
        status: 'draft'
      })
      setShowCreateModal(false)
      loadInvitations()
    } catch (error) {
      console.error('Error creating invitation:', error)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this invitation?')) return
    
    try {
      await db.deleteInvitation(id)
      loadInvitations()
    } catch (error) {
      console.error('Error deleting invitation:', error)
    }
  }

  async function handleCopyUrl(slug, id) {
    const url = `${window.location.origin}/invitation/${slug}`
    try {
      await navigator.clipboard.writeText(url)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  async function handleTogglePublish(invitation) {
    try {
      await db.updateInvitation(invitation.id, { 
        is_published: !invitation.is_published 
      })
      loadInvitations()
    } catch (error) {
      console.error('Error updating invitation:', error)
    }
  }

  const stats = {
    total: invitations.length,
    published: invitations.filter(i => i.is_published).length,
    totalGuests: invitations.reduce((acc, inv) => acc + (inv.guestStats?.total || 0), 0),
    totalConfirmed: invitations.reduce((acc, inv) => acc + (inv.guestStats?.confirmed || 0), 0)
  }

  const getStatusBadge = (invitation) => {
    if (!invitation.is_published) {
      return <span className="badge badge--draft">Draft</span>
    }
    if (invitation.status === 'expired') {
      return <span className="badge badge--expired">Expired</span>
    }
    return <span className="badge badge--published">Published</span>
  }

  return (
    <div className="dashboard">
      <header className="header">
        <div className="header__left">
          <Link to="/" className="header__logo">💒</Link>
          <div>
            <div className="header__title">Dashboard</div>
            <div className="header__subtitle">Manage your wedding invitations</div>
          </div>
        </div>
        <div className="header__actions">
          <div className="user-info">
            <div className="user-info__avatar">👤</div>
            <div className="user-info__name">{user?.email}</div>
          </div>
          <button className="btn btn--danger" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </header>

      <main className="container">
        <section className="stats">
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--blue">📋</div>
            <div>
              <div className="stat-card__value">{stats.total}</div>
              <div className="stat-card__label">Total Invitations</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--green">✓</div>
            <div>
              <div className="stat-card__value">{stats.published}</div>
              <div className="stat-card__label">Published</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--gold">👥</div>
            <div>
              <div className="stat-card__value">{stats.totalGuests}</div>
              <div className="stat-card__label">Total Guests</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon stat-card__icon--green">✅</div>
            <div>
              <div className="stat-card__value">{stats.totalConfirmed}</div>
              <div className="stat-card__label">Confirmed</div>
            </div>
          </div>
        </section>

        <div className="section-header">
          <h2 className="section-header__title">Your Wedding Invitations</h2>
          <div className="section-header__actions">
            <button className="btn btn--primary" onClick={() => setShowCreateModal(true)}>
              + Create New Invitation
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading visible">
            <div className="spinner"></div>
          </div>
        ) : invitations.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">💌</div>
            <p className="empty-state__text">No invitations yet</p>
            <p className="empty-state__subtext">Create your first wedding invitation to get started</p>
            <button className="btn btn--primary" onClick={() => setShowCreateModal(true)}>
              Create Invitation
            </button>
          </div>
        ) : (
          <div className="invitations-grid">
            {invitations.map(invitation => (
              <div key={invitation.id} className="invitation-card">
                <div className="invitation-card__header">
                  {getStatusBadge(invitation)}
                </div>
                
                <div className="invitation-card__preview">
                  <div className="invitation-card__preview-icon">💒</div>
                </div>
                
                <div className="invitation-card__content">
                  <h3 className="invitation-card__title">
                    {invitation.couple_nickname || `${invitation.groom_name} & ${invitation.bride_name}`}
                  </h3>
                  <p className="invitation-card__couple">
                    {invitation.groom_name} & {invitation.bride_name}
                  </p>
                  <p className="invitation-card__date">
                    📅 {invitation.wedding_date ? new Date(invitation.wedding_date).toLocaleDateString('id-ID', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    }) : 'Date not set'}
                  </p>
                  
                  {/* Invitation URL */}
                  <div className="invitation-card__url">
                    <label className="invitation-card__url-label">Invitation Link:</label>
                    <div className="invitation-card__url-box">
                      <input 
                        type="text" 
                        readOnly 
                        value={`${window.location.origin}/invitation/${invitation.slug}`}
                        className="invitation-card__url-input"
                      />
                      <button 
                        className="invitation-card__url-copy"
                        onClick={() => handleCopyUrl(invitation.slug, invitation.id)}
                      >
                        {copiedId === invitation.id ? '✓ Copied!' : '📋 Copy'}
                      </button>
                    </div>
                  </div>
                  
                  {/* RSVP Summary */}
                  <div className="invitation-card__rsvp">
                    <h4 className="invitation-card__rsvp-title">RSVP Summary</h4>
                    <div className="invitation-card__rsvp-stats">
                      <div className="invitation-card__rsvp-stat invitation-card__rsvp-stat--confirmed">
                        <span className="invitation-card__rsvp-value">{invitation.guestStats?.confirmed || 0}</span>
                        <span className="invitation-card__rsvp-label">Confirmed</span>
                      </div>
                      <div className="invitation-card__rsvp-stat invitation-card__rsvp-stat--pending">
                        <span className="invitation-card__rsvp-value">{invitation.guestStats?.pending || 0}</span>
                        <span className="invitation-card__rsvp-label">Pending</span>
                      </div>
                      <div className="invitation-card__rsvp-stat invitation-card__rsvp-stat--declined">
                        <span className="invitation-card__rsvp-value">{invitation.guestStats?.declined || 0}</span>
                        <span className="invitation-card__rsvp-label">Declined</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="invitation-card__actions">
                    <Link to={`/templates/${invitation.id}`} className="btn btn--outline btn--sm">
                      🎨 Template
                    </Link>
                    <Link to={`/settings/${invitation.id}`} className="btn btn--outline btn--sm">
                      ⚙️ Edit Details
                    </Link>
                    <Link to={`/admin/${invitation.id}`} className="btn btn--outline btn--sm">
                      👥 Guests
                    </Link>
                    <Link to={`/invitation/${invitation.slug}`} target="_blank" className="btn btn--gold btn--sm">
                      👁️ View
                    </Link>
                  </div>
                  
                  <div className="invitation-card__footer-actions">
                    <button 
                      onClick={() => handleTogglePublish(invitation)}
                      className={`btn btn--sm ${invitation.is_published ? 'btn--outline' : 'btn--primary'}`}
                    >
                      {invitation.is_published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button onClick={() => handleDelete(invitation.id)} className="btn btn--danger btn--sm">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Create New Invitation</h2>
            <form onSubmit={handleCreateInvitation}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Couple Nickname</label>
                  <input type="text" name="coupleNickname" className="form-input" placeholder="Riki & Sari" />
                  <span className="form-hint">Optional - displayed on the invitation</span>
                </div>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Groom's Name *</label>
                  <input type="text" name="groomName" className="form-input" placeholder="Romeo Montague" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Bride's Name *</label>
                  <input type="text" name="brideName" className="form-input" placeholder="Juliet Capulet" required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Wedding Date *</label>
                <input type="date" name="weddingDate" className="form-input" required />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn--outline" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary">
                  Create Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
