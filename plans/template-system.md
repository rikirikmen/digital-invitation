# Template System - Detailed Explanation

## Overview

The template system allows users to choose from pre-designed wedding invitation layouts and customize them to match their wedding theme. Think of it like WordPress themes or Canva templates - professional designs that users can personalize.

## How Templates Work

### 1. Template Definition

Each template is defined as a JSON configuration file that specifies:

```json
{
    "id": "elegant-classic",
    "name": "Elegant Classic",
    "description": "Timeless elegance with serif fonts and gold accents",
    "preview_image": "/templates/previews/elegant.jpg",
    "is_premium": false,
    "category": "classic",
    
    "theme": {
        "colors": {
            "primary": "#C9A96E",
            "secondary": "#5B7B5E",
            "background": "#FAF8F5",
            "text": "#2D2D2D",
            "accent": "#8B7355"
        },
        "fonts": {
            "heading": "Cormorant Garamond",
            "body": "Montserrat",
            "script": "Great Vibes"
        },
        "effects": {
            "particles": true,
            "parallax": true,
            "animations": "elegant-fade"
        }
    },
    
    "layout": {
        "cover": {
            "style": "fullscreen",
            "has_overlay": true,
            "content_position": "center"
        },
        "sections": {
            "order": ["quote", "couple", "countdown", "events", "story", "gallery", "rsvp", "wishes"],
            "spacing": "comfortable",
            "divider_style": "ornament"
        }
    },
    
    "components": {
        "quote": {
            "enabled": true,
            "style": "centered-card",
            "has_decorative_lines": true
        },
        "couple": {
            "enabled": true,
            "style": "side-by-side",
            "photo_frame": "ornate",
            "show_parents": true,
            "show_social": true
        },
        "countdown": {
            "enabled": true,
            "style": "flip-cards",
            "show_date": true
        },
        "events": {
            "enabled": true,
            "style": "dual-cards",
            "show_maps": true,
            "show_calendar": true
        },
        "story": {
            "enabled": true,
            "style": "vertical-timeline",
            "max_items": 6
        },
        "gallery": {
            "enabled": true,
            "style": "masonry-grid",
            "columns": 3,
            "lightbox": true
        },
        "rsvp": {
            "enabled": true,
            "style": "centered-form",
            "show_event_selection": true
        },
        "wishes": {
            "enabled": true,
            "style": "card-carousel",
            "require_approval": false
        }
    }
}
```

### 2. Template Rendering Flow

```
User selects template → Load template JSON → Apply to invitation data → Render HTML
```

**Step-by-step:**

1. **User selects a template** from the template gallery
2. **System loads the template JSON** configuration
3. **Merges with user's invitation data** (names, dates, photos, etc.)
4. **Applies theme variables** to CSS custom properties
5. **Renders sections** based on template's component configuration
6. **User can override** certain theme settings (colors, fonts)

### 3. CSS Variable System

Templates use CSS custom properties that get dynamically set:

```css
:root {
    /* These are set by the template */
    --color-primary: #C9A96E;
    --color-secondary: #5B7B5E;
    --color-background: #FAF8F5;
    --color-text: #2D2D2D;
    
    --font-heading: 'Cormorant Garamond', serif;
    --font-body: 'Montserrat', sans-serif;
    --font-script: 'Great Vibes', cursive;
    
    /* User can override these in customization */
    --user-primary: var(--color-primary);
    --user-secondary: var(--color-secondary);
}
```

When a user customizes colors, we update the user override variables:

```javascript
function applyUserTheme(userSettings) {
    const root = document.documentElement;
    if (userSettings.primaryColor) {
        root.style.setProperty('--user-primary', userSettings.primaryColor);
    }
    // ... other overrides
}
```

## Template Varieties

### 1. Elegant Classic (Free)
**Current design** - Gold and green color scheme with serif fonts

```
┌─────────────────────────────────────┐
│         ✦ THE WEDDING OF ✦          │
│      Romeo & Juliet                 │
│         #RomeoJulietForever         │
│                                     │
│         [Open Invitation]           │
└─────────────────────────────────────┘

Features:
- Full-screen cover with particles
- Ornate photo frames
- Gold accents throughout
- Classic serif typography
- Vertical timeline for love story
- Masonry gallery
```

### 2. Modern Minimal (Free)
**Clean, contemporary design** - Black and white with accent color

```
┌─────────────────────────────────────┐
│                                     │
│         ROME0                       │
│              &                      │
│           JULIET                    │
│                                     │
│         [Enter →]                   │
└─────────────────────────────────────┘

Features:
- Split-screen cover
- Sans-serif typography (Inter/Playfair)
- Minimal decorations
- Lots of whitespace
- Horizontal timeline
- Grid gallery
- Floating RSVP form
```

### 3. Rustic Charm (Premium)
**Earthy, botanical theme** - Warm browns and greens

```
┌─────────────────────────────────────┐
│    🌿 THE WEDDING OF 🌿            │
│      Romeo & Juliet                 │
│    ─────────────────────           │
│                                     │
│         [Open Invitation]           │
└─────────────────────────────────────┘

Features:
- Botanical illustrations
- Kraft paper texture background
- Handwritten fonts
- Wooden frame elements
- Leaf decorations
- Warm earth tones
```

### 4. Glamour Luxe (Premium)
**Dark, dramatic theme** - Black with gold/champagne accents

```
┌─────────────────────────────────────┐
│    ✨ THE WEDDING OF ✨            │
│      Romeo & Juliet                 │
│    ════════════════════            │
│                                     │
│         [Open Invitation]           │
└─────────────────────────────────────┘

Features:
- Dark background (#1a1a1a)
- Metallic gold accents
- Sparkle animations
- Dramatic typography
- Luxury feel
- Cinematic transitions
```

