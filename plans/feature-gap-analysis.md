# Feature Gap Analysis - Digital Invitation Platform

## Executive Summary

**Current State:** Basic wedding invitation management system with Supabase backend  
**Missing:** Full RBAC (Admin/Host/Guest), multi-event support, template system, WhatsApp integration, comprehensive guest management

---

## 1. Roles & Access Control

### Requirement
| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Admin role | ❌ NOT IMPLEMENTED | No role column in users/auth |
| Host role (couple/WO) | ⚠️ PARTIAL | Users can create invitations but no role distinction |
| Guest role | ❌ NOT IMPLEMENTED | No guest-only access system |
| Admin creates Host/Guest accounts | ❌ NOT IMPLEMENTED | Public signup exists (Signup.jsx) |
| No public self-registration | ❌ NOT IMPLEMENTED | Signup page is publicly accessible |
| Role-based login (same form) | ⚠️ PARTIAL | Login works but no role checking after auth |
| RBAC: Admin full system config | ❌ NOT IMPLEMENTED | No admin dashboard for system management |
| RBAC: Host limited to own events | ❌ NOT IMPLEMENTED | RLS policies not configured |
| RBAC: Guest only sees invitation | ⚠️ PARTIAL | Basic slug-based public access exists |

### Files Affected
- `src/lib/supabase.js` - Needs role field in auth
- `src/pages/Login.jsx` - Needs role-based redirect logic
- `src/pages/Signup.jsx` - Should be disabled/removed
- Database - Needs RLS policies

---

## 2. Core User Flows

### 2.1 Landing Page (Public)

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Hero section | ❌ NOT IMPLEMENTED | index.html redirects to dashboard |
| Feature list | ❌ NOT IMPLEMENTED | - |
| Example templates | ❌ NOT IMPLEMENTED | - |
| Pricing section | ❌ NOT IMPLEMENTED | - |
| FAQ section | ❌ NOT IMPLEMENTED | - |
| Contact/WhatsApp | ❌ NOT IMPLEMENTED | - |
| Primary CTA "Login" | ❌ NOT IMPLEMENTED | - |
| Secondary CTA "Contact/Book demo" | ❌ NOT IMPLEMENTED | - |

### Files Affected
- `index.html` - Currently just a React mount point

### 2.2 Login

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Email/password fields | ✅ IMPLEMENTED | Login.jsx |
| Forgot password (Admin/Host only) | ❌ NOT IMPLEMENTED | Auth reset exists in lib but not connected |
| No registration form | ❌ NOT IMPLEMENTED | Signup.jsx is accessible |
| "Account created by admin" copy | ❌ NOT IMPLEMENTED | - |

---

## 3. Admin Requirements

### 3.1 Admin Dashboard

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Overview metrics | ⚠️ PARTIAL | Admin.jsx shows per-invitation stats, not global |
| Number of hosts | ❌ NOT IMPLEMENTED | No host management |
| Active invitations | ❌ NOT IMPLEMENTED | - |
| Total guests | ❌ NOT IMPLEMENTED | - |
| RSVP stats | ❌ NOT IMPLEMENTED | Global RSVP tracking missing |

### Files Affected
- `src/pages/Admin.jsx` - Needs global admin view

### 3.2 Host Management

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Create Host account | ❌ NOT IMPLEMENTED | - |
| Multiple logins per Host | ❌ NOT IMPLEMENTED | - |
| Subscription plan field | ❌ NOT IMPLEMENTED | - |
| Max templates/guests limits | ❌ NOT IMPLEMENTED | - |
| Status (active/suspended) | ❌ NOT IMPLEMENTED | - |

### 3.3 Event/Invitation Lifecycle

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| See all events | ❌ NOT IMPLEMENTED | - |
| Filter by Host/date/status | ❌ NOT IMPLEMENTED | - |
| Event status: Draft | ⚠️ PARTIAL | is_published boolean exists |
| Event status: Published | ⚠️ PARTIAL | is_published exists |
| Event status: Expired | ❌ NOT IMPLEMENTED | - |
| Event status: Archived | ❌ NOT IMPLEMENTED | - |
| Force expire event | ❌ NOT IMPLEMENTED | - |
| Expired invitation page | ❌ NOT IMPLEMENTED | - |

