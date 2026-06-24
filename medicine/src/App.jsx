import { useState } from 'react'
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import './App.css'

/* ════════════════════════════════════════════════════════════
   DATA
════════════════════════════════════════════════════════════ */
const PRODUCTS = [
  { id: 1,  name: 'Vitamin C 1000mg',      category: 'Vitamins',     price: 349,  mrp: 499,  img: '💊', rating: 4.5, reviews: 1204, badge: 'Bestseller', badgeType: 'amber', desc: 'Boosts immunity & skin health. Effervescent tablets, 60 count.' },
  { id: 2,  name: 'Omega-3 Fish Oil',       category: 'Supplements',  price: 599,  mrp: 799,  img: '🐟', rating: 4.3, reviews: 874,  badge: 'Top Rated',  badgeType: 'green', desc: 'Supports heart & brain health. 1000mg EPA+DHA per capsule, 90 softgels.' },
  { id: 3,  name: 'Digital Thermometer',    category: 'Devices',      price: 299,  mrp: 450,  img: '🌡️', rating: 4.7, reviews: 3120, badge: 'Popular',    badgeType: '',      desc: 'Fast 10-sec reading. Memory recall, fever alert, waterproof tip.' },
  { id: 4,  name: 'BP Monitor (Auto)',      category: 'Devices',      price: 1899, mrp: 2499, img: '❤️', rating: 4.6, reviews: 2081, badge: "Doctor's Choice", badgeType: 'amber', desc: 'Clinically validated. Large cuff, irregular heartbeat detection, USB charge.' },
  { id: 5,  name: 'Multivitamin Daily',     category: 'Vitamins',     price: 449,  mrp: 549,  img: '🌿', rating: 4.4, reviews: 560,  badge: null, badgeType: '', desc: '23 essential vitamins & minerals. Once-a-day formula, 60 tablets.' },
  { id: 6,  name: 'Hand Sanitizer 500ml',   category: 'Hygiene',      price: 199,  mrp: 249,  img: '🧴', rating: 4.2, reviews: 2300, badge: 'Essential',  badgeType: '',      desc: '99.9% germ kill. Moisturising formula with aloe vera, non-sticky.' },
  { id: 7,  name: 'Protein Whey Powder',    category: 'Supplements',  price: 1799, mrp: 2299, img: '🏋️', rating: 4.5, reviews: 988,  badge: 'Gym Pick',   badgeType: 'green', desc: '25g protein per serve. Chocolate flavour, no artificial sweeteners, 1 kg.' },
  { id: 8,  name: 'Pulse Oximeter',         category: 'Devices',      price: 799,  mrp: 999,  img: '🩺', rating: 4.8, reviews: 4520, badge: 'Top Rated',  badgeType: 'amber', desc: 'SpO2 + pulse rate. OLED display, auto-off, includes batteries & lanyard.' },
  { id: 9,  name: 'Probiotic Capsules',     category: 'Supplements',  price: 549,  mrp: 699,  img: '🦠', rating: 4.3, reviews: 430,  badge: null, badgeType: '', desc: '10 billion CFU, 6 strains. Improves gut health & digestion, 30 caps.' },
  { id: 10, name: 'First Aid Kit',          category: 'Hygiene',      price: 649,  mrp: 799,  img: '🩹', rating: 4.6, reviews: 720,  badge: 'Home Must',  badgeType: '',      desc: '32-piece kit. Bandages, antiseptic, gauze, tweezers. Portable zip case.' },
  { id: 11, name: 'Calcium + D3 Tabs',      category: 'Vitamins',     price: 379,  mrp: 499,  img: '🦴', rating: 4.4, reviews: 315,  badge: null, badgeType: '', desc: 'Strengthens bones & teeth. 60 chewable tablets, vanilla flavour.' },
  { id: 12, name: 'Knee Support Brace',     category: 'Devices',      price: 499,  mrp: 699,  img: '🦵', rating: 4.5, reviews: 1100, badge: 'Physio Approved', badgeType: 'green', desc: 'Adjustable compression. Neoprene, anti-slip, fits left & right knee.' },
]

