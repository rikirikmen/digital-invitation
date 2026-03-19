/* ============================================================
   SUPABASE CLIENT CONFIGURATION
   Handles all database and authentication operations
   ============================================================ */

// Supabase configuration
// TODO: Replace these with your actual Supabase project credentials
const SUPABASE_CONFIG = {
    url: 'https://mmpsjsgffxqztcnjlmjj.supabase.co', // e.g., 'https://your-project.supabase.co'
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1tcHNqc2dmZnhxenRjbmpsbWpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MDQ3NTEsImV4cCI6MjA4ODM4MDc1MX0.UR9ekSKXGtZgdSBgvCBxprwlul418Gm8N2F9818K5Ps' // From Supabase dashboard > Settings > API
};

// Initialize Supabase client
let supabase = null;

// Load Supabase client dynamically
async function initSupabase() {
    if (supabase) return supabase;

    try {
        // Try to load from CDN
        const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
        
        supabase = createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
        
        console.log('Supabase client initialized');
        return supabase;
    } catch (error) {
        console.error('Failed to initialize Supabase:', error);
        throw new Error('Failed to connect to database. Please check your configuration.');
    }
}

// ============================================================
// AUTHENTICATION FUNCTIONS
// ============================================================

/**
 * Sign up a new user
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {string} fullName - User's full name
 * @param {string} role - User role ('user', 'admin', 'superadmin') - only works if called from superadmin
 */
async function signUp(email, password, fullName, role = 'user') {
    const client = await initSupabase();
    
    const { data, error } = await client.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: fullName,
                role: role
            }
        }
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Sign in an existing user
 */
async function signIn(email, password) {
    const client = await initSupabase();
    
    const { data, error } = await client.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        throw new Error(error.message);
    }

    // Store session
    sessionStorage.setItem('wedding_saas_session', JSON.stringify(data.session));
    sessionStorage.setItem('wedding_saas_user', JSON.stringify(data.user));
    
    // Fetch and store user role
    try {
        const role = await getUserRole();
        sessionStorage.setItem('wedding_saas_role', role);
    } catch (e) {
        console.warn('Could not fetch user role on login:', e);
        sessionStorage.setItem('wedding_saas_role', 'user');
    }
    
    return data;
}

/**
 * Sign out current user
 */
async function signOut() {
    const client = await initSupabase();
    
    await client.auth.signOut();
    
    // Clear session
    sessionStorage.removeItem('wedding_saas_session');
    sessionStorage.removeItem('wedding_saas_user');
    sessionStorage.removeItem('wedding_saas_role');
    
    // Redirect to login
    window.location.href = '/login.html';
}

/**
 * Get current authenticated user
 */
async function getCurrentUser() {
    const client = await initSupabase();
    
    const { data: { user }, error } = await client.auth.getUser();
    
    if (error) {
        console.error('Error getting user:', error);
        return null;
    }

    return user;
}

/**
 * Check if user is authenticated
 */
async function isAuthenticated() {
    const user = await getCurrentUser();
    return user !== null;
}

// ============================================================
// ROLE-BASED ACCESS CONTROL FUNCTIONS
// ============================================================

/**
 * Get current user's role from profile
 * @returns {Promise<string>} User role ('user', 'admin', 'superadmin')
 */
async function getUserRole() {
    const client = await initSupabase();
    const user = await getCurrentUser();
    
    if (!user) {
        return null;
    }

    try {
        const { data, error } = await client
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single();

        if (error) {
            console.warn('Could not fetch user role, defaulting to user:', error.message);
            return 'user';
        }

        return data?.role || 'user';
    } catch (err) {
        console.warn('Error fetching user role:', err);
        return 'user';
    }
}

/**
 * Check if current user is admin or superadmin
 * @returns {Promise<boolean>}
 */
async function isAdmin() {
    const role = await getUserRole();
    return role === 'admin' || role === 'superadmin';
}

/**
 * Check if current user is superadmin
 * @returns {Promise<boolean>}
 */
