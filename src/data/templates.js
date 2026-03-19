// Template Configuration - Schema Definitions and Default Templates

export const TEMPLATE_COLORS = [
  { name: 'Gold', primary: '#C9A96E', secondary: '#B8956A' },
  { name: 'Rose Gold', primary: '#E8B4B8', secondary: '#D4A5A5' },
  { name: 'Sage Green', primary: '#9CAF88', secondary: '#7D9470' },
  { name: 'Navy Blue', primary: '#2C3E50', secondary: '#34495E' },
  { name: 'Burgundy', primary: '#722F37', secondary: '#8B3A3A' },
  { name: 'Dusty Pink', primary: '#D4A5A5', secondary: '#C49090' },
  { name: 'Teal', primary: '#367588', secondary: '#2A6070' },
  { name: 'Champagne', primary: '#F7E7CE', secondary: '#E8D5B7' }
]

export const TEMPLATE_FONTS = [
  {
    name: 'Classic Romance',
    heading: 'Cormorant Garamond',
    body: 'Montserrat',
    script: 'Great Vibes'
  },
  {
    name: 'Modern Elegant',
    heading: 'Playfair Display',
    body: 'Lato',
    script: 'Alex Brush'
  },
  {
    name: 'Rustic Love',
    heading: 'Libre Baskerville',
    body: 'Open Sans',
    script: 'Satisfy'
  },
  {
    name: 'Minimal Chic',
    heading: 'Raleway',
    body: 'Source Sans Pro',
    script: 'Parisienne'
  },
  {
    name: 'Vintage Grace',
    heading: 'Lora',
    body: 'Nunito',
    script: 'Dancing Script'
  }
]

export const TEMPLATE_SECTIONS = [
  { id: 'cover', name: 'Cover', description: 'Opening cover with couple names', default: true },
  { id: 'quote', name: 'Quote', description: 'Wedding quote or verse', default: true },
  { id: 'couple', name: 'Couple', description: 'Bride and groom introduction', default: true },
  { id: 'countdown', name: 'Countdown', description: 'Time until wedding', default: true },
  { id: 'events', name: 'Events', description: 'Wedding ceremony and reception details', default: true },
  { id: 'story', name: 'Love Story', description: 'How the couple met timeline', default: false },
  { id: 'gallery', name: 'Gallery', description: 'Photo gallery', default: true },
  { id: 'rsvp', name: 'RSVP', description: 'RSVP form', default: true },
  { id: 'wishes', name: 'Wishes', description: 'Guest wishes/messages', default: true },
  { id: 'gift', name: 'Gift', description: 'Bank account/gift registry', default: false }
]