const CATEGORIES = ['All', ...new Set(PRODUCTS.map(p => p.category))]

/* ── Helpers ── */
const discountPct = (mrp, price) => Math.round(((mrp - price) / mrp) * 100)

function StarRating({ rating }) {
  return (
    <span className="prod-stars">
      {Array.from({ length: 5 }, (_, i) => {
        if (i < Math.floor(rating)) return '★'
        if (i < rating)             return '½'
        return '☆'
      }).join('')}
    </span>
  )
}

/* ════════════════════════════════════════════════════════════
   NAVBAR
════════════════════════════════════════════════════════════ */
function Navbar({ cartCount, onCartOpen }) {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo">
          💊 Medi<span className="logo-text-dark">Shop</span>
        </NavLink>

        <div className="navbar-links">
          <NavLink to="/"        end className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Home</NavLink>
          <NavLink to="/products"    className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Products</NavLink>
          <NavLink to="/about"       className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>About</NavLink>
          <NavLink to="/contact"     className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Contact</NavLink>

          <button className="nav-cart-btn" onClick={onCartOpen}>
            🛒 Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </nav>
  )
}

/* ════════════════════════════════════════════════════════════
   PRODUCT CARD
════════════════════════════════════════════════════════════ */
function ProductCard({ product, onAdd, isAdded }) {
  const { img, name, category, badge, badgeType, rating, reviews, price, mrp, desc } = product

  return (
    <div className="prod-card">
      <div className="prod-emoji-wrap">{img}</div>

      {badge && (
        <span className={`prod-badge ${badgeType}`}>{badge}</span>
      )}

      <div>
        <div className="prod-name">{name}</div>
        <div className="prod-category">{category}</div>
      </div>

      <div className="prod-rating">
        <StarRating rating={rating} />
        <span className="prod-reviews">({reviews.toLocaleString()})</span>
      </div>

      <div className="prod-price-row">
        <span className="prod-price">₹{price.toLocaleString()}</span>
        <span className="prod-mrp">₹{mrp.toLocaleString()}</span>
        <span className="prod-discount">{discountPct(mrp, price)}% off</span>
      </div>

      <p className="prod-desc">{desc}</p>

      <button
        className={`add-btn ${isAdded ? 'added' : ''}`}
        onClick={() => onAdd(product)}
      >
        {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
      </button>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════
   CART DRAWER
════════════════════════════════════════════════════════════ */
function CartDrawer({ cart, onClose, onQtyChange }) {
  const itemCount = cart.reduce((s, i) => s + i.qty, 0)
  const subtotal  = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const shipping  = subtotal >= 499 ? 0 : 49

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer">

        <div className="cart-header">
          <h2>🛒 Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})</h2>
          <button className="cart-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty-state">
              <div className="cart-empty-icon">🛒</div>
              <p>Your cart is empty.<br />Add some products!</p>
            </div>
          ) : (
            cart.map(item => (
              <div className="cart-item-card" key={item.id}>
                <div className="cart-item-emoji">{item.img}</div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-unit">₹{item.price} each</div>
                  <div className="qty-controls">
                    <button className="qty-btn" onClick={() => onQtyChange(item.id, -1)}>−</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => onQtyChange(item.id,  1)}>+</button>
                  </div>
                </div>
                <div className="cart-item-price">₹{(item.price * item.qty).toLocaleString()}</div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="cart-subtotal">
              <span>Shipping</span>
              <span>{shipping === 0 ? '🎉 Free' : `₹${shipping}`}</span>
            </div>
            <div className="cart-total-row">
              <span>Total</span>
              <span>₹{(subtotal + shipping).toLocaleString()}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout →</button>
          </div>
        )}

      </div>
    </>
  )
}

/* ════════════════════════════════════════════════════════════
   TOAST
════════════════════════════════════════════════════════════ */
function Toast({ message }) {
  if (!message) return null
  return <div className="toast">{message}</div>
}

