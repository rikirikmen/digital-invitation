import { Link } from 'react-router-dom'
import './Landing.css'

export default function Landing() {
  const features = [
    {
      icon: '🎨',
      title: 'Beautiful Templates',
      description: 'Choose from a collection of professionally designed wedding invitation templates'
    },
    {
      icon: '📱',
      title: 'Mobile Friendly',
      description: 'Invitations look stunning on any device - desktop, tablet, or smartphone'
    },
    {
      icon: '💌',
      title: 'Easy RSVP',
      description: 'Guests can quickly respond with just a few clicks'
    },
    {
      icon: '📊',
      title: 'Guest Tracking',
      description: 'Track RSVPs in real-time and manage your guest list effortlessly'
    },
    {
      icon: '💬',
      title: 'WhatsApp Integration',
      description: 'Send personalized invitation links directly to your guests via WhatsApp'
    },
    {
      icon: '🎵',
      title: 'Music & Media',
      description: 'Add background music and create a beautiful gallery for your memories'
    }
  ]

  const templates = [
    {
      name: 'Elegant Classic',
      description: 'Timeless elegance with gold accents',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop',
      category: 'Free'
    },
    {
      name: 'Modern Minimal',
      description: 'Clean and contemporary design',
      image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=300&fit=crop',
      category: 'Free'
    },
    {
      name: 'Rustic Charm',
      description: 'Earthy tones with botanical elements',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=300&fit=crop',
      category: 'Premium'
    },
    {
      name: 'Glamour Luxe',
      description: 'Dark theme with metallic accents',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&h=300&fit=crop',
      category: 'Premium'
    }
  ]

  const pricingPlans = [
    {
      name: 'Free',
      price: 'IDR 0',
      period: 'forever',
      features: [
        '1 active invitation',
        'Up to 50 guests',
        '2 basic templates',
        'Basic customization',
        'RSVP management',
        'Wedding invitation watermark'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Premium',
      price: 'IDR 199.000',
      period: '/year',
      features: [
        'Unlimited invitations',
        'Unlimited guests',
        'All templates',
        'Full customization',
        'Remove watermark',
        'Priority support',
        'Custom domain',
        'Analytics dashboard'
      ],
      cta: 'Go Premium',
      popular: true
    }
  ]

  const faqs = [
    {
      question: 'How do I create a wedding invitation?',
      answer: 'Simply sign up, create your invitation, choose a template, fill in your details, add your guests, and share the link!'
    },
    {
      question: 'Can I edit my invitation after publishing?',
      answer: 'Yes! You can edit all details anytime. Changes will be reflected immediately on your invitation page.'
    },
    {
      question: 'How do guests RSVP?',
      answer: 'Guests receive a personalized link via WhatsApp or email. They can RSVP with just one click and optionally leave a message.'
    },
    {
      question: 'Is there a limit on how many guests I can add?',
      answer: 'The free plan allows up to 50 guests. Premium plan has unlimited guests.'
    },
    {
      question: 'Can I use my own custom domain?',
      answer: 'Yes! Premium subscribers can connect their own domain for a professional look.'
    }
  ]

  const handleWhatsApp = () => {
    const message = 'Hi! I\'m interested in creating a wedding invitation. Can you help me?'
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <div className="landing">
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="container">
          <div className="landing-nav__content">
            <Link to="/" className="landing-nav__logo">
              💒 <span>Wedding Invite</span>
            </Link>
            <div className="landing-nav__links">
              <a href="#features">Features</a>
              <a href="#templates">Templates</a>
              <a href="#pricing">Pricing</a>
              <a href="#faq">FAQ</a>
            </div>
            <div className="landing-nav__actions">
              <Link to="/login" className="btn btn--outline">Login</Link>
              <button onClick={handleWhatsApp} className="btn btn--primary">Contact Us</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero__particles" id="heroParticles"></div>
        <div className="container">
          <div className="hero__content">
            <div className="hero__badge">✨ Create Beautiful Wedding Invitations</div>
            <h1 className="hero__title">
              Share Your Love Story<br />
              <span className="hero__title--accent">In Style</span>
            </h1>
            <p className="hero__subtitle">
              Create stunning digital wedding invitations that your guests will love. 
              Easy to create, beautiful to share, and simple to manage.
            </p>
            <div className="hero__actions">
              <Link to="/login" className="btn btn--primary btn--lg">
                Get Started
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <button onClick={handleWhatsApp} className="btn btn--outline btn--lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </button>
            </div>
            <div className="hero__stats">
              <div className="hero__stat">
                <span className="hero__stat-value">10,000+</span>
                <span className="hero__stat-label">Invitations Sent</span>
              </div>
              <div className="hero__stat">
                <span className="hero__stat-value">50,000+</span>
                <span className="hero__stat-label">Happy Guests</span>
              </div>
              <div className="hero__stat">
                <span className="hero__stat-value">4.9/5</span>
                <span className="hero__stat-label">Rating</span>
              </div>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__phone">
              <div className="hero__phone-screen">
                <div className="hero__phone-preview">
                  <div className="preview-cover">
                    <p className="preview-label">The Wedding of</p>
                    <h3 className="preview-names">Riki & Sari</h3>
                    <button className="preview-btn">Open Invitation</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero__decoration hero__decoration--1"></div>
            <div className="hero__decoration hero__decoration--2"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Features</span>
            <h2 className="section-title">Everything You Need</h2>
            <p className="section-subtitle">
              Create stunning digital invitations with all the features you need
            </p>
          </div>
          <div className="features__grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-card__icon">{feature.icon}</div>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="templates">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Templates</span>
            <h2 className="section-title">Choose Your Style</h2>
            <p className="section-subtitle">
              Select from our collection of professionally designed templates
            </p>
          </div>
          <div className="templates__grid">
            {templates.map((template, index) => (
              <div key={index} className={`template-card ${template.category === 'Premium' ? 'template-card--premium' : ''}`}>
                <div className="template-card__image">
                  <img src={template.image} alt={template.name} />
                  <div className="template-card__badge">{template.category}</div>
                </div>
                <div className="template-card__content">
                  <h3 className="template-card__title">{template.name}</h3>
                  <p className="template-card__description">{template.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="templates__cta">
            <button onClick={handleWhatsApp} className="btn btn--outline">
              Request Custom Template
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">How It Works</span>
            <h2 className="section-title">Create in 3 Easy Steps</h2>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step__number">1</div>
              <h3 className="step__title">Choose a Template</h3>
              <p className="step__description">Select from our beautiful collection of wedding invitation designs</p>
            </div>
            <div className="step__connector"></div>
            <div className="step">
              <div className="step__number">2</div>
              <h3 className="step__title">Add Your Details</h3>
              <p className="step__description">Fill in your names, wedding date, venue, and personal message</p>
            </div>
            <div className="step__connector"></div>
            <div className="step">
              <div className="step__number">3</div>
              <h3 className="step__title">Share with Guests</h3>
              <p className="step__description">Send personalized links via WhatsApp and track RSVPs in real-time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Pricing</span>
            <h2 className="section-title">Simple, Transparent Pricing</h2>
            <p className="section-subtitle">
              Choose the plan that works best for you
            </p>
          </div>
          <div className="pricing__grid">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`pricing-card ${plan.popular ? 'pricing-card--popular' : ''}`}>
                {plan.popular && <div className="pricing-card__badge">Most Popular</div>}
                <h3 className="pricing-card__name">{plan.name}</h3>
                <div className="pricing-card__price">
                  <span className="pricing-card__amount">{plan.price}</span>
                  <span className="pricing-card__period">{plan.period}</span>
                </div>
                <ul className="pricing-card__features">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button onClick={handleWhatsApp} className={`btn ${plan.popular ? 'btn--primary' : 'btn--outline'} btn--full`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="faq__list">
            {faqs.map((faq, index) => (
              <details key={index} className="faq-item">
                <summary className="faq-item__question">{faq.question}</summary>
                <p className="faq-item__answer">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta__content">
            <h2 className="cta__title">Ready to Create Your Invitation?</h2>
            <p className="cta__subtitle">
              Join thousands of couples who have created beautiful digital invitations
            </p>
            <div className="cta__actions">
              <Link to="/login" className="btn btn--primary btn--lg">
                Get Started Now
              </Link>
              <button onClick={handleWhatsApp} className="btn btn--outline btn--lg">
                Have Questions?
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer__content">
            <div className="footer__brand">
              <div className="footer__logo">💒 Wedding Invite</div>
              <p className="footer__tagline">Beautiful digital invitations for your special day</p>
            </div>
            <div className="footer__links">
              <div className="footer__column">
                <h4>Product</h4>
                <a href="#features">Features</a>
                <a href="#templates">Templates</a>
                <a href="#pricing">Pricing</a>
              </div>
              <div className="footer__column">
                <h4>Company</h4>
                <a href="#faq">FAQ</a>
                <button onClick={handleWhatsApp}>Contact</button>
              </div>
              <div className="footer__column">
                <h4>Legal</h4>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
              </div>
            </div>
          </div>
          <div className="footer__bottom">
            <p>&copy; 2026 Wedding Invite. All rights reserved.</p>
            <div className="footer__social">
              <a href="#" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" aria-label="WhatsApp">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
