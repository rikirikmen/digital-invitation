/* ============================================================
   WEDDING SETTINGS / CONFIGURATION MANAGER
   Handles all dynamic data for the wedding invitation
   ============================================================ */

const WeddingSettings = {
    // Default settings
    defaults: {
        // Couple Information
        groom: {
            name: 'Romeo Montague',
            shortName: 'Romeo',
            parents: {
                father: 'Mr. Lord Montague',
                mother: 'Mrs. Lady Montague'
            },
            photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
            instagram: '#'
        },
        bride: {
            name: 'Juliet Capulet',
            shortName: 'Juliet',
            parents: {
                father: 'Mr. Lord Capulet',
                mother: 'Mrs. Lady Capulet'
            },
            photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop&crop=face',
            instagram: '#'
        },

        // Wedding Details
        wedding: {
            title: 'The Wedding of Romeo & Juliet',
            hashtag: '#RomeoJulietForever',
            date: '2026-08-24',
            countdownTarget: '2026-08-24T10:00:00'
        },

        // Events
        events: {
            ceremony: {
                title: 'Akad Nikah / Holy Matrimony',
                date: 'Monday, 24 August 2026',
                time: '10:00 AM — 11:00 AM',
                venue: 'Gereja St. Maria',
                address: 'Jl. Gereja No. 123, Jakarta Pusat',
                mapsUrl: 'https://maps.google.com/?q=St.+Mary\'s+Cathedral+Verona'
            },
            reception: {
                title: 'Resepsi / Wedding Reception',
                date: 'Monday, 24 August 2026',
                time: '12:00 PM — 03:00 PM',
                venue: 'Ballroom Grand Hyatt',
                address: 'Jl. Sudirman No. 456, Jakarta Selatan',
                mapsUrl: 'https://maps.google.com/?q=Grand+Palazzo+Verona'
            }
        },

        // Love Story Timeline
        story: [
            {
                date: 'June 2020',
                title: 'First Met',
                description: 'We first met at a mutual friend\'s gathering. It was love at first sight — a magical evening that changed our lives forever.'
            },
            {
                date: 'December 2020',
                title: 'First Date',
                description: 'Our first official date was at a cozy café downtown. We talked for hours and knew something special was beginning.'
            },
            {
                date: 'February 2022',
                title: 'The Proposal',
                description: 'Under a canopy of stars, with a ring and a promise, Romeo asked the question — and Juliet said yes!'
            },
            {
                date: 'August 2026',
                title: 'The Wedding',
                description: 'And now, we begin our forever. Join us as we celebrate the most beautiful chapter of our love story.'
            }
        ],

        // Gallery Images
        gallery: [
            'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=800&fit=crop',
            'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=400&fit=crop',
            'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=600&h=800&fit=crop'
        ],

        // Quote Section
        quote: {
            text: 'Love is composed of a single soul inhabiting two bodies.',
            author: 'Aristotle'
        },

        // Music
        music: {
            url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
            title: 'Wedding Song'
        },

        // Admin Credentials
        admin: {
            username: 'admin',
            password: 'admin123'
        }
    },

    // Storage key
    STORAGE_KEY: 'wedding_settings',

    // Get all settings
    get() {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            if (stored) {
                return { ...this.defaults, ...JSON.parse(stored) };
            }
        } catch (e) {
            console.warn('Error loading settings:', e);
        }
        return { ...this.defaults };
    },

    // Save settings
    save(settings) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(settings));
            return true;
        } catch (e) {
            console.error('Error saving settings:', e);
            return false;
        }
    },

    // Update specific section
    update(section, data) {
        const current = this.get();
        current[section] = { ...current[section], ...data };
        return this.save(current);
    },

    // Reset to defaults
    reset() {
        localStorage.removeItem(this.STORAGE_KEY);
        return { ...this.defaults };
    },

    // Get specific section
    getSection(section) {
        const settings = this.get();
        return settings[section] || this.defaults[section];
    },

    // Initialize with defaults if not exists
    init() {
        if (!localStorage.getItem(this.STORAGE_KEY)) {
            this.save(this.defaults);
        }
        return this.get();
    }
};

// Initialize on load
WeddingSettings.init();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WeddingSettings;
}
