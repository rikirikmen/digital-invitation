import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../App'
import { db } from '../lib/supabase'
import { 
  DEFAULT_TEMPLATES, 
  TEMPLATE_COLORS, 
  TEMPLATE_FONTS, 
  TEMPLATE_SECTIONS 
} from '../data/templates'
import './Templates.css'

export default function Templates() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [invitation, setInvitation] = useState(null)
  const [templates, setTemplates] = useState([])
  const [availableTemplates, setAvailableTemplates] = useState([])
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [activeTab, setActiveTab] = useState('select')
  const [previewMode, setPreviewMode] = useState('desktop')
  const [customizationLimits, setCustomizationLimits] = useState(null)

  // Customization state
  const [customTheme, setCustomTheme] = useState({
    colors: {},
    fonts: {},
    sections: []
  })

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    loadData()
  }, [user, id])

  async function loadData() {
    try {
      // Load invitation
      const invData = await db.getInvitation(id)
      setInvitation(invData)
      
      // Load all templates
      setTemplates(DEFAULT_TEMPLATES)
      
      // Load available templates for this host
      try {
        const available = await db.getAvailableTemplates(user.id)
        setAvailableTemplates(available)
        
        // Get customization limits
        const limits = await db.getHostCustomizationLimits(user.id)
        setCustomizationLimits(limits)
      } catch (e) {
        console.log('Using default template access')
        setAvailableTemplates(DEFAULT_TEMPLATES)
      }

      // Set current template if already selected
      if (invData?.template_id) {
        const template = DEFAULT_TEMPLATES.find(t => t.id === invData.template_id) || availableTemplates[0]
        setSelectedTemplate(template)
        
        // Load custom theme
        if (invData.custom_theme) {
          setCustomTheme(invData.custom_theme)
        } else {
          // Initialize with template defaults
          setCustomTheme({
            colors: template.theme.colors,
            fonts: { heading: template.theme.fonts.heading, body: template.theme.fonts.body },
            sections: template.sections
          })
        }
      } else {
        setSelectedTemplate(availableTemplates[0])
        if (availableTemplates[0]) {
          setCustomTheme({
            colors: availableTemplates[0].theme.colors,
            fonts: { heading: availableTemplates[0].theme.fonts.heading, body: availableTemplates[0].theme.fonts.body },
            sections: availableTemplates[0].sections
          })
        }
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleLogout() {
    await auth.signOut()
    navigate('/login')
  }

  function handleSelectTemplate(template) {
    // Check if template is available for this host
    const isAvailable = availableTemplates.some(t => t.id === template.id)
    if (!isAvailable) {
      setMessage('This template is not available for your plan. Please contact admin for access.')
      return
    }
    
    setSelectedTemplate(template)
    setCustomTheme({
      colors: template.theme.colors,
      fonts: { heading: template.theme.fonts.heading, body: template.theme.fonts.body },
      sections: template.sections
    })
    setActiveTab('customize')
    setMessage('')
  }

  function handleColorChange(colorKey, colorValue) {
    // Check if colors are locked
    if (customizationLimits?.colors?.enabled === false) {
      setMessage('Color customization is not available for your plan.')
      return
    }
    
    // Check if this specific color is locked
    if (customizationLimits?.colors?.locked_colors?.includes(colorValue)) {
      setMessage('This color is locked by admin.')
      return
    }
    
    setCustomTheme(prev => ({
      ...prev,
      colors: { ...prev.colors, [colorKey]: colorValue }
    }))
    setMessage('')
  }

  function handleFontChange(fontPair) {
    // Check if fonts are enabled
    if (customizationLimits?.fonts?.enabled === false) {
      setMessage('Font customization is not available for your plan.')
      return
    }
    
    // Check if font is allowed
    if (customizationLimits?.fonts?.allowed_fonts?.length > 0) {
      if (!customizationLimits.fonts.allowed_fonts.includes(fontPair.heading)) {
        setMessage('This font is not available for your plan.')
        return
      }
    }
    
    // Check if font is locked
    if (customizationLimits?.fonts?.locked_fonts?.includes(fontPair.heading)) {
      setMessage('This font is locked by admin.')
      return
    }
    
    setCustomTheme(prev => ({
      ...prev,
      fonts: { heading: fontPair.heading, body: fontPair.body, script: fontPair.script }
    }))
    setMessage('')
  }

  function handleSectionToggle(sectionId) {
    // Check if sections are enabled
    if (customizationLimits?.sections?.enabled === false) {
      setMessage('Section customization is not available for your plan.')
      return
    }
    
    setCustomTheme(prev => {
      const isIncluded = prev.sections.includes(sectionId)
      
      // Check if section is required
      if (customizationLimits?.sections?.required_sections?.includes(sectionId) && !isIncluded) {
        setMessage('This section is required by admin.')
        return prev
      }
      
      // Check max optional sections
      if (!isIncluded) {
        const optionalSections = prev.sections.filter(s => 
          !customizationLimits?.sections?.required_sections?.includes(s)
        )
        if (customizationLimits?.sections?.max_optional_sections && 
            optionalSections.length >= customizationLimits.sections.max_optional_sections) {
          setMessage(`You can only have ${customizationLimits.sections.max_optional_sections} optional sections.`)
          return prev
        }
      }
      
      const sections = isIncluded
        ? prev.sections.filter(s => s !== sectionId)
        : [...prev.sections, sectionId]
      return { ...prev, sections }
    })
    setMessage('')
  }

  async function handleSave() {
    setSaving(true)
    setMessage('')

    try {
      await db.updateInvitation(id, {
        template_id: selectedTemplate.id,
        custom_theme: customTheme
      })
      setMessage('Template saved successfully!')
    } catch (error) {
      console.error('Error saving template:', error)
      setMessage('Error saving template')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="templates-page">
        <div className="loading visible">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="templates-page">
      <header className="top-bar">
        <div className="top-bar__text">
          <div className="top-bar__eyebrow">Choose Template</div>
          <h1 className="top-bar__title">Design Your Invitation</h1>
        </div>
        <div className="top-bar__actions">
          <Link to="/dashboard" className="btn btn--outline">← Back</Link>
          <Link to={`/settings/${id}`} className="btn btn--outline">Edit Content</Link>
          <button className="btn btn--danger" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      {/* Template Tabs */}
      <div className="templates-tabs">
        <button 
          className={`templates-tab ${activeTab === 'select' ? 'templates-tab--active' : ''}`}
          onClick={() => setActiveTab('select')}
        >
          🎨 Select Template
        </button>
        <button 
          className={`templates-tab ${activeTab === 'customize' ? 'templates-tab--active' : ''}`}
          onClick={() => setActiveTab('customize')}
        >
          ⚙️ Customize
        </button>
        <button 
          className={`templates-tab ${activeTab === 'preview' ? 'templates-tab--active' : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          👁️ Preview
        </button>
      </div>

      <main className="container">
        {message && (
          <div className={`alert ${message.includes('Error') ? 'alert--error' : 'alert--success'}`}>
            {message}
          </div>
        )}

        {/* Template Selection Tab */}
        {activeTab === 'select' && (
          <div className="templates-select">
            {/* Template Access Info */}
            <div className="template-access-info">
              <div className="template-access-info__content">
                <span className="template-access-info__icon">ℹ️</span>
                <span className="template-access-info__text">
                  You have access to <strong>{availableTemplates.length}</strong> of <strong>{templates.length}</strong> templates.
                  {availableTemplates.length < templates.length && 
                    ' Contact admin to unlock more templates.'}
                </span>
              </div>
            </div>

            <div className="templates-filter">
              <button className="templates-filter__btn templates-filter__btn--active">All</button>
              <button className="templates-filter__btn">Free</button>
              <button className="templates-filter__btn">Premium</button>
              <button className="templates-filter__btn">Classic</button>
              <button className="templates-filter__btn">Modern</button>
              <button className="templates-filter__btn">Gaming</button>
              <button className="templates-filter__btn">Social</button>
            </div>

            <div className="templates-grid">
              {templates.map(template => {
                const isAvailable = availableTemplates.some(t => t.id === template.id)
                return (
                  <div 
                    key={template.id} 
                    className={`template-card ${selectedTemplate?.id === template.id ? 'template-card--selected' : ''} ${!isAvailable ? 'template-card--locked' : ''}`}
                    onClick={() => handleSelectTemplate(template)}
                  >
                    <div className="template-card__image">
                      <img src={template.thumbnail} alt={template.name} />
                      {template.is_premium && (
                        <span className="template-card__badge template-card__badge--premium">Premium</span>
                      )}
                      {!isAvailable && (
                        <div className="template-card__lock-overlay">
                          <span>🔒</span>
                          <span>Not Available</span>
                        </div>
                      )}
                    </div>
                    <div className="template-card__content">
                      <h3 className="template-card__name">{template.name}</h3>
                      <p className="template-card__desc">{template.description}</p>
                      <div className="template-card__features">
                        {template.features.hasGallery && <span>📷 Gallery</span>}
                        {template.features.hasMusic && <span>🎵 Music</span>}
                        {template.features.hasCountdown && <span>⏰ Countdown</span>}
                        {template.features.hasStory && <span>📖 Story</span>}
                      </div>
                    </div>
                    {selectedTemplate?.id === template.id && (
                      <div className="template-card__check">✓</div>
                    )}
                    {isAvailable && selectedTemplate?.id === template.id && (
                      <div className="template-card__check">✓</div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Customization Tab */}
        {activeTab === 'customize' && selectedTemplate && (
          <div className="templates-customize">
            <div className="customize-section">
              <h2>🎨 Color Scheme</h2>
              <p className="customize-section__desc">Choose colors for your invitation</p>
              
              <div className="color-palettes">
                {TEMPLATE_COLORS.map(palette => (
                  <button
                    key={palette.name}
                    className={`color-palette ${customTheme.colors.primary === palette.primary ? 'color-palette--active' : ''}`}
                    onClick={() => {
                      handleColorChange('primary', palette.primary)
                      handleColorChange('secondary', palette.secondary)
                    }}
                  >
                    <div 
                      className="color-palette__preview"
                      style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})` }}
                    />
                    <span className="color-palette__name">{palette.name}</span>
                  </button>
                ))}
              </div>

              <div className="customize-advanced">
                <div className="customize-field">
                  <label>Primary Color</label>
                  <input 
                    type="color" 
                    value={customTheme.colors.primary || '#C9A96E'}
                    onChange={(e) => handleColorChange('primary', e.target.value)}
                  />
                </div>
                <div className="customize-field">
                  <label>Secondary Color</label>
                  <input 
                    type="color" 
                    value={customTheme.colors.secondary || '#B8956A'}
                    onChange={(e) => handleColorChange('secondary', e.target.value)}
                  />
                </div>
                <div className="customize-field">
                  <label>Background</label>
                  <input 
                    type="color" 
                    value={customTheme.colors.background || '#FAF8F5'}
                    onChange={(e) => handleColorChange('background', e.target.value)}
                  />
                </div>
                <div className="customize-field">
                  <label>Text Color</label>
                  <input 
                    type="color" 
                    value={customTheme.colors.text || '#2D2D2D'}
                    onChange={(e) => handleColorChange('text', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="customize-section">
              <h2>🔤 Typography</h2>
              <p className="customize-section__desc">Choose fonts for your invitation</p>
              
              <div className="font-options">
                {TEMPLATE_FONTS.map(font => (
                  <button
                    key={font.name}
                    className={`font-option ${customTheme.fonts.heading === font.heading ? 'font-option--active' : ''}`}
                    onClick={() => handleFontChange(font)}
                  >
                    <div className="font-option__preview">
                      <span style={{ fontFamily: font.heading }}>{font.heading}</span>
                      <span style={{ fontFamily: font.body }}>{font.body}</span>
                      <span style={{ fontFamily: font.script }}>{font.script}</span>
                    </div>
                    <span className="font-option__name">{font.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="customize-section">
              <h2>📄 Sections</h2>
              <p className="customize-section__desc">Choose which sections to include</p>
              
              <div className="section-toggles">
                {TEMPLATE_SECTIONS.map(section => (
                  <label key={section.id} className="section-toggle">
                    <input 
                      type="checkbox"
                      checked={customTheme.sections.includes(section.id)}
                      onChange={() => handleSectionToggle(section.id)}
                    />
                    <span className="section-toggle__switch"></span>
                    <div className="section-toggle__content">
                      <span className="section-toggle__name">{section.name}</span>
                      <span className="section-toggle__desc">{section.description}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-actions">
              <button onClick={() => setActiveTab('select')} className="btn btn--outline">
                Back to Templates
              </button>
              <button onClick={() => setActiveTab('preview')} className="btn btn--outline">
                Preview Changes
              </button>
              <button onClick={handleSave} className="btn btn--primary" disabled={saving}>
                {saving ? 'Saving...' : 'Save Template'}
              </button>
            </div>
          </div>
        )}

        {/* Preview Tab */}
        {activeTab === 'preview' && selectedTemplate && (
          <div className="templates-preview">
            <div className="preview-controls">
              <div className="preview-mode-toggle">
                <button 
                  className={previewMode === 'desktop' ? 'active' : ''}
                  onClick={() => setPreviewMode('desktop')}
                >
                  🖥️ Desktop
                </button>
                <button 
                  className={previewMode === 'mobile' ? 'active' : ''}
                  onClick={() => setPreviewMode('mobile')}
                >
                  📱 Mobile
                </button>
              </div>
              <a 
                href={`/invitation/${invitation?.slug}`} 
                target="_blank" 
                className="btn btn--outline"
              >
                Open in New Tab ↗
              </a>
            </div>

            <div className={`preview-frame preview-frame--${previewMode}`}>
              <div className="preview-frame__header">
                🔒 wedding-invite.com
              </div>
              <div 
                className="preview-frame__content"
                style={{
                  '--preview-primary': customTheme.colors.primary,
                  '--preview-secondary': customTheme.colors.secondary,
                  '--preview-background': customTheme.colors.background,
                  '--preview-text': customTheme.colors.text,
                  '--preview-heading': customTheme.fonts.heading,
                  '--preview-body': customTheme.fonts.body,
                  '--preview-script': customTheme.fonts.script
                }}
              >
                {/* Preview Content */}
                <div className="preview-cover">
                  <h1 className="preview-title">
                    {customTheme.fonts.script ? (
                      <span style={{ fontFamily: customTheme.fonts.script }}>The Wedding of</span>
                    ) : 'The Wedding of'}
                  </h1>
                  <h2 className="preview-names">
                    {invitation?.groom_name || 'Groom'} 
                    <span className="preview-ampersand">&</span> 
                    {invitation?.bride_name || 'Bride'}
                  </h2>
                  <p className="preview-date">
                    {invitation?.wedding_date ? new Date(invitation.wedding_date).toLocaleDateString() : 'Wedding Date'}
                  </p>
                  <button 
                    className="preview-btn"
                    style={{ background: customTheme.colors.primary }}
                  >
                    Open Invitation
                  </button>
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button onClick={() => setActiveTab('customize')} className="btn btn--outline">
                ← Back to Customize
              </button>
              <button onClick={handleSave} className="btn btn--primary" disabled={saving}>
                {saving ? 'Saving...' : 'Save & Continue'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