### 5. Bohemian (Premium)
**Artistic, free-spirited theme** - Warm colors and playful elements

```
┌─────────────────────────────────────┐
│    🌸 THE WEDDING OF 🌸            │
│      Romeo & Juliet                 │
│    ~~~~~~~~~~~~~~~~~~~~~           │
│                                     │
│         [Open Invitation]           │
└─────────────────────────────────────┘

Features:
- Terracotta and sage colors
- Mixed font styles
- Watercolor elements
- Asymmetric layouts
- Macrame decorations
- Playful animations
```

### 6. Garden Party (Premium)
**Floral, romantic theme** - Soft pastels with flower decorations

```
┌─────────────────────────────────────┐
│    🌷 THE WEDDING OF 🌷            │
│      Romeo & Juliet                 │
│    •❀•❀•❀•❀•❀•❀•❀•              │
│                                     │
│         [Open Invitation]           │
└─────────────────────────────────────┘

Features:
- Soft pink and sage colors
- Floral borders and corners
- Romantic script fonts
- Petal animations
- Garden-inspired elements
- Soft shadows
```

## Customization Options

### What Users CAN Customize:

1. **Colors**
   - Primary color (main accent)
   - Secondary color (supporting accent)
   - Background color (if applicable to template)

2. **Fonts** (from curated list)
   - Heading font
   - Body font
   - Script/decorative font

3. **Content**
   - All text content (names, dates, venues, etc.)
   - Photos (couple, gallery)
   - Love story timeline
   - Events details

4. **Sections**
   - Enable/disable sections
   - Reorder sections (limited)

### What Users CANNOT Customize:

1. **Layout structure** (determined by template)
2. **Component styles** (card shapes, frame styles)
3. **Animations** (template-specific)
4. **Decorative elements** (ornaments, patterns)

## Implementation Architecture

### File Structure

```
/templates/
├── elegant-classic/
│   ├── template.json      # Template configuration
│   ├── preview.jpg        # Preview image
│   ├── styles.css         # Template-specific styles
│   └── assets/
│       ├── ornaments.svg
│       └── patterns/
├── modern-minimal/
│   ├── template.json
│   ├── preview.jpg
│   ├── styles.css
│   └── ...
└── ...
```

### Template Loader (JavaScript)

```javascript
class TemplateLoader {
    constructor() {
        this.templates = new Map();
        this.currentTemplate = null;
    }

    async loadTemplate(templateId) {
        if (this.templates.has(templateId)) {
            return this.templates.get(templateId);
        }

        const response = await fetch(`/templates/${templateId}/template.json`);
        const template = await response.json();
        
        // Load template styles
        await this.loadStyles(templateId);
        
        this.templates.set(templateId, template);
        return template;
    }

    async loadStyles(templateId) {
        return new Promise((resolve, reject) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = `/templates/${templateId}/styles.css`;
            link.onload = resolve;
            link.onerror = reject;
            document.head.appendChild(link);
        });
    }

    applyTemplate(template, invitationData, userOverrides = {}) {
        // Apply theme to CSS variables
        const root = document.documentElement;
        const theme = { ...template.theme, ...userOverrides };
        
        Object.entries(theme.colors).forEach(([key, value]) => {
            root.style.setProperty(`--color-${key}`, value);
        });
        
        Object.entries(theme.fonts).forEach(([key, value]) => {
            root.style.setProperty(`--font-${key}`, value);
        });

        // Render sections based on template configuration
        this.renderSections(template, invitationData);
    }

    renderSections(template, data) {
        const sections = template.components;
        const container = document.getElementById('mainContent');
        
        // Clear existing content
        container.innerHTML = '';
        
        // Render each enabled section
        template.layout.sections.order.forEach(sectionId => {
            if (sections[sectionId]?.enabled) {
                const sectionHtml = this.renderSection(sectionId, sections[sectionId], data);
                container.appendChild(sectionHtml);
            }
        });
    }
}
```

### Template Selection UI

```html
<div class="template-gallery">
    <div class="template-card" data-template="elegant-classic">
        <img src="/templates/previews/elegant.jpg" alt="Elegant Classic">
        <div class="template-info">
            <h3>Elegant Classic</h3>
            <p>Timeless elegance with gold accents</p>
            <span class="badge badge--free">Free</span>
        </div>
    </div>
    
    <div class="template-card template-card--premium" data-template="glamour-luxe">
        <img src="/templates/previews/glamour.jpg" alt="Glamour Luxe">
        <div class="template-info">
            <h3>Glamour Luxe</h3>
            <p>Dark theme with metallic accents</p>
            <span class="badge badge--premium">Premium</span>
        </div>
        <div class="premium-overlay">
            <span>🔒 Upgrade to Premium</span>
        </div>
    </div>
</div>
```

## Database Storage

### User's Template Selection

```sql
-- In invitations table
ALTER TABLE invitations ADD COLUMN template_id UUID REFERENCES templates(id);
ALTER TABLE invitations ADD COLUMN custom_theme JSONB DEFAULT '{}';

-- Example custom_theme value:
{
    "colors": {
        "primary": "#FF6B6B",
        "secondary": "#4ECDC4"
    },
    "fonts": {
        "script": "Pacifico"
    }
}
```

## Summary

The template system provides:

1. **Variety** - Multiple professional designs to choose from
2. **Simplicity** - One-click template change
3. **Customization** - Personalize colors and fonts within template constraints
4. **Consistency** - Professional look maintained across all customizations
5. **Monetization** - Premium templates as upgrade incentive

Users get the benefit of professional design without needing design skills, while you can offer premium templates as a revenue stream.

---

Ready to proceed with implementation? I can start with:
1. Creating the template JSON files
2. Building the template loader system
3. Creating the template selection UI
4. Implementing theme customization
