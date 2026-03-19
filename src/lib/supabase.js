import { createClient } from '@supabase/supabase-js'
import { DEFAULT_TEMPLATES } from '../data/templates'

const supabaseUrl = 'https://mmpsjsgffxqztcnjlmjj.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1tcHNqc2dmZnhxenRjbmpsbWpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MDQ3NTEsImV4cCI6MjA4ODM4MDc1MX0.UR9ekSKXGtZgdSBgvCBxprwlul418Gm8N2F9818K5Ps'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Default customization limits for all hosts
const DEFAULT_CUSTOMIZATION_LIMITS = {
  colors: {
    enabled: true,
    locked_colors: [],
    max_custom: 999
  },
  fonts: {
    enabled: true,
    locked_fonts: [],
    allowed_fonts: []
  },
  sections: {
    enabled: true,
    required_sections: [],
    max_optional_sections: 99
  },
  features: {
    allow_particles: true,
    allow_music: true,
    allow_gallery: true
  }
}

// Default template packages
const DEFAULT_TEMPLATE_PACKAGES = [
  {
    id: 'basic',
    name: 'Basic',
    description: 'Essential templates for simple weddings',
    is_active: true,
    templates: ['elegant-classic', 'pixel-vows-game', 'instawedding']
  },
  {
    id: 'premium',
    name: 'Premium', 
    description: 'All templates including premium designs',
    is_active: true,
    templates: ['elegant-classic', 'modern-minimal', 'pixel-vows-game', 'instawedding', 'rustic-charm', 'glamour-luxe', 'bohemian-dream', 'garden-party']
  }
]

// Authentication functions
export const auth = {
  async signUp(email, password, fullName) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName }
      }
    })
    if (error) throw new Error(error.message)
    return data
  },

  async signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    if (error) throw new Error(error.message)
    return data
  },

  async signOut() {
    await supabase.auth.signOut()
  },

  async getUser() {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) return null
    return user
  },

  async resetPassword(email) {
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    if (error) throw new Error(error.message)
    return true
  }
}