### 3.4 Template Management

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Admin creates templates | ❌ NOT IMPLEMENTED | - |
| Edit templates | ❌ NOT IMPLEMENTED | - |
| Enable/disable templates | ❌ NOT IMPLEMENTED | - |
| Template per Host/plan | ❌ NOT IMPLEMENTED | - |
| Template metadata (variables) | ❌ NOT IMPLEMENTED | - |
| Placeholder syntax support | ❌ NOT IMPLEMENTED | Templates are hardcoded in Invitation.jsx |

### 3.5 User & Access Control

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Create/edit Admin accounts | ❌ NOT IMPLEMENTED | - |
| Reset passwords for Hosts | ❌ NOT IMPLEMENTED | - |
| Audit log | ❌ NOT IMPLEMENTED | - |

---

## 4. Host Requirements

### 4.1 Host Dashboard

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Overview cards | ⚠️ PARTIAL | Basic stats exist in Dashboard.jsx |
| Event name, date, template | ⚠️ PARTIAL | Shows name and date only |
| Status | ⚠️ PARTIAL | Shows published/draft |
| Invitation URL | ❌ NOT IMPLEMENTED | - |
| RSVP summary | ⚠️ PARTIAL | Shows counts but not per-session |

### Files Affected
- `src/pages/Dashboard.jsx` - Needs enhanced cards

### 4.2 Event Setup Wizard

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Couple details (groom/bride name) | ✅ IMPLEMENTED | Settings.jsx |
| Display name + full name | ❌ NOT IMPLEMENTED | Single name field |
| Nickname/couple label | ❌ NOT IMPLEMENTED | - |
| Parents/hosts line | ❌ NOT IMPLEMENTED | - |
| Multiple event sessions | ❌ NOT IMPLEMENTED | Single date only |
| Akad/S receptions | ❌ NOT IMPLEMENTED | - |
| Session: date, time, venue | ❌ NOT IMPLEMENTED | Single venue only |
| Timezone support | ❌ NOT IMPLEMENTED | - |
| Map link | ⚠️ PARTIAL | Basic URL field |
| Bank account/gift info | ❌ NOT IMPLEMENTED | - |
| Journey/story section | ❌ NOT IMPLEMENTED | - |
| Custom message to guest | ❌ NOT IMPLEMENTED | - |
| Photo upload/management | ❌ NOT IMPLEMENTED | URL field only |
| Video URL | ❌ NOT IMPLEMENTED | - |
| Song/audio | ⚠️ PARTIAL | Hardcoded in Invitation.jsx |

### Files Affected
- `src/pages/Settings.jsx` - Needs extensive additions
- `src/lib/supabase.js` - Needs new database fields

### 4.3 Template Selection & Customization

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Select template | ❌ NOT IMPLEMENTED | No template gallery |
| Change colors | ❌ NOT IMPLEMENTED | - |
| Upload background image | ❌ NOT IMPLEMENTED | - |
| Choose font pairings | ❌ NOT IMPLEMENTED | - |
| Toggle sections | ❌ NOT IMPLEMENTED | Sections are hardcoded |

### 4.4 Invitation Preview

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Real-time preview | ❌ NOT IMPLEMENTED | - |
| Generic view | ⚠️ PARTIAL | Via /invitation/:slug |
| Guest-personalized view | ⚠️ PARTIAL | Basic ?to= parameter |
| Open in new tab | ❌ NOT IMPLEMENTED | - |
| Mobile preview | ❌ NOT IMPLEMENTED | - |

### 4.5 Guest Management

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Add guest one by one | ⚠️ PARTIAL | Via Admin.jsx but limited fields |
| Guest name | ⚠️ PARTIAL | Basic field |
| Greeting name (display) | ❌ NOT IMPLEMENTED | - |
| WhatsApp number | ❌ NOT IMPLEMENTED | - |
| Email | ⚠️ PARTIAL | Exists |
| Guest group/circle | ❌ NOT IMPLEMENTED | - |
| Allowed sessions | ❌ NOT IMPLEMENTED | - |
| Max pax | ❌ NOT IMPLEMENTED | - |
| Table with filters | ❌ NOT IMPLEMENTED | Basic table without filters |
| Bulk import CSV/Excel | ❌ NOT IMPLEMENTED | - |

### Files Affected
- `src/pages/Admin.jsx` - Needs enhanced guest management

