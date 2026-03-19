# Wedding Invitation SaaS Platform - Architecture Plan

## Overview

Transform the current single-invitation static site into a multi-tenant SaaS platform where users can create, customize, and manage their own digital wedding invitations.

## Recommended Tech Stack

### Backend: Supabase
- **Why Supabase?**
  - Open-source Firebase alternative with PostgreSQL
  - Built-in authentication with multiple providers
  - Row Level Security for multi-tenant data isolation
  - Real-time subscriptions for live updates
  - Storage for user-uploaded images
  - Free tier: 500MB database, 1GB storage, 50,000 monthly active users
  - Can self-host if needed in the future

### Frontend: Static Hosting
- Keep the current HTML/CSS/JS structure
- Deploy to Vercel, Netlify, or Cloudflare Pages
- Server-side rendering not required

## System Architecture

```mermaid
flowchart TB
    subgraph Client [User Browser]
        UI[Wedding Invitation UI]
        Admin[Admin Dashboard]
        Auth[Auth Pages]
    end

    subgraph Supabase [Supabase Backend]
        DB[(PostgreSQL Database)]
        AUTH[Authentication Service]
        STORAGE[File Storage]
        RLS[Row Level Security]
        API[REST/Realtime API]
    end

    subgraph External [External Services]
        Email[Email Service - Resend/SendGrid]
        Maps[Google Maps API]
    end

    UI --> API
    Admin --> API
    Auth --> AUTH
    
    API --> DB
    API --> STORAGE
    AUTH --> DB
    RLS --> DB
    
    Admin --> Email
    UI --> Maps
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    full_name VARCHAR(255),
    avatar_url TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    subscription_tier VARCHAR(50) DEFAULT 'free',
    subscription_expires_at TIMESTAMP
);
```

### Invitations Table
```sql
CREATE TABLE invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    slug VARCHAR(100) UNIQUE NOT NULL, -- URL-friendly identifier
    
    -- Couple Information
    groom_name VARCHAR(255),
    groom_short_name VARCHAR(100),
    groom_father VARCHAR(255),
    groom_mother VARCHAR(255),
    groom_photo_url TEXT,
    groom_instagram VARCHAR(255),
    
    bride_name VARCHAR(255),
    bride_short_name VARCHAR(100),
    bride_father VARCHAR(255),
    bride_mother VARCHAR(255),
    bride_photo_url TEXT,
    bride_instagram VARCHAR(255),
    
    -- Wedding Details
    wedding_title VARCHAR(255),
    hashtag VARCHAR(100),
    wedding_date DATE,
    countdown_target TIMESTAMP,
    
    -- Quote
    quote_text TEXT,
    quote_author VARCHAR(255),
    
    -- Music
    music_url TEXT,
    music_title VARCHAR(255),
    
    -- Template
    template_id UUID REFERENCES templates(id),
    custom_theme JSONB, -- Colors, fonts, etc.
    
    -- Settings
    is_published BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Events Table
```sql
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invitation_id UUID REFERENCES invitations(id) ON DELETE CASCADE,
    event_type VARCHAR(50) NOT NULL, -- ceremony, reception, etc.
    title VARCHAR(255) NOT NULL,
    date VARCHAR(255),
    time VARCHAR(255),
    venue VARCHAR(255),
    address TEXT,
    maps_url TEXT,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Love Story Timeline Table
```sql
CREATE TABLE love_stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invitation_id UUID REFERENCES invitations(id) ON DELETE CASCADE,
    date VARCHAR(100),
    title VARCHAR(255),
    description TEXT,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Gallery Table
```sql
CREATE TABLE gallery_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invitation_id UUID REFERENCES invitations(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text VARCHAR(255),
    sort_order INT DEFAULT 0,
    is_wide BOOLEAN DEFAULT false,
    is_tall BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Guests Table
```sql
CREATE TABLE guests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invitation_id UUID REFERENCES invitations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    event_type VARCHAR(50) DEFAULT 'both', -- ceremony, reception, both
    unique_code VARCHAR(100) UNIQUE, -- For personalized invitation links
    rsvp_status VARCHAR(50) DEFAULT 'pending', -- pending, accepted, declined
    rsvp_guests INT DEFAULT 1,
    rsvp_events TEXT[], -- Array of selected events
    rsvp_message TEXT,
    rsvp_responded_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Templates Table
```sql
CREATE TABLE templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    preview_image TEXT,
    template_data JSONB NOT NULL, -- Layout, sections, styling defaults
    is_premium BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### RSVP Responses Table
```sql
CREATE TABLE rsvp_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invitation_id UUID REFERENCES invitations(id) ON DELETE CASCADE,
    guest_id UUID REFERENCES guests(id) ON DELETE SET NULL,
    name VARCHAR(255) NOT NULL,
    attendance VARCHAR(10) NOT NULL, -- yes, no
    events TEXT[],
    guests_count INT DEFAULT 1,
    message TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Wishes Table
```sql
CREATE TABLE wishes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invitation_id UUID REFERENCES invitations(id) ON DELETE CASCADE,
    guest_name VARCHAR(255),
    message TEXT NOT NULL,
    is_approved BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);
```

## Row Level Security Policies

```sql
-- Users can only see their own data
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid() = id);

-- Invitations
CREATE POLICY "Users can manage own invitations" ON invitations
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Published invitations are publicly viewable" ON invitations
    FOR SELECT USING (is_published = true);

-- Guests
CREATE POLICY "Users can manage guests for own invitations" ON guests
    FOR ALL USING (
        invitation_id IN (
            SELECT id FROM invitations WHERE user_id = auth.uid()
        )
    );