// Database functions
export const db = {
  // Template Packages Management
  async getTemplatePackages() {
    try {
      const { data, error } = await supabase
        .from('template_packages')
        .select('*')
        .eq('is_active', true)
        .order('name')
      
      if (error) throw error
      
      // If no packages in DB, return defaults
      if (!data || data.length === 0) {
        return DEFAULT_TEMPLATE_PACKAGES
      }
      
      // Get package templates
      for (const pkg of data) {
        const { data: pkgTemplates } = await supabase
          .from('package_templates')
          .select('template_id, sort_order')
          .eq('package_id', pkg.id)
          .order('sort_order')
        
        pkg.templates = pkgTemplates?.map(t => t.template_id) || []
      }
      
      return data
    } catch (error) {
      console.log('Using default template packages')
      return DEFAULT_TEMPLATE_PACKAGES
    }
  },

  async createTemplatePackage(pkgData) {
    const { data, error } = await supabase
      .from('template_packages')
      .insert({
        name: pkgData.name,
        description: pkgData.description,
        is_active: true
      })
      .select()
      .single()
    
    if (error) throw new Error(error.message)
    
    // Add templates to package
    if (pkgData.templates?.length > 0) {
      const packageTemplates = pkgData.templates.map((templateId, index) => ({
        package_id: data.id,
        template_id: templateId,
        sort_order: index
      }))
      
      await supabase.from('package_templates').insert(packageTemplates)
    }
    
    return data
  },

  async updateTemplatePackage(id, pkgData) {
    const { error } = await supabase
      .from('template_packages')
      .update({
        name: pkgData.name,
        description: pkgData.description
      })
      .eq('id', id)
    
    if (error) throw new Error(error.message)
    
    // Update templates
    if (pkgData.templates) {
      // Delete existing
      await supabase.from('package_templates').delete().eq('package_id', id)
      
      // Insert new
      const packageTemplates = pkgData.templates.map((templateId, index) => ({
        package_id: id,
        template_id: templateId,
        sort_order: index
      }))
      
      await supabase.from('package_templates').insert(packageTemplates)
    }
    
    return { success: true }
  },

  async deleteTemplatePackage(id) {
    // Delete package templates first
    await supabase.from('package_templates').delete().eq('package_id', id)
    
    const { error } = await supabase
      .from('template_packages')
      .delete()
      .eq('id', id)
    
    if (error) throw new Error(error.message)
    return { success: true }
  },

  // Host Template Configuration
  async getHostTemplateConfig(hostId) {
    try {
      const { data, error } = await supabase
        .from('host_template_config')
        .select('*')
        .eq('host_id', hostId)
        .single()
      
      if (error) {
        // No config exists - return null (will use defaults)
        return null
      }
      
      return data
    } catch (error) {
      return null
    }
  },

  async setHostTemplateConfig(hostId, config) {
    const { data, error } = await supabase
      .from('host_template_config')
      .upsert({
        host_id: hostId,
        package_id: config.package_id,
        allowed_templates: config.allowed_templates || [],
        customization_limits: config.customization_limits || DEFAULT_CUSTOMIZATION_LIMITS,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'host_id'
      })
      .select()
      .single()
    
    if (error) throw new Error(error.message)
    return data
  },

  // Get available templates for a host
  async getAvailableTemplates(userId) {
    try {
      // Get user's host profile to determine their plan
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()
      
      // Get host template config
      const config = await db.getHostTemplateConfig(userId)
      
      let availableTemplateIds = []
      
      if (config) {
        // If specific templates are set, use those
        if (config.allowed_templates?.length > 0) {
          availableTemplateIds = config.allowed_templates
        } else if (config.package_id) {
          // Get templates from package
          const packages = await db.getTemplatePackages()
          const pkg = packages.find(p => p.id === config.package_id)
          availableTemplateIds = pkg?.templates || []
        }
      }
      
      // If no config or no templates, use default based on plan
      if (availableTemplateIds.length === 0) {
        const userPlan = profile?.plan || 'free'
        
        if (userPlan === 'premium' || userPlan === 'enterprise') {
          // Premium/Enterprise get all templates
          availableTemplateIds = DEFAULT_TEMPLATES.map(t => t.id)
        } else {
          // Free users get basic templates
          availableTemplateIds = ['elegant-classic', 'pixel-vows-game', 'instawedding']
        }
      }
      
      // Filter templates
      const availableTemplates = DEFAULT_TEMPLATES.filter(
        t => availableTemplateIds.includes(t.id) && t.is_active
      )
      
      return availableTemplates
    } catch (error) {
      console.error('Error getting available templates:', error)
      // Fallback to all templates
      return DEFAULT_TEMPLATES.filter(t => t.is_active)
    }
  },

  // Get customization limits for host
  async getHostCustomizationLimits(userId) {
    try {
      const config = await db.getHostTemplateConfig(userId)
      
      if (config?.customization_limits) {
        return config.customization_limits
      }
      
      return DEFAULT_CUSTOMIZATION_LIMITS
    } catch (error) {
      return DEFAULT_CUSTOMIZATION_LIMITS
    }
  },
  // Invitations
  async getInvitations(userId) {
    const { data, error } = await supabase
      .from('invitations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (error) throw new Error(error.message)
    return data
  },

  async getAllInvitations() {
    const { data, error } = await supabase
      .from('invitations')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw new Error(error.message)
    return data
  },

  async getInvitation(id) {
    const { data, error } = await supabase
      .from('invitations')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async getInvitationBySlug(slug) {
    const { data, error } = await supabase
      .from('invitations')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  // Events (multiple sessions per invitation)
  async getEvents(invitationId) {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('invitation_id', invitationId)
      .order('sort_order', { ascending: true })
    if (error) throw new Error(error.message)
    return data
  },

  async createEvent(invitationId, eventData) {
    const { data, error } = await supabase
      .from('events')
      .insert({
        ...eventData,
        invitation_id: invitationId,
        created_at: new Date().toISOString()
      })
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async updateEvent(id, updates) {
    const { data, error } = await supabase
      .from('events')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async deleteEvent(id) {
    const { error } = await supabase
      .from('events')
      .delete()
      .eq('id', id)
    if (error) throw new Error(error.message)
    return true
  },

  // Guest Groups
  async getGuestGroups(invitationId) {
    const { data, error } = await supabase
      .from('guest_groups')
      .select('*')
      .eq('invitation_id', invitationId)
      .order('name', { ascending: true })
    if (error) throw new Error(error.message)
    return data
  },

  async createGuestGroup(invitationId, groupData) {
    const { data, error } = await supabase
      .from('guest_groups')
      .insert({
        ...groupData,
        invitation_id: invitationId,
        created_at: new Date().toISOString()
      })
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async updateInvitation(id, updates) {
    const { data, error } = await supabase
      .from('invitations')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async deleteInvitation(id) {
    const { error } = await supabase
      .from('invitations')
      .delete()
      .eq('id', id)
    if (error) throw new Error(error.message)
    return true
  },

  // Guests
  async getGuests(invitationId) {
    const { data, error } = await supabase
      .from('guests')
      .select('*')
      .eq('invitation_id', invitationId)
      .order('created_at', { ascending: false })
    if (error) throw new Error(error.message)
    return data
  },

  async getAllGuests() {
    const { data, error } = await supabase
      .from('guests')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw new Error(error.message)
    return data
  },

  async addGuest(invitationId, guestData) {
    const uniqueCode = generateGuestCode(guestData.name)
    const { data, error } = await supabase
      .from('guests')
      .insert({
        ...guestData,
        invitation_id: invitationId,
        unique_code: uniqueCode,
        created_at: new Date().toISOString()
      })
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async updateGuest(id, updates) {
    const { data, error } = await supabase
      .from('guests')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async deleteGuest(id) {
    const { error } = await supabase
      .from('guests')
      .delete()
      .eq('id', id)
    if (error) throw new Error(error.message)
    return true
  },

  async bulkAddGuests(invitationId, guestsData) {
    const guestsWithCodes = guestsData.map((guest, index) => ({
      ...guest,
      invitation_id: invitationId,
      unique_code: generateGuestCode(guest.name || `Guest${index}`),
      created_at: new Date().toISOString()
    }))
    
    const { data, error } = await supabase
      .from('guests')
      .insert(guestsWithCodes)
      .select()
    
    if (error) throw new Error(error.message)
    return data
  },

  async getGuestByToken(invitationId, token) {
    const { data, error } = await supabase
      .from('guests')
      .select('*')
      .eq('invitation_id', invitationId)
      .eq('unique_code', token)
      .single()
    if (error) return null
    return data
  },

  async getInvitationPublicUrl(invitationId) {
    const invitation = await db.getInvitation(invitationId)
    return `${window.location.origin}/invitation/${invitation.slug}`
  },

  async getGuestInvitationUrl(invitationId, guestId) {
    const invitation = await db.getInvitation(invitationId)
    const guest = await db.getGuest(guestId)
    return `${window.location.origin}/invitation/${invitation.slug}?t=${guest.unique_code}`
  },

  async updateGuestRsvp(guestId, rsvpData) {
    const { data, error } = await supabase
      .from('guests')
      .update({ ...rsvpData, rsvp_responded_at: new Date().toISOString() })
      .eq('id', guestId)
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  // RSVP Responses
  async getRsvpResponses(invitationId) {
    const { data, error } = await supabase
      .from('rsvp_responses')
      .select('*')
      .eq('invitation_id', invitationId)
      .order('created_at', { ascending: false })
    if (error) throw new Error(error.message)
    return data
  },

  async addRsvpResponse(invitationId, responseData) {
    const { data, error } = await supabase
      .from('rsvp_responses')
      .insert({
        ...responseData,
        invitation_id: invitationId,
        created_at: new Date().toISOString()
      })
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  // Wishes
  async getWishes(invitationId) {
    const { data, error } = await supabase
      .from('wishes')
      .select('*')
      .eq('invitation_id', invitationId)
      .eq('is_approved', true)
      .order('created_at', { ascending: false })
    if (error) throw new Error(error.message)
    return data
  },

  async addWish(invitationId, wishData) {
    const { data, error } = await supabase
      .from('wishes')
      .insert({
        ...wishData,
        invitation_id: invitationId,
        created_at: new Date().toISOString()
      })
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  // Templates
  async getTemplates() {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('is_active', true)
      .order('is_premium', { ascending: true })
    if (error) throw new Error(error.message)
    return data
  },

  async getTemplate(id) {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async getTemplateBySlug(slug) {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .single()
    if (error) throw new Error(error.message)
    return data
  }
}

// Utility functions
function generateSlug() {
  const adjectives = ['lovely', 'beautiful', 'wonderful', 'magical', 'dreamy', 'eternal', 'blissful']
  const nouns = ['wedding', 'union', 'celebration', 'vows', 'forever', 'together', 'love']
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
  const noun = nouns[Math.floor(Math.random() * nouns.length)]
  const random = Math.random().toString(36).substring(2, 6)
  return `${adj}-${noun}-${random}`.toLowerCase()
}

function generateGuestCode(guestName) {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 6)
  const namePart = guestName.toLowerCase().replace(/[^a-z0-9]/g, '').substring(0, 4)
  return `INV-${namePart}-${timestamp}-${random}`
}