// Default templates configuration
export const DEFAULT_TEMPLATES = [
  {
    id: 'elegant-classic',
    name: 'Elegant Classic',
    slug: 'elegant-classic',
    description: 'Timeless elegance with gold accents and serif fonts. Perfect for traditional weddings.',
    category: 'classic',
    is_premium: false,
    is_active: true,
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop',
    preview_images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop'
    ],
    theme: {
      colors: {
        primary: '#C9A96E',
        secondary: '#B8956A',
        background: '#FAF8F5',
        text: '#2D2D2D',
        accent: '#8B7355'
      },
      fonts: {
        heading: 'Cormorant Garamond',
        body: 'Montserrat',
        script: 'Great Vibes'
      }
    },
    sections: ['cover', 'quote', 'couple', 'countdown', 'events', 'gallery', 'rsvp', 'wishes'],
    features: {
      hasParticles: true,
      hasParallax: false,
      hasMusic: true,
      hasGallery: true,
      hasCountdown: true,
      hasStory: false,
      hasGift: true
    }
  },
  {
    id: 'pixel-vows-game',
    name: 'Pixel Vows Game',
    slug: 'pixel-vows-game',
    description: 'Retro pixel art game themed wedding invitation. Perfect for gamers and nostalgic couples.',
    category: 'gaming',
    is_premium: false,
    is_active: true,
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop',
    preview_images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop'
    ],
    template_path: 'pixel-vows-game-main',
    theme: {
      colors: {
        primary: '#6B5B95',
        secondary: '#88B04B',
        background: '#2D2D3A',
        text: '#E8E8E8',
        accent: '#F7CAC9'
      },
      fonts: {
        heading: 'Press Start 2P',
        body: 'VT323',
        script: 'Press Start 2P'
      }
    },
    sections: ['cover', 'dialogue', 'couple', 'encounter', 'events', 'gallery', 'rsvp', 'wishes'],
    features: {
      hasParticles: false,
      hasParallax: false,
      hasMusic: true,
      hasGallery: true,
      hasCountdown: true,
      hasStory: true,
      hasGift: true
    }
  },
  {
    id: 'instawedding',
    name: 'InstaWedding',
    slug: 'instawedding',
    description: 'Instagram-style wedding invitation with feed posts and stories. Perfect for modern couples.',
    category: 'social',
    is_premium: false,
    is_active: true,
    thumbnail: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=300&fit=crop',
    preview_images: [
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop'
    ],
    template_path: 'instawedding_invite___lovable',
    theme: {
      colors: {
        primary: '#E1306C',
        secondary: '#405DE6',
        background: '#FFFFFF',
        text: '#262626',
        accent: '#C13584'
      },
      fonts: {
        heading: 'Montserrat',
        body: 'Roboto',
        script: 'Dancing Script'
      }
    },
    sections: ['cover', 'profile', 'story', 'feed', 'rsvp', 'wishes'],
    features: {
      hasParticles: false,
      hasParallax: false,
      hasMusic: true,
      hasGallery: true,
      hasCountdown: false,
      hasStory: true,
      hasGift: true
    }
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    slug: 'modern-minimal',
    description: 'Clean and contemporary design with clean lines and modern typography.',
    category: 'modern',
    is_premium: false,
    is_active: true,
    thumbnail: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=300&fit=crop',
    preview_images: [
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop'
    ],
    theme: {
      colors: {
        primary: '#1a1a1a',
        secondary: '#666666',
        background: '#FFFFFF',
        text: '#333333',
        accent: '#C9A96E'
      },
      fonts: {
        heading: 'Playfair Display',
        body: 'Lato',
        script: 'Alex Brush'
      }
    },
    sections: ['cover', 'couple', 'events', 'rsvp', 'wishes'],
    features: {
      hasParticles: false,
      hasParallax: true,
      hasMusic: true,
      hasGallery: false,
      hasCountdown: false,
      hasStory: false,
      hasGift: false
    }
  },
  {
    id: 'rustic-charm',
    name: 'Rustic Charm',
    slug: 'rustic-charm',
    description: 'Earthy tones with botanical elements. Perfect for outdoor and barn weddings.',
    category: 'rustic',
    is_premium: true,
    is_active: true,
    thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=300&fit=crop',
    preview_images: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop'
    ],
    theme: {
      colors: {
        primary: '#8B7355',
        secondary: '#6B8E23',
        background: '#F5F0E8',
        text: '#4A3728',
        accent: '#A0522D'
      },
      fonts: {
        heading: 'Libre Baskerville',
        body: 'Open Sans',
        script: 'Satisfy'
      }
    },
    sections: ['cover', 'quote', 'couple', 'countdown', 'events', 'story', 'gallery', 'rsvp', 'wishes', 'gift'],
    features: {
      hasParticles: true,
      hasParallax: true,
      hasMusic: true,
      hasGallery: true,
      hasCountdown: true,
      hasStory: true,
      hasGift: true
    }
  },
  {
    id: 'glamour-luxe',
    name: 'Glamour Luxe',
    slug: 'glamour-luxe',
    description: 'Dark theme with metallic gold accents. Elegant and dramatic for luxury weddings.',
    category: 'luxe',
    is_premium: true,
    is_active: true,
    thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&h=300&fit=crop',
    preview_images: [
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop'
    ],
    theme: {
      colors: {
        primary: '#C9A96E',
        secondary: '#1a1a1a',
        background: '#1a1a1a',
        text: '#F5F5F5',
        accent: '#E8D5B7'
      },
      fonts: {
        heading: 'Playfair Display',
        body: 'Raleway',
        script: 'Great Vibes'
      }
    },
    sections: ['cover', 'quote', 'couple', 'countdown', 'events', 'gallery', 'rsvp', 'wishes'],
    features: {
      hasParticles: true,
      hasParallax: true,
      hasMusic: true,
      hasGallery: true,
      hasCountdown: true,
      hasStory: false,
      hasGift: true
    }
  },
  {
    id: 'bohemian-dream',
    name: 'Bohemian Dream',
    slug: 'bohemian-dream',
    description: 'Artistic and free-spirited with warm colors and playful elements.',
    category: 'boho',
    is_premium: true,
    is_active: true,
    thumbnail: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=400&h=300&fit=crop',
    preview_images: [
      'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=800&h=600&fit=crop'
    ],
    theme: {
      colors: {
        primary: '#D4A574',
        secondary: '#7D9470',
        background: '#FAF6F0',
        text: '#4A4036',
        accent: '#B56576'
      },
      fonts: {
        heading: 'Lora',
        body: 'Nunito',
        script: 'Dancing Script'
      }
    },
    sections: ['cover', 'couple', 'events', 'story', 'gallery', 'rsvp', 'wishes'],
    features: {
      hasParticles: false,
      hasParallax: false,
      hasMusic: true,
      hasGallery: true,
      hasCountdown: false,
      hasStory: true,
      hasGift: false
    }
  },
  {
    id: 'garden-party',
    name: 'Garden Party',
    slug: 'garden-party',
    description: 'Floral and romantic with soft pastels. Perfect for garden and outdoor weddings.',
    category: 'garden',
    is_premium: true,
    is_active: true,
    thumbnail: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=400&h=300&fit=crop',
    preview_images: [
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800&h=600&fit=crop'
    ],
    theme: {
      colors: {
        primary: '#9CAF88',
        secondary: '#D4A574',
        background: '#FDF8F5',
        text: '#4A5548',
        accent: '#C9A96E'
      },
      fonts: {
        heading: 'Cormorant Garamond',
        body: 'Lato',
        script: 'Parisienne'
      }
    },
    sections: ['cover', 'quote', 'couple', 'countdown', 'events', 'story', 'gallery', 'rsvp', 'wishes', 'gift'],
    features: {
      hasParticles: true,
      hasParallax: true,
      hasMusic: true,
      hasGallery: true,
      hasCountdown: true,
      hasStory: true,
      hasGift: true
    }
  }
]

