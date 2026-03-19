import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../App'
import { auth, db } from '../lib/supabase'
import { DEFAULT_TEMPLATES } from '../data/templates'
import './SuperAdmin.css'

const SUBSCRIPTION_PLANS = [
  { id: 'free', name: 'Free', price: 0, maxInvitations: 1, maxGuests: 50, features: ['Basic templates', 'Watermark'] },
  { id: 'premium', name: 'Premium', price: 199000, maxInvitations: -1, maxGuests: -1, features: ['All templates', 'No watermark', 'Priority support'] },
  { id: 'enterprise', name: 'Enterprise', price: 499000, maxInvitations: -1, maxGuests: -1, features: ['All features', 'Custom domain', 'API access'] }
]

const EVENT_STATUSES = [
  { id: 'draft', label: 'Draft', color: '#94a3b8' },
  { id: 'published', label: 'Published', color: '#22c55e' },
  { id: 'expired', label: 'Expired', color: '#ef4444' },
  { id: 'archived', label: 'Archived', color: '#64748b' }
]

export default function SuperAdmin() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [hosts, setHosts] = useState([])
  const [invitations, setInvitations] = useState([])
  const [templates, setTemplates] = useState([])
  const [templatePackages, setTemplatePackages] = useState([])
  const [auditLogs, setAuditLogs] = useState([])
  const [guestCount, setGuestCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [showAddHost, setShowAddHost] = useState(false)
  const [showCreateTemplate, setShowCreateTemplate] = useState(false)
  const [showHostConfig, setShowHostConfig] = useState(false)
  const [selectedHost, setSelectedHost] = useState(null)
  const [hostConfig, setHostConfig] = useState({
    package_id: '',
    allowed_templates: [],
    customization_limits: {
      colors: { enabled: true, locked_colors: [], max_custom: 999 },
      fonts: { enabled: true, locked_fonts: [], allowed_fonts: [] },
      sections: { enabled: true, required_sections: [], max_optional_sections: 99 },
      features: { allow_particles: true, allow_music: true, allow_gallery: true }
    }
  })

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    loadData()
  }, [user])

  async function loadData() {
    try {
      // Load all invitations (for admin view)
      const allInvitations = await db.getAllInvitations()
      setInvitations(allInvitations || [])

      // Load templates
      setTemplates(DEFAULT_TEMPLATES)

      // Load template packages
      try {
        const packages = await db.getTemplatePackages()
        setTemplatePackages(packages || [])
      } catch (e) {
        setTemplatePackages([
          { id: 'basic', name: 'Basic', templates: ['elegant-classic', 'pixel-vows-game', 'instawedding'] },
          { id: 'premium', name: 'Premium', templates: DEFAULT_TEMPLATES.map(t => t.id) }
        ])
      }

      // Load all guests
      const allGuests = await db.getAllGuests()
      setGuestCount(allGuests?.length || 0)

      // Simulate hosts data (in real app, would have hosts table)
      setHosts([
        { id: 1, email: 'host1@example.com', name: 'John Doe', plan: 'premium', status: 'active', invitations: 2, guests: 150, created_at: '2024-01-15' },
        { id: 2, email: 'host2@example.com', name: 'Jane Smith', plan: 'free', status: 'active', invitations: 1, guests: 30, created_at: '2024-02-20' },
        { id: 3, email: 'host3@example.com', name: 'Bob Wilson', plan: 'premium', status: 'suspended', invitations: 3, guests: 200, created_at: '2024-03-10' }
      ])

      // Simulate audit logs
      setAuditLogs([
        { id: 1, action: 'host_created', description: 'Created host account: host1@example.com', user: 'admin', created_at: '2024-03-10 10:30:00' },
        { id: 2, action: 'template_updated', description: 'Updated template: Elegant Classic', user: 'admin', created_at: '2024-03-09 15:45:00' },
        { id: 3, action: 'invitation_expired', description: 'Force expired invitation: lovely-wedding-abc123', user: 'admin', created_at: '2024-03-08 09:20:00' },
        { id: 4, action: 'host_suspended', description: 'Suspended host: host3@example.com', user: 'admin', created_at: '2024-03-07 14:00:00' },
        { id: 5, action: 'bulk_import', description: 'Bulk imported 50 guests for invitation: dreamy-union-xyz789', user: 'host1@example.com', created_at: '2024-03-06 11:30:00' }
      ])
    } catch (error) {
      console.error('Error loading admin data:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleLogout() {
    await auth.signOut()
    navigate('/login')
  }

  function handleCreateHost(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newHost = {
      id: Date.now(),
      email: formData.get('email'),
      name: formData.get('name'),
      plan: formData.get('plan'),
      status: 'active',
      invitations: 0,
      guests: 0,
      created_at: new Date().toISOString().split('T')[0]
    }
    setHosts([...hosts, newHost])
    setShowAddHost(false)
    addAuditLog('host_created', `Created host account: ${formData.get('email')}`)
  }

  function handleToggleHostStatus(host) {
    const newStatus = host.status === 'active' ? 'suspended' : 'active'
    setHosts(hosts.map(h => h.id === host.id ? { ...h, status: newStatus } : h))
    addAuditLog('host_status_changed', `${newStatus === 'suspended' ? 'Suspended' : 'Activated'} host: ${host.email}`)
  }

  function handleExpireInvitation(invitation) {
    setInvitations(invitations.map(inv => 
      inv.id === invitation.id ? { ...inv, is_published: false, status: 'expired' } : inv
    ))
    addAuditLog('invitation_expired', `Force expired invitation: ${invitation.slug}`)
  }

  function addAuditLog(action, description) {
    const newLog = {
      id: Date.now(),
      action,
      description,
      user: user?.email || 'admin',
      created_at: new Date().toLocaleString()
    }
    setAuditLogs([newLog, ...auditLogs])
  }

  // Host Template Configuration Functions
  async function openHostConfig(host) {
    setSelectedHost(host)
    try {
      // Try to get existing config
      const config = await db.getHostTemplateConfig(host.id)
      if (config) {
        setHostConfig({
          package_id: config.package_id || '',
          allowed_templates: config.allowed_templates || [],
          customization_limits: config.customization_limits || hostConfig.customization_limits
        })
      } else {
        // Reset to defaults
        setHostConfig({
          package_id: host.plan === 'premium' || host.plan === 'enterprise' ? 'premium' : 'basic',
          allowed_templates: [],
          customization_limits: hostConfig.customization_limits
        })
      }
    } catch (e) {
      // Use defaults
      setHostConfig({
        package_id: host.plan === 'premium' || host.plan === 'enterprise' ? 'premium' : 'basic',
        allowed_templates: [],
        customization_limits: hostConfig.customization_limits
      })
    }
    setShowHostConfig(true)
  }

  async function saveHostConfig() {
    if (!selectedHost) return
    
    try {
      await db.setHostTemplateConfig(selectedHost.id, hostConfig)
      addAuditLog('host_config_updated', `Updated template configuration for host: ${selectedHost.email}`)
      setShowHostConfig(false)
      setSelectedHost(null)
      alert('Host template configuration saved successfully!')
    } catch (error) {
      console.error('Error saving host config:', error)
      alert('Error saving configuration: ' + error.message)
    }
  }

  function handlePackageChange(packageId) {
    const pkg = templatePackages.find(p => p.id === packageId)
    setHostConfig({
      ...hostConfig,
      package_id: packageId,
      allowed_templates: pkg?.templates || []
    })
  }

  function handleTemplateToggle(templateId) {
    const current = hostConfig.allowed_templates || []
    const newTemplates = current.includes(templateId)
      ? current.filter(id => id !== templateId)
      : [...current, templateId]
    
    setHostConfig({
      ...hostConfig,
      allowed_templates: newTemplates,
      package_id: '' // Clear package when manually selecting
    })
  }

  // Calculate stats
  const stats = {
    totalHosts: hosts.length,
    activeHosts: hosts.filter(h => h.status === 'active').length,
    totalInvitations: invitations.length + hosts.reduce((acc, h) => acc + h.invitations, 0),
    totalGuests: guestCount,
    publishedInvitations: invitations.filter(i => i.is_published).length,
    templates: templates.length
  }

  if (loading) {
    return (
      <div className="super-admin-page">
        <div className="loading visible">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="super-admin-page">
      <header className="admin-header">
        <div className="admin-header__left">
          <Link to="/" className="admin-header__logo">💒 Wedding Invite</Link>
          <div className="admin-header__title">
            <span className="admin-header__badge">Admin</span>
            System Management
          </div>
        </div>
        <div className="admin-header__actions">
          <Link to="/dashboard" className="btn btn--outline">← Back to Dashboard</Link>
          <button className="btn btn--danger" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      {/* Stats Overview */}
      <div className="admin-stats">
        <div className="admin-stat">
          <div className="admin-stat__icon">👥</div>
          <div className="admin-stat__content">
            <div className="admin-stat__value">{stats.totalHosts}</div>
            <div className="admin-stat__label">Total Hosts</div>
          </div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__icon">✅</div>
          <div className="admin-stat__content">
            <div className="admin-stat__value">{stats.activeHosts}</div>
            <div className="admin-stat__label">Active Hosts</div>
          </div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__icon">💌</div>
          <div className="admin-stat__content">
            <div className="admin-stat__value">{stats.totalInvitations}</div>
            <div className="admin-stat__label">Total Invitations</div>
          </div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__icon">👤</div>
          <div className="admin-stat__content">
            <div className="admin-stat__value">{stats.totalGuests}</div>
            <div className="admin-stat__label">Total Guests</div>
          </div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__icon">🎨</div>
          <div className="admin-stat__content">
            <div className="admin-stat__value">{stats.templates}</div>
            <div className="admin-stat__label">Templates</div>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="admin-section-tabs">
        <button 
          className={`admin-section-tab ${activeTab === 'overview' ? 'admin-section-tab--active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`admin-section-tab ${activeTab === 'hosts' ? 'admin-section-tab--active' : ''}`}
          onClick={() => setActiveTab('hosts')}
        >
          👥 Hosts
        </button>
        <button 
          className={`admin-section-tab ${activeTab === 'events' ? 'admin-section-tab--active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          💌 Events
        </button>
        <button 
          className={`admin-section-tab ${activeTab === 'templates' ? 'admin-section-tab--active' : ''}`}
          onClick={() => setActiveTab('templates')}
        >
          🎨 Templates
        </button>
        <button 
          className={`admin-section-tab ${activeTab === 'audit' ? 'admin-section-tab--active' : ''}`}
          onClick={() => setActiveTab('audit')}
        >
          📝 Audit Log
        </button>
      </div>

      <main className="admin-content">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="admin-panel">
            <h2>System Overview</h2>
            <div className="overview-grid">
              <div className="overview-card">
                <h3>Recent Activity</h3>
                <ul className="activity-list">
                  {auditLogs.slice(0, 5).map(log => (
                    <li key={log.id} className="activity-item">
                      <span className="activity-time">{log.created_at}</span>
                      <span className="activity-desc">{log.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="overview-card">
                <h3>Subscription Breakdown</h3>
                <div className="subscription-stats">
                  {SUBSCRIPTION_PLANS.map(plan => (
                    <div key={plan.id} className="subscription-stat">
                      <span className="subscription-stat__name">{plan.name}</span>
                      <span className="subscription-stat__count">
                        {hosts.filter(h => h.plan === plan.id).length} hosts
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Hosts Tab */}
        {activeTab === 'hosts' && (
          <div className="admin-panel">
            <div className="admin-panel__header">
              <h2>Host Management</h2>
              <button onClick={() => setShowAddHost(true)} className="btn btn--primary">
                + Create Host
              </button>
            </div>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Plan</th>
                  <th>Invitations</th>
                  <th>Guests</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {hosts.map(host => (
                  <tr key={host.id}>
                    <td>{host.name}</td>
                    <td>{host.email}</td>
                    <td>
                      <span className={`plan-badge plan-badge--${host.plan}`}>
                        {host.plan}
                      </span>
                    </td>
                    <td>{host.invitations}</td>
                    <td>{host.guests}</td>
                    <td>
                      <span className={`status-badge status-badge--${host.status}`}>
                        {host.status}
                      </span>
                    </td>
                    <td>{host.created_at}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          onClick={() => openHostConfig(host)}
                          className="btn btn--sm btn--outline"
                        >
                          🎨 Templates
                        </button>
                        <button 
                          onClick={() => handleToggleHostStatus(host)}
                          className={`btn btn--sm ${host.status === 'active' ? 'btn--danger' : 'btn--primary'}`}
                        >
                          {host.status === 'active' ? 'Suspend' : 'Activate'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="admin-panel">
            <h2>Event / Invitation Management</h2>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Couple</th>
                  <th>Host</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {invitations.map(inv => (
                  <tr key={inv.id}>
                    <td>{inv.groom_name} & {inv.bride_name}</td>
                    <td>{inv.user_id?.substring(0, 8)}...</td>
                    <td>
                      <span className={`status-badge status-badge--${inv.is_published ? 'published' : 'draft'}`}>
                        {inv.is_published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td>{new Date(inv.created_at).toLocaleDateString()}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn btn--sm btn--outline">View</button>
                        {inv.is_published && (
                          <button 
                            onClick={() => handleExpireInvitation(inv)}
                            className="btn btn--sm btn--danger"
                          >
                            Expire
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Templates Tab */}
        {activeTab === 'templates' && (
          <div className="admin-panel">
            <div className="admin-panel__header">
              <h2>Template Management</h2>
              <button onClick={() => setShowCreateTemplate(true)} className="btn btn--primary">
                + Add Template
              </button>
            </div>
            <div className="templates-grid">
              {templates.map(template => (
                <div key={template.id} className="template-item">
                  <div className="template-item__preview">
                    <img src={template.thumbnail} alt={template.name} />
                  </div>
                  <div className="template-item__content">
                    <h3>{template.name}</h3>
                    <p>{template.description}</p>
                    <span className={`template-badge ${template.is_premium ? 'template-badge--premium' : 'template-badge--free'}`}>
                      {template.is_premium ? 'Premium' : 'Free'}
                    </span>
                  </div>
                  <div className="template-item__actions">
                    <button className="btn btn--sm btn--outline">Edit</button>
                    <button className="btn btn--sm btn--danger">Disable</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Audit Log Tab */}
        {activeTab === 'audit' && (
          <div className="admin-panel">
            <h2>Audit Log</h2>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>User</th>
                  <th>Action</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map(log => (
                  <tr key={log.id}>
                    <td>{log.created_at}</td>
                    <td>{log.user}</td>
                    <td>
                      <span className="action-badge">{log.action}</span>
                    </td>
                    <td>{log.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Add Host Modal */}
      {showAddHost && (
        <div className="modal-overlay" onClick={() => setShowAddHost(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Create New Host</h2>
            <form onSubmit={handleCreateHost}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" name="name" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" name="email" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">Initial Password</label>
                <input type="password" name="password" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">Subscription Plan</label>
                <select name="plan" className="form-input">
                  {SUBSCRIPTION_PLANS.map(plan => (
                    <option key={plan.id} value={plan.id}>{plan.name} - {plan.price === 0 ? 'Free' : `IDR ${plan.price.toLocaleString()}/year`}</option>
                  ))}
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn--outline" onClick={() => setShowAddHost(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary">
                  Create Host
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

// Host Template Configuration Modal Component
function HostConfigModal({ host, config, packages, allTemplates, onSave, onClose }) {
  const [localConfig, setLocalConfig] = useState(config)

  const handlePackageChange = (packageId) => {
    const pkg = packages.find(p => p.id === packageId)
    setLocalConfig({
      ...localConfig,
      package_id: packageId,
      allowed_templates: pkg?.templates || []
    })
  }

  const handleTemplateToggle = (templateId) => {
    const current = localConfig.allowed_templates || []
    const newTemplates = current.includes(templateId)
      ? current.filter(id => id !== templateId)
      : [...current, templateId]
    setLocalConfig({
      ...localConfig,
      allowed_templates: newTemplates,
      package_id: ''
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal--lg" onClick={e => e.stopPropagation()}>
        <h2>Configure Template Access</h2>
        <p className="modal-subtitle">Managing templates for: <strong>{host?.name}</strong></p>
        
        <div className="host-config-section">
          <h3>Template Package</h3>
          <div className="package-options">
            {packages.map(pkg => (
              <label key={pkg.id} className={`package-option ${localConfig.package_id === pkg.id ? 'package-option--selected' : ''}`}>
                <input
                  type="radio"
                  name="package"
                  value={pkg.id}
                  checked={localConfig.package_id === pkg.id}
                  onChange={() => handlePackageChange(pkg.id)}
                />
                <span>{pkg.name} ({pkg.templates?.length || 0} templates)</span>
              </label>
            ))}
          </div>
        </div>

        <div className="host-config-section">
          <h3>Allowed Templates</h3>
          <div className="template-checklist">
            {allTemplates.map(template => (
              <label key={template.id} className="template-checkbox">
                <input
                  type="checkbox"
                  checked={localConfig.allowed_templates?.includes(template.id)}
                  onChange={() => handleTemplateToggle(template.id)}
                />
                <span>{template.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <button onClick={onClose} className="btn btn--outline">Cancel</button>
          <button onClick={() => onSave(localConfig)} className="btn btn--primary">Save</button>
        </div>
      </div>
    </div>
  )
}
