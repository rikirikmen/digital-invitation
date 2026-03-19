/* ============================================================
   DIGITAL WEDDING INVITATION - MAIN JAVASCRIPT
   Features: Cover reveal, Music player, Countdown, RSVP,
             Wishes, Gallery lightbox, Scroll animations,
             Copy-to-clipboard, Calendar link, Back-to-top,
             Dynamic settings loading
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ============================================================
    // SETTINGS LOADER
    // ============================================================
    const SETTINGS_KEY = 'wedding_settings';
    
    function getSettings() {
        try {
            const stored = localStorage.getItem(SETTINGS_KEY);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.warn('Error loading settings:', e);
        }
        return null;
    }

    function applySettings() {
        const settings = getSettings();
        if (!settings) return;

        // Update page title
        if (settings.wedding?.title) {
            document.title = settings.wedding.title;
            const ogTitle = document.querySelector('meta[property="og:title"]');
            if (ogTitle) ogTitle.setAttribute('content', settings.wedding.title);
        }

        // Update meta description
        if (settings.groom?.shortName && settings.bride?.shortName) {
            const desc = document.querySelector('meta[name="description"]');
            const ogDesc = document.querySelector('meta[property="og:description"]');
            const descText = `Together with joyful hearts, we are pleased to announce the beginning of this new chapter of our lives together. You are cordially invited to the wedding of ${settings.groom.shortName} & ${settings.bride.shortName}.`;
            if (desc) desc.setAttribute('content', descText);
            if (ogDesc) ogDesc.setAttribute('content', descText);
        }

        // Cover section
        const coverNames = document.querySelectorAll('.cover__name');
        if (coverNames.length >= 2) {
            if (settings.groom?.shortName) coverNames[0].textContent = settings.groom.shortName;
            if (settings.bride?.shortName) coverNames[1].textContent = settings.bride.shortName;
        }

        const coverHashtag = document.querySelector('.cover__hashtag');
        if (coverHashtag && settings.wedding?.hashtag) {
            coverHashtag.textContent = settings.wedding.hashtag;
        }

        // Couple section
        const coupleNames = document.querySelectorAll('.couple__name');
        if (coupleNames.length >= 2) {
            if (settings.groom?.name) coupleNames[0].textContent = settings.groom.name;
            if (settings.bride?.name) coupleNames[1].textContent = settings.bride.name;
        }

        const coupleParents = document.querySelectorAll('.couple__parent');
        if (coupleParents.length >= 2) {
            if (settings.groom?.parents) {
                coupleParents[0].innerHTML = `Son of ${settings.groom.parents.father}<br>& ${settings.groom.parents.mother}`;
            }
            if (settings.bride?.parents) {
                coupleParents[1].innerHTML = `Daughter of ${settings.bride.parents.father}<br>& ${settings.bride.parents.mother}`;
            }
        }

        const couplePhotos = document.querySelectorAll('.couple__photo');
        if (couplePhotos.length >= 2) {
            if (settings.groom?.photo) {
                couplePhotos[0].style.backgroundImage = `url('${settings.groom.photo}')`;
            }
            if (settings.bride?.photo) {
                couplePhotos[1].style.backgroundImage = `url('${settings.bride.photo}')`;
            }
        }

        const coupleSocialLinks = document.querySelectorAll('.couple__social-link');
        if (coupleSocialLinks.length >= 2) {
            if (settings.groom?.instagram) coupleSocialLinks[0].href = settings.groom.instagram;
            if (settings.bride?.instagram) coupleSocialLinks[1].href = settings.bride.instagram;
        }

        // Quote section
        const quoteText = document.querySelector('.quote__text');
        const quoteAuthor = document.querySelector('.quote__author');
        if (quoteText && settings.quote?.text) {
            quoteText.textContent = `"${settings.quote.text}"`;
        }
        if (quoteAuthor && settings.quote?.author) {
            quoteAuthor.textContent = `— ${settings.quote.author}`;
        }

        // Countdown date display
        const countdownDate = document.querySelector('.countdown__date');
        if (countdownDate && settings.events?.ceremony?.date) {
            countdownDate.textContent = settings.events.ceremony.date;
        }

        // Ceremony event card
        const eventCeremony = document.getElementById('eventCeremony');
        if (eventCeremony && settings.events?.ceremony) {
            const ceremony = settings.events.ceremony;
            const titleEl = eventCeremony.querySelector('.event-card__title');
            const details = eventCeremony.querySelectorAll('.event-card__detail');
            const addressEl = eventCeremony.querySelector('.event-card__address');
            const mapsBtn = eventCeremony.querySelector('.btn--outline');

            if (titleEl) titleEl.textContent = ceremony.title;
            if (details.length >= 3) {
                details[0].innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>${ceremony.date}`;
                details[1].innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>${ceremony.time}`;
                details[2].innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>${ceremony.venue}`;
            }
            if (addressEl) addressEl.textContent = ceremony.address;
            if (mapsBtn) mapsBtn.href = ceremony.mapsUrl;
        }

        // Reception event card
        const eventReception = document.getElementById('eventReception');
        if (eventReception && settings.events?.reception) {
            const reception = settings.events.reception;
            const titleEl = eventReception.querySelector('.event-card__title');
            const details = eventReception.querySelectorAll('.event-card__detail');
            const addressEl = eventReception.querySelector('.event-card__address');
            const mapsBtn = eventReception.querySelector('.btn--outline');

            if (titleEl) titleEl.textContent = reception.title;
            if (details.length >= 3) {
                details[0].innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>${reception.date}`;
                details[1].innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>${reception.time}`;
                details[2].innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>${reception.venue}`;
            }
            if (addressEl) addressEl.textContent = reception.address;
            if (mapsBtn) mapsBtn.href = reception.mapsUrl;
        }

        // Music source
        const bgMusicEl = document.getElementById('bgMusic');
        if (bgMusicEl && settings.music?.url) {
            const source = bgMusicEl.querySelector('source');
            if (source) source.src = settings.music.url;
            bgMusicEl.load();
        }

        return settings;
    }

    // Apply settings on load
    const settings = applySettings();

    // ---- Element References ----
    const cover = document.getElementById('cover');
    const openBtn = document.getElementById('openInvitation');
    const mainContent = document.getElementById('mainContent');
    const musicToggle = document.getElementById('musicToggle');
    const musicDisc = document.getElementById('musicDisc');
    const bgMusic = document.getElementById('bgMusic');
    const guestNameEl = document.getElementById('guestName');
    const coverParticles = document.getElementById('coverParticles');
    const coverEventBadge = document.getElementById('coverEventBadge');

    // Countdown
    const countDays = document.getElementById('countDays');
    const countHours = document.getElementById('countHours');
    const countMinutes = document.getElementById('countMinutes');
    const countSeconds = document.getElementById('countSeconds');

    // RSVP
    const rsvpForm = document.getElementById('rsvpForm');
    const rsvpSuccess = document.getElementById('rsvpSuccess');
    const rsvpEventGroup = document.getElementById('rsvpEventGroup');
    const rsvpCeremonyLabel = document.getElementById('rsvpCeremonyLabel');
    const rsvpReceptionLabel = document.getElementById('rsvpReceptionLabel');

    // Wishes
    const wishForm = document.getElementById('wishForm');
    const wishesList = document.getElementById('wishesList');

    // Gallery
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const galleryItems = document.querySelectorAll('.gallery__item');

    // Calendar
    const addCalendarBtn = document.getElementById('addCalendarBtn');

    // Back to top
    const backToTop = document.getElementById('backToTop');

    // Toast
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');

    // Events container
    const eventsContainer = document.getElementById('eventsContainer');
    const eventCeremony = document.getElementById('eventCeremony');
    const eventReception = document.getElementById('eventReception');

    // ============================================================
    // GUEST DATA FROM URL
    // Supports encoded ?code=INV-... and legacy ?to= / ?event=
    // ============================================================
    const urlParams = new URLSearchParams(window.location.search);
    let guestData = { name: 'Honored Guest', event: 'both' };

    function decodeInvitation(code) {
        try {
            if (code && code.startsWith('INV-')) {
                const encoded = code.replace('INV-', '');
                // Decode Base64 (supporting UTF-8 via escape/unescape bridge)
                const str = decodeURIComponent(escape(atob(encoded)));
                const [name, event] = str.split('|');
                return { name, event };
            }
        } catch (e) {
            console.warn('Invalid invitation code format');
        }
        return null;
    }

    const inviteCode = urlParams.get('code');
    const decoded = decodeInvitation(inviteCode);

    if (decoded) {
        guestData.name = decoded.name || 'Honored Guest';
        guestData.event = decoded.event || 'both';
    } else {
        // Fallback to legacy parameters (?to=... &event=...)
        const legacyName = urlParams.get('to') || urlParams.get('guest');
        if (legacyName) {
            guestData.name = legacyName.replace(/[-_+]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        }
        guestData.event = (urlParams.get('event') || 'both').toLowerCase().trim();
    }

    // Set guest name in UI
    guestNameEl.textContent = guestData.name;

    // Pre-fill RSVP name if it's a specific guest
    const rsvpNameInput = document.getElementById('rsvpName');
    if (rsvpNameInput && guestData.name !== 'Honored Guest') {
        rsvpNameInput.value = guestData.name;
    }

    // Normalize event type for internal logic
    function getNormalizedEvent(event) {
        if (['akad', 'ceremony', 'nikah', 'pemberkatan', 'holy'].includes(event)) return 'ceremony';
        if (['resepsi', 'reception', 'party'].includes(event)) return 'reception';
        return 'both';
    }

    const guestEventType = getNormalizedEvent(guestData.event);

    function applyEventFiltering() {
        // Show cover badge indicating which event(s)
        const badgeLabels = {
            'ceremony': 'Invited to Akad Nikah',
            'reception': 'Invited to Resepsi',
            'both': 'Invited to Akad Nikah & Resepsi'
        };
        coverEventBadge.textContent = badgeLabels[guestEventType] || '';

        // Show/hide event cards
        if (guestEventType === 'ceremony') {
            eventReception.classList.add('event-hidden');
            eventsContainer.classList.add('events--single-event');
        } else if (guestEventType === 'reception') {
            eventCeremony.classList.add('event-hidden');
            eventsContainer.classList.add('events--single-event');
        }
        // 'both' shows everything, no changes needed

        // Configure RSVP event checkboxes
        if (guestEventType === 'both') {
            // Show event selection so guest can pick which to attend
            rsvpEventGroup.style.display = 'block';
            rsvpCeremonyLabel.style.display = 'flex';
            rsvpReceptionLabel.style.display = 'flex';
        } else if (guestEventType === 'ceremony') {
            // Only invited to ceremony, no need to choose
            rsvpEventGroup.style.display = 'none';
        } else if (guestEventType === 'reception') {
            // Only invited to reception, no need to choose
            rsvpEventGroup.style.display = 'none';
        }
    }

    applyEventFiltering();

    // ============================================================
    // COVER PARTICLES
    // ============================================================
    function createParticles() {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'cover__particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (4 + Math.random() * 4) + 's';
            particle.style.width = (2 + Math.random() * 4) + 'px';
            particle.style.height = particle.style.width;
            particle.style.opacity = 0.2 + Math.random() * 0.4;
            coverParticles.appendChild(particle);
        }
    }
    createParticles();

    // ============================================================
    // OPEN INVITATION (Cover Reveal)
    // ============================================================
    let musicPlaying = false;

    openBtn.addEventListener('click', () => {
        // Hide cover
        cover.classList.add('cover--hidden');
        document.body.style.overflow = 'auto';

        // Show main content
        mainContent.style.display = 'block';
        musicToggle.style.display = 'flex';

        // Start music
        playMusic();

        // Remove cover from DOM after animation
        setTimeout(() => {
            cover.style.display = 'none';
        }, 800);

        // Start scroll animations
        setTimeout(initScrollReveal, 300);
    });

    // Prevent scroll when cover is visible
    document.body.style.overflow = 'hidden';

    // ============================================================
    // MUSIC PLAYER
    // ============================================================
    function playMusic() {
        bgMusic.volume = 0.4;
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                musicPlaying = true;
                musicDisc.classList.add('spinning');
            }).catch(() => {
                musicPlaying = false;
                musicDisc.classList.remove('spinning');
            });
        }
    }

    function toggleMusic() {
        if (musicPlaying) {
            bgMusic.pause();
            musicPlaying = false;
            musicDisc.classList.remove('spinning');
        } else {
            playMusic();
        }
    }

    musicToggle.addEventListener('click', toggleMusic);

    // ============================================================
    // COUNTDOWN TIMER
    // ============================================================
    const countdownTarget = settings?.wedding?.countdownTarget || '2026-08-24T10:00:00';
    const weddingDate = new Date(countdownTarget).getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const diff = weddingDate - now;

        if (diff <= 0) {
            countDays.textContent = '00';
            countHours.textContent = '00';
            countMinutes.textContent = '00';
            countSeconds.textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        countDays.textContent = String(days).padStart(2, '0');
        countHours.textContent = String(hours).padStart(2, '0');
        countMinutes.textContent = String(minutes).padStart(2, '0');
        countSeconds.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ============================================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================================
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => observer.observe(el));
    }

    // ============================================================
    // GALLERY LIGHTBOX
    // ============================================================
    const galleryImages = [];
    galleryItems.forEach(item => {
        const img = item.querySelector('img');
        if (img) galleryImages.push(img.src);
    });

    let currentLightboxIndex = 0;

    function openLightbox(index) {
        currentLightboxIndex = index;
        lightboxImg.src = galleryImages[index];
        lightbox.classList.add('lightbox--active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('lightbox--active');
        document.body.style.overflow = 'auto';
    }

    function navigateLightbox(direction) {
        currentLightboxIndex += direction;
        if (currentLightboxIndex < 0) currentLightboxIndex = galleryImages.length - 1;
        if (currentLightboxIndex >= galleryImages.length) currentLightboxIndex = 0;
        lightboxImg.src = galleryImages[currentLightboxIndex];
        lightboxImg.style.transform = 'scale(0.9)';
        setTimeout(() => { lightboxImg.style.transform = 'scale(1)'; }, 50);
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));

    // Close lightbox on backdrop click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('lightbox--active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    // ============================================================
    // RSVP FORM
    // ============================================================
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Gather selected events
        let selectedEvents = [];
        if (guestEventType === 'both') {
            document.querySelectorAll('input[name="rsvpEvent"]:checked').forEach(cb => {
                selectedEvents.push(cb.value);
            });
        } else {
            selectedEvents = [guestEventType];
        }

        const formData = {
            name: document.getElementById('rsvpName').value,
            attendance: document.querySelector('input[name="attendance"]:checked')?.value,
            events: selectedEvents,
            guests: document.getElementById('rsvpGuests').value,
            message: document.getElementById('rsvpMessage').value,
            timestamp: new Date().toISOString()
        };

        // Store in localStorage
        const rsvps = JSON.parse(localStorage.getItem('wedding_rsvps') || '[]');
        rsvps.push(formData);
        localStorage.setItem('wedding_rsvps', JSON.stringify(rsvps));

        // Show success
        rsvpForm.style.display = 'none';
        rsvpSuccess.style.display = 'block';

        // If there's a message, also add it to wishes
        if (formData.message.trim()) {
            addWish(formData.name, formData.message);
        }
    });

    // ============================================================
    // WISHES / GUESTBOOK
    // ============================================================
    function getWishes() {
        return JSON.parse(localStorage.getItem('wedding_wishes') || '[]');
    }

    function saveWishes(wishes) {
        localStorage.setItem('wedding_wishes', JSON.stringify(wishes));
    }

    function addWish(name, message) {
        const wishes = getWishes();
        wishes.unshift({
            name,
            message,
            timestamp: new Date().toISOString()
        });
        saveWishes(wishes);
        renderWishes();
    }

    function renderWishes() {
        const wishes = getWishes();
        wishesList.innerHTML = '';

        if (wishes.length === 0) {
            wishesList.innerHTML = '<p style="text-align:center;color:#999;font-size:0.9rem;padding:20px;">No wishes yet. Be the first to send your wishes!</p>';
            return;
        }

        wishes.forEach(wish => {
            const card = document.createElement('div');
            card.className = 'wish-card';

            const initial = wish.name.charAt(0).toUpperCase();
            const timeAgo = getTimeAgo(new Date(wish.timestamp));

            card.innerHTML = `
        <div class="wish-card__header">
          <div class="wish-card__avatar">${initial}</div>
          <div>
            <div class="wish-card__name">${escapeHtml(wish.name)}</div>
            <div class="wish-card__time">${timeAgo}</div>
          </div>
        </div>
        <p class="wish-card__text">${escapeHtml(wish.message)}</p>
      `;

            wishesList.appendChild(card);
        });
    }

    wishForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('wishName').value.trim();
        const message = document.getElementById('wishMessage').value.trim();

        if (name && message) {
            addWish(name, message);
            wishForm.reset();
            showToast('Your wishes have been sent! 💕');
        }
    });

    // Render existing wishes on load
    renderWishes();

    // ============================================================
    // COPY TO CLIPBOARD
    // ============================================================
    document.querySelectorAll('.gift-card__copy').forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.getAttribute('data-copy');
            if (text) {
                navigator.clipboard.writeText(text).then(() => {
                    showToast('Copied to clipboard! 📋');
                }).catch(() => {
                    // Fallback
                    const textarea = document.createElement('textarea');
                    textarea.value = text;
                    document.body.appendChild(textarea);
                    textarea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textarea);
                    showToast('Copied to clipboard! 📋');
                });
            }
        });
    });

    // ============================================================
    // ADD TO GOOGLE CALENDAR
    // ============================================================
    addCalendarBtn.addEventListener('click', () => {
        const title = 'Wedding of Romeo & Juliet';
        const startDate = '20260824T100000';
        const endDate = '20260824T150000';
        const location = "St. Mary's Cathedral, Verona, Italy";
        const details = 'You are cordially invited to the wedding ceremony and reception of Romeo & Juliet.';

        const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDate}/${endDate}&location=${encodeURIComponent(location)}&details=${encodeURIComponent(details)}`;

        window.open(googleCalUrl, '_blank');
    });

    // ============================================================
    // BACK TO TOP
    // ============================================================
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ============================================================
    // TOAST NOTIFICATION
    // ============================================================
    let toastTimeout;
    function showToast(message) {
        toastText.textContent = message;
        toast.classList.add('toast--visible');

        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('toast--visible');
        }, 3000);
    }

    // ============================================================
    // UTILITY FUNCTIONS
    // ============================================================
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function getTimeAgo(date) {
        const now = new Date();
        const diffMs = now - date;
        const diffSec = Math.floor(diffMs / 1000);
        const diffMin = Math.floor(diffSec / 60);
        const diffHour = Math.floor(diffMin / 60);
        const diffDay = Math.floor(diffHour / 24);

        if (diffSec < 60) return 'Just now';
        if (diffMin < 60) return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
        if (diffHour < 24) return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
        if (diffDay < 30) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;

        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    // ============================================================
    // SMOOTH SECTION SCROLL (for internal navigation)
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