```

## Template System Design

### Template Structure
Each template is a JSON configuration that defines:

```json
{
    "id": "template-elegant",
    "name": "Elegant Classic",
    "description": "Timeless elegance with serif fonts and gold accents",
    "preview_image": "/templates/elegant-preview.jpg",
    "is_premium": false,
    "template_data": {
        "theme": {
            "primary_color": "#C9A96E",
            "secondary_color": "#5B7B5E",
            "background_color": "#FAF8F5",
            "text_color": "#2D2D2D",
            "font_heading": "Cormorant Garamond",
            "font_body": "Montserrat",
            "font_script": "Great Vibes"
        },
        "layout": {
            "cover_style": "full_screen",
            "has_particles": true,
            "has_parallax": true,
            "section_order": ["quote", "couple", "countdown", "events", "story", "gallery", "rsvp", "wishes"]
        },
        "sections": {
            "quote": { "visible": true, "style": "centered" },
            "couple": { "visible": true, "style": "side_by_side" },
            "countdown": { "visible": true, "style": "flip_clock" },
            "events": { "visible": true, "style": "cards" },
            "story": { "visible": true, "style": "timeline" },
            "gallery": { "visible": true, "style": "masonry" },
            "rsvp": { "visible": true, "style": "form" },
            "wishes": { "visible": true, "style": "cards" }
        }
    }
}
```

### Template Options

1. **Elegant Classic** (Free)
   - Current design with gold accents
   - Serif fonts, classic layout

2. **Modern Minimal** (Free)
   - Clean, minimalist design
   - Sans-serif fonts, lots of whitespace

3. **Rustic Charm** (Premium)
   - Earthy tones, botanical elements
   - Handwritten fonts, organic shapes

4. **Glamour Luxe** (Premium)
   - Dark theme with metallic accents
   - Dramatic typography, animations

5. **Bohemian** (Premium)
   - Warm colors, artistic elements
   - Mixed fonts, playful layout

6. **Garden Party** (Premium)
   - Floral themes, soft pastels
   - Decorative borders, elegant scripts

### Custom Theme Overrides
Users can customize:
- Primary/secondary colors
- Font selections from curated list
- Background patterns
- Section visibility and order

## User Flow

```mermaid
flowchart LR
    A[Sign Up] --> B[Create Invitation]
    B --> C[Choose Template]
    C --> D[Customize Content]
    D --> E[Add Guests]
    E --> F[Publish]
    F --> G[Share Links]
    G --> H[Track RSVPs]
```

## URL Structure

| URL | Description |
|-----|-------------|
| `/` | Landing page with features/pricing |
| `/login` | User login |
| `/signup` | User registration |
| `/dashboard` | User dashboard - list of invitations |
| `/create` | Create new invitation wizard |
| `/invite/:slug` | View/edit invitation settings |
| `/invite/:slug/guests` | Manage guest list |
| `/invite/:slug/rsvps` | View RSVP responses |
| `/invite/:slug/preview` | Preview invitation |
| `/:slug` | Public invitation page |
| `/:slug?code=INV-xxx` | Personalized guest invitation |

## Subscription Tiers

### Free Tier
- 1 active invitation
- 50 guests maximum
- 2 template choices
- Basic customization
- RSVP management
- Watermark on invitation

### Premium Tier - $9.99/month or $49.99/year
- Unlimited invitations
- Unlimited guests
- All templates
- Full customization
- Custom domain support
- Remove watermark
- Priority support
- Analytics dashboard

## Implementation Phases

### Phase 1: Foundation
- Set up Supabase project
- Create database schema
- Implement authentication
- Migrate current invitation to template system
- Basic user dashboard

### Phase 2: Core Features
- Invitation creation wizard
- Guest management
- RSVP tracking
- Template selection
- Basic customization

### Phase 3: Enhanced Features
- Multiple templates
- Advanced theme customization
- Image uploads
- Email notifications
- Analytics

### Phase 4: Monetization
- Subscription system
- Payment integration (Stripe)
- Premium templates
- Custom domains

### Phase 5: Polish & Scale
- Performance optimization
- SEO improvements
- Mobile app consideration
- API for third-party integrations

## File Structure

```
wedding-saas/
├── index.html              # Landing page
├── login.html              # Login page
├── signup.html             # Registration page
├── dashboard.html          # User dashboard
├── create.html             # Invitation creation wizard
├── invite.html             # Invitation editor
├── invitation.html         # Public invitation view
├── css/
│   ├── style.css           # Main styles
│   ├── admin.css           # Dashboard styles
│   └── templates/          # Template-specific styles
│       ├── elegant.css
│       ├── modern.css
│       └── ...
├── js/
│   ├── app.js              # Main application logic
│   ├── auth.js             # Authentication handling
│   ├── supabase.js         # Supabase client
│   ├── templates.js        # Template engine
│   └── utils.js            # Utility functions
├── templates/              # Template JSON files
│   ├── elegant.json
│   ├── modern.json
│   └── ...
└── assets/
    ├── images/
    └── fonts/
```

## Security Considerations

1. **Authentication**: Supabase Auth with email/password + OAuth providers
2. **Row Level Security**: Ensure users can only access their own data
3. **Input Validation**: Sanitize all user inputs
4. **Rate Limiting**: Prevent abuse on public endpoints
5. **CORS**: Configure allowed origins
6. **Content Security Policy**: Prevent XSS attacks

## Next Steps

1. Create Supabase project and configure database
2. Implement authentication flow
3. Build user dashboard
4. Create invitation editor
5. Migrate current design as default template
6. Add guest management features
7. Implement RSVP tracking
8. Add subscription system

---

Would you like me to proceed with implementing any specific phase of this architecture?