async function isSuperAdmin() {
    const role = await getUserRole();
    return role === 'superadmin';
}

/**
 * Update a user's role (requires admin or superadmin)
 * @param {string} userId - User's UUID
 * @param {string} newRole - New role ('user', 'admin', 'superadmin')
 */
async function updateUserRole(userId, newRole) {
    const client = await initSupabase();
    const currentUserRole = await getUserRole();
    
    // Only admins can change roles
    if (currentUserRole !== 'admin' && currentUserRole !== 'superadmin') {
        throw new Error('Only administrators can change user roles');
    }
    
    // Prevent non-superadmins from creating superadmins
    if (newRole === 'superadmin' && currentUserRole !== 'superadmin') {
        throw new Error('Only superadmins can create superadmin users');
    }

    const { data, error } = await client
        .from('profiles')
        .update({ role: newRole, updated_at: new Date().toISOString() })
        .eq('id', userId)
        .select()
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Get all users (for admin dashboard)
 */
async function getAllUsers() {
    const client = await initSupabase();
    const currentUserRole = await getUserRole();
    
    if (currentUserRole !== 'admin' && currentUserRole !== 'superadmin') {
        throw new Error('Only administrators can view all users');
    }

    const { data, error } = await client
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Reset password
 */
async function resetPassword(email) {
    const client = await initSupabase();
    
    const { error } = await client.auth.resetPasswordForEmail(email);
    
    if (error) {
        throw new Error(error.message);
    }
    
    return true;
}

// ============================================================
// DATABASE FUNCTIONS
// ============================================================

/**
 * Get all invitations for current user
 */
async function getInvitations() {
    const client = await initSupabase();
    const user = await getCurrentUser();
    
    if (!user) {
        throw new Error('User not authenticated');
    }

    const { data, error } = await client
        .from('invitations')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Get a single invitation by ID
 */
async function getInvitation(id) {
    const client = await initSupabase();
    
    const { data, error } = await client
        .from('invitations')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Get invitation by slug (for public view)
 */
async function getInvitationBySlug(slug) {
    const client = await initSupabase();
    
    const { data, error } = await client
        .from('invitations')
        .select('*')
        .eq('slug', slug)
        .eq('is_published', true)
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Create a new invitation
 */
async function createInvitation(invitationData) {
    const client = await initSupabase();
    const user = await getCurrentUser();
    
    if (!user) {
        throw new Error('User not authenticated');
    }

    // Generate unique slug
    const slug = await generateUniqueSlug();

    const { data, error } = await client
        .from('invitations')
        .insert({
            ...invitationData,
            user_id: user.id,
            slug: slug,
            created_at: new Date().toISOString()
        })
        .select()
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Update an existing invitation
 */
async function updateInvitation(id, updates) {
    const client = await initSupabase();
    
    const { data, error } = await client
        .from('invitations')
        .update({
            ...updates,
            updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Delete an invitation
 */
async function deleteInvitation(id) {
    const client = await initSupabase();
    
    const { error } = await client
        .from('invitations')
        .delete()
        .eq('id', id);

    if (error) {
        throw new Error(error.message);
    }

    return true;
}

/**
 * Get guests for an invitation
 */
async function getGuests(invitationId) {
    const client = await initSupabase();
    
    const { data, error } = await client
        .from('guests')
        .select('*')
        .eq('invitation_id', invitationId)
        .order('created_at', { ascending: false });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Add a guest to an invitation
 */
async function addGuest(invitationId, guestData) {
    const client = await initSupabase();
    
    // Generate unique code for personalized link
    const uniqueCode = generateGuestCode(guestData.name);
    
    const { data, error } = await client
        .from('guests')
        .insert({
            ...guestData,
            invitation_id: invitationId,
            unique_code: uniqueCode,
            created_at: new Date().toISOString()
        })
        .select()
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Update guest RSVP status
 */
async function updateGuestRsvp(guestId, rsvpData) {
    const client = await initSupabase();
    
    const { data, error } = await client
        .from('guests')
        .update({
            ...rsvpData,
            rsvp_responded_at: new Date().toISOString()
        })
        .eq('id', guestId)
        .select()
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Get RSVP responses for an invitation
 */
async function getRsvpResponses(invitationId) {
    const client = await initSupabase();
    
    const { data, error } = await client
        .from('rsvp_responses')
        .select('*')
        .eq('invitation_id', invitationId)
        .order('created_at', { ascending: false });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Add an RSVP response
 */
async function addRsvpResponse(invitationId, responseData) {
    const client = await initSupabase();
    
    const { data, error } = await client
        .from('rsvp_responses')
        .insert({
            ...responseData,
            invitation_id: invitationId,
            created_at: new Date().toISOString()
        })
        .select()
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Get wishes for an invitation
 */
async function getWishes(invitationId) {
    const client = await initSupabase();
    
    const { data, error } = await client
        .from('wishes')
        .select('*')
        .eq('invitation_id', invitationId)
        .eq('is_approved', true)
        .order('created_at', { ascending: false });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Add a wish
 */
async function addWish(invitationId, wishData) {
    const client = await initSupabase();
    
    const { data, error } = await client
        .from('wishes')
        .insert({
            ...wishData,
            invitation_id: invitationId,
            created_at: new Date().toISOString()
        })
        .select()
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

/**
 * Get all available templates
 */
async function getTemplates() {
    const client = await initSupabase();
    
    const { data, error } = await client
        .from('templates')
        .select('*')
        .eq('is_active', true)
        .order('is_premium', { ascending: true });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

/**
 * Generate a unique slug for invitation
 */
async function generateUniqueSlug() {
    const adjectives = ['lovely', 'beautiful', 'wonderful', 'magical', 'dreamy', 'eternal', 'blissful'];
    const nouns = ['wedding', 'union', 'celebration', 'vows', 'forever', 'together', 'love'];
    
    let slug;
    let attempts = 0;
    const maxAttempts = 10;
    
    while (attempts < maxAttempts) {
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
        const noun = nouns[Math.floor(Math.random() * nouns.length)];
        const random = Math.random().toString(36).substring(2, 6);
        slug = `${adj}-${noun}-${random}`.toLowerCase();
        
        // Check if slug exists
        try {
            const existing = await getInvitationBySlug(slug);
            if (!existing) {
                return slug;
            }
        } catch (e) {
            // Slug doesn't exist, it's available
            return slug;
        }
        
        attempts++;
    }
    
    // Fallback to timestamp-based slug
    return `wedding-${Date.now().toString(36)}`;
}

/**
 * Generate a unique code for guest invitation link
 */
function generateGuestCode(guestName) {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 6);
    const namePart = guestName.toLowerCase().replace(/[^a-z0-9]/g, '').substring(0, 4);
    return `INV-${namePart}-${timestamp}-${random}`;
}

/**
 * Encode invitation data for URL
 */
function encodeInvitationData(name, event) {
    const data = `${name}|${event}`;
    return 'INV-' + btoa(unescape(encodeURIComponent(data)));
}

/**
 * Decode invitation data from URL
 */
function decodeInvitationData(code) {
    try {
        if (code && code.startsWith('INV-')) {
            const encoded = code.replace('INV-', '');
            const str = decodeURIComponent(escape(atob(encoded)));
            const [name, event] = str.split('|');
            return { name, event };
        }
    } catch (e) {
        console.warn('Invalid invitation code format');
    }
    return null;
}

// ============================================================
// EXPORT
// ============================================================

export {
    initSupabase,
    signUp,
    signIn,
    signOut,
    getCurrentUser,
    isAuthenticated,
    resetPassword,
    getInvitations,
    getInvitation,
    getInvitationBySlug,
    createInvitation,
    updateInvitation,
    deleteInvitation,
    getGuests,
    addGuest,
    updateGuestRsvp,
    getRsvpResponses,
    addRsvpResponse,
    getWishes,
    addWish,
    getTemplates,
    generateUniqueSlug,
    generateGuestCode,
    encodeInvitationData,
    decodeInvitationData
};