// Template variables schema
export const TEMPLATE_VARIABLES = {
  couple: [
    { key: 'groom_name', type: 'text', label: 'Groom Name', required: true },
    { key: 'groom_full_name', type: 'text', label: 'Groom Full Name', required: false },
    { key: 'bride_name', type: 'text', label: 'Bride Name', required: true },
    { key: 'bride_full_name', type: 'text', label: 'Bride Full Name', required: false },
    { key: 'couple_nickname', type: 'text', label: 'Couple Nickname', required: false },
    { key: 'hashtag', type: 'text', label: 'Wedding Hashtag', required: false }
  ],
  parents: [
    { key: 'groom_father', type: 'text', label: "Groom's Father", required: false },
    { key: 'groom_mother', type: 'text', label: "Groom's Mother", required: false },
    { key: 'bride_father', type: 'text', label: "Bride's Father", required: false },
    { key: 'bride_mother', type: 'text', label: "Bride's Mother", required: false }
  ],
  events: [
    { key: 'wedding_date', type: 'date', label: 'Main Wedding Date', required: true },
    { key: 'timezone', type: 'select', label: 'Timezone', options: ['Asia/Jakarta', 'Asia/Ujung_Pandang', 'Asia/Jayapura'], required: true }
  ],
  media: [
    { key: 'groom_photo', type: 'image', label: 'Groom Photo', required: false },
    { key: 'bride_photo', type: 'image', label: 'Bride Photo', required: false },
    { key: 'gallery_photos', type: 'image_multiple', label: 'Gallery Photos', required: false },
    { key: 'music_url', type: 'url', label: 'Background Music URL', required: false }
  ],
  content: [
    { key: 'quote_text', type: 'textarea', label: 'Quote Text', required: false },
    { key: 'quote_author', type: 'text', label: 'Quote Author', required: false },
    { key: 'greeting_text', type: 'textarea', label: 'Greeting Message', required: false },
    { key: 'story_text', type: 'textarea', label: 'Love Story', required: false }
  ],
  gift: [
    { key: 'bank_name', type: 'text', label: 'Bank Name', required: false },
    { key: 'bank_account', type: 'text', label: 'Account Number', required: false },
    { key: 'bank_holder', type: 'text', label: 'Account Holder', required: false },
    { key: 'bank_qr_url', type: 'image', label: 'QR Code Image', required: false }
  ],
  guest: [
    { key: 'guest_name', type: 'text', label: 'Guest Name', required: true },
    { key: 'guest_max_pax', type: 'number', label: 'Max Guests', required: true },
    { key: 'guest_allowed_sessions', type: 'checkbox', label: 'Allowed Sessions', options: ['akad', 'reception', 'sangjit', 'party'], required: true }
  ]
}
