# Admin Template Configuration System

## Problem Statement

Currently, all hosts have access to ALL templates in the system. The requirement is to allow admins to configure which templates each host can access, and define what customization parameters hosts can modify.

---

## Current System Analysis

### Existing Components

| Component | File | Purpose |
|-----------|------|---------|
| SuperAdmin | [`src/pages/SuperAdmin.jsx`](/src/pages/SuperAdmin.jsx) | System-wide management (hosts, templates, invitations) |
| Templates Data | [`src/data/templates.js`](/src/data/templates.js) | Default template definitions (6 templates) |
| Templates Page | [`src/pages/Templates.jsx`](/src/pages/Templates.jsx) | Template selection and customization UI |
| Settings Page | [`src/pages/Settings.jsx`](/src/pages/Settings.jsx) | Invitation content editing |
| Database | [`src/lib/supabase.js`](/src/lib/supabase.js) | Supabase client and DB operations |

### Current Template Structure

```javascript
// From src/data/templates.js
{
  id: 'elegant-classic',
  name: 'Elegant Classic',
  is_premium: false,      // Free/Premium flag
  is_active: true,        // Global on/off
  theme: { colors, fonts },
  sections: ['cover', 'quote', 'couple', ...],
  features: { hasParticles, hasMusic, ... }
}
```

### Current User Flow

```
Host → Dashboard → Create Invitation → Select Template → Customize → Publish
                                    ↓
                              ALL 6 templates shown (no restrictions)
```

---

## Proposed Solution

### Approach: Hybrid (Plan-based + Per-host override)

The solution combines two approaches for flexibility:

1. **Template Packages (Plans)** - Group templates into packages (Basic, Premium, All Access)
2. **Per-host Customization** - SuperAdmin can override package defaults for specific hosts
3. **Parameter Configuration** - Define what customization options hosts can modify

---

## Implementation Plan

### Phase 1: Database Schema Changes

#### New Tables Required

```sql
-- 1. Template Packages (groups of templates)
CREATE TABLE template_packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,           -- "Basic", "Premium", "All Access"
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 2. Package Template Mapping (which templates in which package)
CREATE TABLE package_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id UUID REFERENCES template_packages(id),
  template_id VARCHAR(100) NOT NULL,    -- References template.id
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Host Template Configuration (per-host template access)
CREATE TABLE host_template_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  host_id UUID NOT NULL,               -- References auth.users
  package_id UUID REFERENCES template_packages(id),
  allowed_templates TEXT[],           -- Specific template IDs (override package)
  customization_limits JSONB,          -- What hosts can customize
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 4. Customization Limits Schema
/*
customization_limits = {
  colors: {
    enabled: true,
    locked_colors: ['#C9A96E'],       -- Colors host cannot change
    max_custom: 3                     -- Max custom colors host can add
  },
  fonts: {
    enabled: true,
    locked_fonts: ['Cormorant Garamond'],
    allowed_fonts: ['Montserrat', 'Lato']
  },
  sections: {
    enabled: true,
    required_sections: ['cover', 'rsvp'], -- Sections that must be included
    max_optional_sections: 5
  },
  features: {
    allow_particles: true,
    allow_music: true,
    allow_gallery: true
  }
}
*/
```

### Phase 2: Backend API Updates

#### New Functions in [`src/lib/supabase.js`](/src/lib/supabase.js)

```javascript
export const db = {
  // ... existing methods ...

  // Package Management (SuperAdmin)
  async getTemplatePackages() { /* fetch all packages */ },
  async createTemplatePackage(data) { /* create package */ },
  async updateTemplatePackage(id, data) { /* update package */ },
  async deleteTemplatePackage(id) { /* delete package */ },
  
  // Host Configuration (SuperAdmin)
  async getHostTemplateConfig(hostId) { /* get config */ },
  async setHostTemplateConfig(hostId, config) { /* set config */ },
  
  // Get templates available to host (used in Templates.jsx)
  async getAvailableTemplates(userId) { 
    /* 
       1. Check host_template_config for user
       2. If no config, use default package based on user plan
       3. Return filtered templates
    */
  },
  
  // Get customization limits for host
  async getHostCustomizationLimits(userId) { /* get limits */ }
}
```

### Phase 3: SuperAdmin UI Updates

#### New Section: Template Packages Management

**Location:** New tab in [`src/pages/SuperAdmin.jsx`](/src/pages/SuperAdmin.jsx)

```
SuperAdmin Tabs:
├── Overview
├── Hosts
├── Templates
├── Template Packages (NEW)
└── Audit Logs
```

**Features:**
1. Create/Edit/Delete template packages
2. Assign templates to packages (drag-drop or multi-select)
3. Set package as default for new hosts

#### Updated: Host Management Section

**Add to existing host card:**

```
Host: John Doe (host@example.com)
Plan: Premium
─────────────────────────────────
Template Access:
  Package: Premium Templates ✓
  [Override Templates] ← New button
  
Customization Limits:
  [Configure Limits] ← New button
─────────────────────────────────
[Edit Host] [Suspend] [Delete]
```

**Host Template Configuration Modal:**

```
Configure Template Access for John Doe

Package Selection:
○ Basic (2 templates)
● Premium (5 templates)  
○ All Access (all templates)
○ Custom (select specific templates)

Allowed Templates:
☑ Elegant Classic
☑ Modern Minimal
☑ Rustic Charm
☑ Glamour Luxe
☐ Bohemian Dream
☐ Garden Party

[Cancel] [Save Configuration]
```