/* ════════════════════════════════════════════════════════════
   PAGE: HOME
════════════════════════════════════════════════════════════ */
function HomePage({ onAdd, addedIds }) {
  const navigate = useNavigate()
  const featured  = PRODUCTS.slice(0, 6)
  const trending  = PRODUCTS.slice(0, 8)

  return (
    <div className="page">

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-eyebrow">India's Trusted Health Store</div>
          <h1 className="hero-title">
            Your Health,<br />
            Our <span>Priority 💚</span>
          </h1>
          <p className="hero-subtitle">
            Shop 500+ genuine medicines, wellness supplements & medical devices.
            Fast delivery. Always authentic. Pharmacist-verified.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => navigate('/products')}>
              Shop Now →
            </button>
            <button className="btn-outline" onClick={() => navigate('/about')}>
              Our Story
            </button>
          </div>
        </div>
        <div className="hero-visual">🏥</div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-grid">
        {[
          { num: '500+',  label: 'Products Available' },
          { num: '2M+',   label: 'Happy Customers' },
          { num: '100%',  label: 'Genuine Products' },
          { num: '24hr',  label: 'Fast Delivery' },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-number">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </section>

      {/* ── Featured Picks ── */}
      <section>
        <div className="section-head">
          <h2 className="section-title">⚡ Flash Picks</h2>
          <div className="section-line" />
        </div>
        <div className="featured-strip">
          {featured.map(p => (
            <div className="feat-card" key={p.id} onClick={() => navigate('/products')}>
              <div className="feat-card-icon">{p.img}</div>
              <div className="feat-card-name">{p.name}</div>
              <div className="feat-card-price">₹{p.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Trending ── */}
      <section>
        <div className="section-head">
          <h2 className="section-title">🔥 Trending Now</h2>
          <div className="section-line" />
        </div>
        <div className="products-grid">
          {trending.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={onAdd}
              isAdded={addedIds.includes(p.id)}
            />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <button className="btn-primary" onClick={() => navigate('/products')}>
            View All Products →
          </button>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <div className="cta-banner">
        <div className="cta-banner-text">
          <h2>Free shipping on orders above ₹499 🚚</h2>
          <p>Pan-India delivery. Same-day dispatch from 12 fulfilment centres.</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/products')}>
          Shop Now
        </button>
      </div>

    </div>
  )
}

/* ════════════════════════════════════════════════════════════
   PAGE: PRODUCTS
════════════════════════════════════════════════════════════ */
function ProductsPage({ onAdd, addedIds }) {
  const [category, setCategory] = useState('All')
  const [query,    setQuery]    = useState('')

  const filtered = PRODUCTS.filter(p => {
    const matchCat = category === 'All' || p.category === category
    const matchQ   = p.name.toLowerCase().includes(query.toLowerCase()) ||
                     p.category.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQ
  })

  return (
    <div className="page">
      <div className="page-header">
        <h1>All Products</h1>
        <p>Browse our complete range of health &amp; wellness products</p>
      </div>

      {/* Search */}
      <div className="search-bar">
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="Search products, categories…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <span className="search-count">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Category Filters */}
      <div className="cat-filters">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`cat-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔎</div>
          <p>No products found for "<strong>{query}</strong>"</p>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={onAdd}
              isAdded={addedIds.includes(p.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

/* ════════════════════════════════════════════════════════════
   PAGE: ABOUT
════════════════════════════════════════════════════════════ */
function AboutPage() {
  const [openFaq, setOpenFaq] = useState(null)

  const values = [
    { icon: '✅', title: '100% Authentic',   desc: 'Every product is sourced directly from licensed manufacturers. We guarantee genuine products, always.' },
    { icon: '🚚', title: 'Fast Delivery',     desc: 'Same-day dispatch from our network of 12 fulfilment centres across India. Delivery in 24–48 hrs.' },
    { icon: '💬', title: 'Expert Support',    desc: 'Pharmacists available 24/7 on chat, call, or WhatsApp to answer any health or product query.' },
    { icon: '♻️', title: 'Eco Packaging',     desc: 'All packaging is fully recyclable. We have been carbon-neutral since 2023 and counting.' },
  ]

  const team = [
    { avatar: '👨‍⚕️', name: 'Dr. Arjun Mehta',  role: 'Co-Founder & Chief Pharmacist' },
    { avatar: '👩‍💼', name: 'Priya Sharma',      role: 'CEO & Head of Operations' },
    { avatar: '👨‍💻', name: 'Rohan Kapoor',      role: 'CTO & Engineering Lead' },
    { avatar: '👩‍🔬', name: 'Dr. Nisha Rao',     role: 'Head of Quality Assurance' },
  ]

  const milestones = [
    { year: '2018', label: 'Founded in Mumbai with 50 products' },
    { year: '2020', label: 'Expanded pan-India — 1 lakh orders' },
    { year: '2022', label: 'Launched same-day delivery in 8 cities' },
    { year: '2024', label: '2M+ customers. 500+ products. Going global.' },
  ]

  const faqs = [
    { q: 'Are all products 100% genuine?', a: 'Yes. Every product on MediShop is sourced directly from licensed manufacturers and distributors. We do not sell grey-market or counterfeit goods.' },
    { q: 'Do you accept prescriptions online?', a: 'Yes. You can upload a prescription during checkout or WhatsApp it to our pharmacist team. Prescription medicines are only dispatched after verification.' },
    { q: 'What is your return policy?', a: 'We offer a 7-day return policy on sealed, unopened products. Medicines and devices are covered. Please contact support to initiate a return.' },
    { q: 'How fast is delivery?', a: 'Most orders ship within 24 hours. Delivery takes 1–3 business days depending on your location. Same-day delivery is available in select cities.' },
  ]

  return (
    <div className="page">

      {/* About Hero */}
      <div className="about-hero">
        <h1>Trusted Since 2018 💚</h1>
        <p>
          MediShop was built with one mission: make authentic healthcare products accessible to every
          Indian household — fast, affordable, and backed by real pharmacists.
        </p>
      </div>

      {/* Values */}
      <div className="section-head">
        <h2 className="section-title">What We Stand For</h2>
        <div className="section-line" />
      </div>
      <div className="values-grid">
        {values.map(v => (
          <div className="value-card" key={v.title}>
            <div className="value-icon">{v.icon}</div>
            <div className="value-title">{v.title}</div>
            <div className="value-desc">{v.desc}</div>
          </div>
        ))}
      </div>

      {/* Milestones */}
      <div className="section-head">
        <h2 className="section-title">Our Journey</h2>
        <div className="section-line" />
      </div>
      <div className="milestones">
        {milestones.map(m => (
          <div className="milestone-card" key={m.year}>
            <div className="milestone-year">{m.year}</div>
            <div className="milestone-label">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Team */}
      <div className="section-head">
        <h2 className="section-title">Meet the Team</h2>
        <div className="section-line" />
      </div>
      <div className="team-grid">
        {team.map(t => (
          <div className="team-card" key={t.name}>
            <div className="team-avatar">{t.avatar}</div>
            <div className="team-name">{t.name}</div>
            <div className="team-role">{t.role}</div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="section-head" style={{ marginTop: 48 }}>
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="section-line" />
      </div>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <div
            key={i}
            className={`faq-item ${openFaq === i ? 'open' : ''}`}
            onClick={() => setOpenFaq(openFaq === i ? null : i)}
          >
            <div className="faq-question">
              {f.q}
              <span className="faq-chevron">▼</span>
            </div>
            <div className="faq-answer">{f.a}</div>
          </div>
        ))}
      </div>

    </div>
  )
}

/* ════════════════════════════════════════════════════════════
   PAGE: CONTACT
════════════════════════════════════════════════════════════ */
function ContactPage() {
  const [sent,    setSent]   = useState(false)
  const [form,    setForm]   = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  const contactItems = [
    { icon: '📞', label: 'Phone',    value: '+91 98765 43210' },
    { icon: '✉️', label: 'Email',    value: 'support@medishop.in' },
    { icon: '📍', label: 'Address',  value: '42 Health Park, Bandra West, Mumbai 400050' },
    { icon: '🕐', label: 'Hours',    value: 'Mon–Sat: 8 AM – 10 PM IST' },
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1>Get in Touch</h1>
        <p>Our pharmacy team is here to help — we typically reply within 2 hours.</p>
      </div>

      <div className="contact-grid">

        {/* Left: Info Panel */}
        <div className="contact-info-panel">
          <h2>Contact Info</h2>
          <p>Reach us through any channel that works best for you.</p>

          {contactItems.map(item => (
            <div className="contact-item" key={item.label}>
              <span className="contact-item-icon">{item.icon}</span>
              <div>
                <div className="contact-item-label">{item.label}</div>
                <div className="contact-item-value">{item.value}</div>
              </div>
            </div>
          ))}

          <div className="contact-socials">
            {['📘', '📸', '🐦', '💬'].map((s, i) => (
              <button className="social-btn" key={i}>{s}</button>
            ))}
          </div>
        </div>

        {/* Right: Form */}
        <div className="contact-form-panel">
          {sent ? (
            <div className="form-success">
              <div className="form-success-icon">✅</div>
              <h3>Message Sent!</h3>
              <p>Thank you, {form.name || 'there'}! We'll get back to you within 2 hours on <strong>{form.email || 'your email'}</strong>.</p>
              <button className="btn-primary" onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }}>
                Send Another Message
              </button>
            </div>
          ) : (
            <>
              <h2>Send a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name" name="name" required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="you@email.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone" name="phone" type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="subject">Subject *</label>
                    <select id="subject" name="subject" required value={form.subject} onChange={handleChange}>
                      <option value="">Select a topic…</option>
                      <option>Order / Delivery</option>
                      <option>Product Query</option>
                      <option>Returns &amp; Refunds</option>
                      <option>Prescription Upload</option>
                      <option>Bulk / B2B Order</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message" name="message" required
                    placeholder="How can we help you today?"
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Send Message →
                </button>
              </form>
            </>
          )}
        </div>

      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════
   FOOTER
════════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">💊 Medi<span>Shop</span></div>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Shipping Info</a>
          <a href="#">Returns</a>
        </div>
      </div>
      <div className="footer-copy">
        © 2024 MediShop — India's Most Trusted Online Pharmacy. All rights reserved. FSSAI Licensed.
      </div>
    </footer>
  )
}

/* ════════════════════════════════════════════════════════════
   APP ROOT
════════════════════════════════════════════════════════════ */
export default function App() {
  const [cart,      setCart]      = useState([])
  const [cartOpen,  setCartOpen]  = useState(false)
  const [toast,     setToast]     = useState('')
  const [addedMap,  setAddedMap]  = useState({})

  const showToast = msg => {
    setToast(msg)
    setTimeout(() => setToast(''), 2200)
  }

  const handleAdd = product => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      return exists
        ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...product, qty: 1 }]
    })
    setAddedMap(m => ({ ...m, [product.id]: true }))
    setTimeout(() => setAddedMap(m => ({ ...m, [product.id]: false })), 1600)
    showToast(`✅ ${product.name} added to cart`)
  }

  const handleQtyChange = (id, delta) => {
    setCart(prev =>
      prev
        .map(i => i.id === id ? { ...i, qty: i.qty + delta } : i)
        .filter(i => i.qty > 0)
    )
  }

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const addedIds  = Object.keys(addedMap).filter(id => addedMap[id]).map(Number)

  return (
    <div className="app-wrapper">
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <main className="page-content">
        <Routes>
          <Route path="/"        element={<HomePage     onAdd={handleAdd} addedIds={addedIds} />} />
          <Route path="/products" element={<ProductsPage onAdd={handleAdd} addedIds={addedIds} />} />
          <Route path="/about"   element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />

      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onQtyChange={handleQtyChange}
        />
      )}

      <Toast message={toast} />
    </div>
  )
}