### 4.6 Tokenized Invitation Links

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Unique token per guest | ⚠️ PARTIAL | unique_code exists but basic |
| URL format: ?t=abcd1234 | ❌ NOT IMPLEMENTED | Uses ?code= or ?to= |
| Guest sees name + allowed sessions | ⚠️ PARTIAL | Basic name display |
| Pax limit respected | ❌ NOT IMPLEMENTED | No max pax field |
| Public link (no token) | ❌ NOT IMPLEMENTED | - |

### 4.7 WhatsApp Message Templates

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Create message templates | ❌ NOT IMPLEMENTED | - |
| Template name | ❌ NOT IMPLEMENTED | - |
| Placeholders {{guest_name}}, etc. | ❌ NOT IMPLEMENTED | - |
| Generate final text | ❌ NOT IMPLEMENTED | - |
| Send via WhatsApp (wa.me) | ❌ NOT IMPLEMENTED | - |
| Copy message | ❌ NOT IMPLEMENTED | - |

### 4.8 RSVP Tracking

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Guest RSVP page | ✅ IMPLEMENTED | Invitation.jsx |
| Attendance Yes/No | ✅ IMPLEMENTED | - |
| Pax attending | ⚠️ PARTIAL | Basic number field |
| Session selection | ❌ NOT IMPLEMENTED | - |
| Notes/wishes | ✅ IMPLEMENTED | - |
| Guest status tracking | ⚠️ PARTIAL | Basic pending/confirmed/declined |
| Total counters | ⚠️ PARTIAL | Basic counts |
| Per-session breakdown | ❌ NOT IMPLEMENTED | - |

---

## 5. Guest Experience

| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Personalized URL | ⚠️ PARTIAL | Basic ?to= parameter |
| Loading/intro animation | ✅ IMPLEMENTED | Cover component |
| Music autoplay | ⚠️ PARTIAL | Hardcoded audio |
| Key details first | ✅ IMPLEMENTED | - |
| Guest name printed | ⚠️ PARTIAL | "Dear, {name}" |
| RSVP form | ✅ IMPLEMENTED | - |
| Confirmation message | ✅ IMPLEMENTED | - |
| Edit response | ❌ NOT IMPLEMENTED | - |

---

## 6. Template System

### Current State
Templates are **hardcoded** in `src/pages/Invitation.jsx` - NOT stored in database or configurable.

### Required Implementation
| Feature | Status | Implementation Notes |
|---------|--------|---------------------|
| Template stored as JSON | ❌ NOT IMPLEMENTED | - |
| Template schema (variables) | ❌ NOT IMPLEMENTED | - |
| Admin UI for templates | ❌ NOT IMPLEMENTED | - |
| Placeholder syntax {{variable}} | ❌ NOT IMPLEMENTED | - |
| Per-event vs per-guest variables | ❌ NOT IMPLEMENTED | - |
| Section toggles | ❌ NOT IMPLEMENTED | - |

---

## Database Schema Gaps

### Current Tables (from supabase.js)
- `users` - Basic auth (via Supabase Auth)
- `invitations` - Partial fields
- `guests` - Basic fields
- `rsvp_responses` - Basic fields
- `wishes` - Basic fields
- `templates` - Referenced but not implemented

### Missing Tables/Fields
- `hosts` table for Host management
- `events` table for multi-session support
- `event_sessions` table
- `guest_groups` table
- `whatsapp_templates` table
- `audit_logs` table
- `admin_users` table
- Many fields on existing tables

---

## Implementation Priority Recommendations

### Phase 1 - Critical (Blocking Issues)
1. **Fix RBAC** - Implement Admin/Host/Guest roles
2. **Disable public signup** - Remove or restrict Signup.jsx
3. **Add Landing Page** - Public-facing index.html

### Phase 2 - Core Features
1. **Multi-event support** - Events table with sessions
2. **Enhanced guest management** - Groups, max pax, sessions
3. **Template system** - Database-driven templates

### Phase 3 - Enhanced Features
1. **WhatsApp integration** - Message templates
2. **RSVP per-session tracking**
3. **Template customization UI**

### Phase 4 - Polish
1. **Audit logging**
2. **Preview improvements**
3. **Bulk import/export**

---

*Generated: 2026-03-10*