**Customization Limits Modal:**

```
Customization Limits for John Doe

Colors:
☑ Allow color customization
  Locked colors: [#C9A96E] (gold - brand color)
  Max custom colors: 3

Fonts:
☑ Allow font changes
  Locked fonts: (none)
  Allowed fonts: [select from list]

Sections:
☑ Allow section toggle
  Required sections: cover, rsvp
  Max optional sections: 5

Features:
☑ Allow particles: ON
☑ Allow music: ON
☑ Allow gallery: ON

[Cancel] [Save Limits]
```

### Phase 4: Templates Page Updates

#### Modify [`src/pages/Templates.jsx`](/src/pages/Templates.jsx)

**Changes:**

1. **Load available templates based on host config:**
   ```javascript
   // Instead of loading ALL templates:
   const templates = await db.getAvailableTemplates(user.id)
   ```

2. **Apply customization limits:**
   ```javascript
   const limits = await db.getHostCustomizationLimits(user.id)
   
   // Use limits to:
   // - Disable locked color options
   // - Hide locked fonts
   // - Force required sections
   // - Hide disabled features
   ```

3. **Show configuration context:**
   ```
   Template Selection
   ┌─────────────────────────────────────┐
   │ Your plan: Premium Templates        │
   │ Available: 5 of 6 templates         │
   └─────────────────────────────────────┘
   ```

### Phase 5: Default Packages Setup

**Pre-configured Packages:**

```javascript
const DEFAULT_PACKAGES = [
  {
    name: 'Basic',
    description: 'Essential templates for simple weddings',
    templates: ['elegant-classic', 'modern-minimal']
  },
  {
    name: 'Premium', 
    description: 'All templates including premium designs',
    templates: ['elegant-classic', 'modern-minimal', 'rustic-charm', 'glamour-luxe', 'bohemian-dream', 'garden-party']
  },
  {
    name: 'Custom',
    description: 'Manually selected templates',
    templates: []  // Empty = use allowed_templates array
  }
]
```

**Default Assignment Logic:**

- Free plan → Basic package
- Premium plan → Premium package
- Enterprise plan → All templates (no limits)

---

## Mermaid: System Architecture

```mermaid
flowchart TD
    subgraph Admin["SuperAdmin Panel"]
        A[Manage Hosts] --> B[Configure Template Access]
        A --> C[Manage Packages]
        A --> D[Set Customization Limits]
    end
    
    subgraph Packages["Template Packages"]
        P1[Basic Package]
        P2[Premium Package]
        P3[Custom Package]
    end
    
    subgraph Templates["Template System"]
        T1[Elegant Classic]
        T2[Modern Minimal]
        T3[Rustic Charm]
        T4[Glamour Luxe]
        T5[Bohemian Dream]
        T6[Garden Party]
    end
    
    subgraph Host["Host User"]
        H1[Dashboard]
        H2[Select Template]
        H3[Customize Template]
        H4[Create Invitation]
    end
    
    B --> P1
    B --> P2
    B --> P3
    
    P1 --> T1
    P1 --> T2
    P2 --> T1
    P2 --> T2
    P2 --> T3
    P2 --> T4
    P2 --> T5
    P2 --> T6
    
    H1 --> H2
    H2 -->|Load available templates| P1
    H2 -->|Load available templates| P2
    H2 -->|Load available templates| P3
    H2 --> H3
    H3 -->|Apply limits| D
    H3 --> H4
```

---

## Mermaid: User Flow with Admin Configuration

```mermaid
sequenceDiagram
    participant Admin as SuperAdmin
    participant DB as Database
    participant Host as Host User
    participant Templates as Templates Page
    
    Admin->>DB: Configure host template access
    DB->>DB: Save host_template_config
    
    Host->>Templates: Open template selection
    Templates->>DB: Request available templates
    DB->>Templates: Return allowed templates only
    
    Templates->>DB: Request customization limits
    DB->>Templates: Return allowed customizations
    
    Templates->>Templates: Display filtered options<br/>with restrictions applied
    
    Host->>Templates: Customize within limits
    Host->>DB: Save invitation with template
```

---

## Implementation Priority

| Priority | Task | Description |
|----------|------|-------------|
| 1 | Database Setup | Create new tables in Supabase |
| 2 | API Functions | Add new db methods |
| 3 | Package UI | SuperAdmin package management |
| 4 | Host Config UI | Configure host template access |
| 5 | Limits UI | Set customization limits |
| 6 | Templates Page | Filter by host config |
| 7 | Default Data | Seed default packages |

---

## Summary

This implementation provides:

1. **Flexible Template Access Control**
   - Package-based grouping (Basic, Premium, Custom)
   - Per-host overrides
   - Seamless integration with existing subscription plans

2. **Granular Customization Limits**
   - Lock specific colors/fonts
   - Force required sections
   - Enable/disable features

3. **Admin-Friendly UI**
   - Visual package builder
   - Host-by-host configuration
   - Real-time preview of restrictions

4. **Backward Compatibility**
   - Existing hosts retain full access by default
   - New hosts get package-based access
   - Easy migration path

---

## Next Steps

1. **Approve Plan** - Confirm this approach matches requirements
2. **Database Setup** - Create Supabase tables and policies
3. **Implementation** - Build features in priority order
4. **Testing** - Verify host restrictions work correctly

---

*Ready to proceed with implementation?*