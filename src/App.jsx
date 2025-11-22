import { useState } from 'react'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const churchInfo = {
    name: "Grace Community Church",
    tagline: "A Place to Belong",
    phone: "(555) 123-4567",
    email: "info@gracechurch.org",
    address: "123 Faith Avenue, Springfield, CA 90210"
  }

  const services = [
    { day: "Sunday", name: "Morning Worship", time: "9:00 AM & 11:00 AM" },
    { day: "Sunday", name: "Youth Service", time: "6:00 PM" },
    { day: "Wednesday", name: "Bible Study", time: "7:00 PM" }
  ]

  const announcements = [
    { title: "Easter Sunday Service", date: "Apr 20", desc: "Join us for a special celebration! Sunrise service at 6:30 AM." },
    { title: "Community Food Drive", date: "Apr 15-22", desc: "Bring non-perishable items to support local families in need." },
    { title: "Youth Camp Registration", date: "Now Open", desc: "Summer camp for ages 12-18. Sign up at the welcome desk." }
  ]

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", color: '#1e293b' }}>
      
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(10px)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100,
        borderBottom: '1px solid #e2e8f0'
      }}>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#7c3aed' }}>
          ✝️ {churchInfo.name}
        </h1>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#about" style={{ color: '#64748b', textDecoration: 'none', fontSize: '0.9rem', display: 'none' }}>About</a>
          <a href="#services" style={{ color: '#64748b', textDecoration: 'none', fontSize: '0.9rem', display: 'none' }}>Services</a>
          <a href="#give" style={{
            background: '#7c3aed',
            color: 'white',
            padding: '0.5rem 1.25rem',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: 600
          }}>Give</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '6rem 2rem 4rem',
        background: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1400&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white'
      }}>
        <div style={{ maxWidth: '800px' }}>
          <p style={{ fontSize: '1rem', letterSpacing: '0.2em', marginBottom: '1rem', opacity: 0.9 }}>
            WELCOME TO
          </p>
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 800, margin: '0 0 1rem', lineHeight: 1.1 }}>
            {churchInfo.name}
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 3vw, 1.75rem)', opacity: 0.9, marginBottom: '2rem' }}>
            {churchInfo.tagline}
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#services" style={{
              padding: '1rem 2rem',
              background: '#7c3aed',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '0.5rem',
              fontWeight: 600
            }}>
              Join Us Sunday
            </a>
            <a href="#about" style={{
              padding: '1rem 2rem',
              background: 'rgba(255,255,255,0.2)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '0.5rem',
              fontWeight: 600,
              border: '2px solid white'
            }}>
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section id="services" style={{ padding: '5rem 2rem', background: '#f8fafc' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#7c3aed', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>JOIN US</p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '3rem' }}>Service Times</h2>
          
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {services.map((s, i) => (
              <div key={i} style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                border: '1px solid #e2e8f0'
              }}>
                <p style={{ color: '#7c3aed', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.5rem' }}>{s.day}</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>{s.name}</h3>
                <p style={{ fontSize: '1.5rem', color: '#64748b' }}>{s.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#7c3aed', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>ABOUT US</p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Our Mission</h2>
          <p style={{ fontSize: '1.25rem', color: '#64748b', lineHeight: 1.8, marginBottom: '2rem' }}>
            We are a community of believers committed to sharing God's love with everyone. 
            Whether you're exploring faith for the first time or looking for a church family, 
            you'll find a warm welcome here. Come as you are — everyone belongs.
          </p>
          <img 
            src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800&q=80" 
            alt="Community" 
            style={{ width: '100%', borderRadius: '1rem', maxHeight: '400px', objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* Bulletin Board / Announcements */}
      <section style={{ padding: '5rem 2rem', background: '#7c3aed', color: 'white' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem', opacity: 0.8 }}>STAY CONNECTED</p>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>Announcements</h2>
          </div>
          
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {announcements.map((a, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.1)',
                padding: '1.5rem 2rem',
                borderRadius: '1rem',
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'flex-start'
              }}>
                <div style={{
                  background: 'white',
                  color: '#7c3aed',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.5rem',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  whiteSpace: 'nowrap'
                }}>
                  {a.date}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>{a.title}</h3>
                  <p style={{ opacity: 0.9, lineHeight: 1.6 }}>{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Give Section */}
      <section id="give" style={{ padding: '5rem 2rem', background: '#f8fafc', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <p style={{ color: '#7c3aed', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>SUPPORT OUR MISSION</p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Give Online</h2>
          <p style={{ color: '#64748b', marginBottom: '2rem', lineHeight: 1.7 }}>
            Your generosity helps us serve our community and spread hope. Thank you for your faithful support.
          </p>
          <a href="#" style={{
            display: 'inline-block',
            padding: '1rem 3rem',
            background: '#7c3aed',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '0.5rem',
            fontWeight: 600,
            fontSize: '1.1rem'
          }}>
            Give Now
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ color: '#7c3aed', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>VISIT US</p>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>Get In Touch</h2>
          </div>
          
          <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📍</div>
              <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Address</h3>
              <p style={{ color: '#64748b' }}>{churchInfo.address}</p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📞</div>
              <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Phone</h3>
              <p style={{ color: '#64748b' }}>{churchInfo.phone}</p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>✉️</div>
              <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Email</h3>
              <p style={{ color: '#64748b' }}>{churchInfo.email}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: '#1e293b',
        color: 'white',
        padding: '3rem 2rem',
        textAlign: 'center'
      }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>✝️ {churchInfo.name}</h3>
        <p style={{ opacity: 0.7, marginBottom: '1.5rem' }}>{churchInfo.tagline}</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '2rem' }}>
          <a href="#" style={{ color: 'white', opacity: 0.7, fontSize: '1.5rem' }}>📘</a>
          <a href="#" style={{ color: 'white', opacity: 0.7, fontSize: '1.5rem' }}>📺</a>
          <a href="#" style={{ color: 'white', opacity: 0.7, fontSize: '1.5rem' }}>📷</a>
        </div>
        <p style={{ opacity: 0.5, fontSize: '0.85rem' }}>© 2025 {churchInfo.name}. All rights reserved.</p>
        <p style={{ opacity: 0.4, fontSize: '0.75rem', marginTop: '0.5rem' }}>Website by Tony Kioko</p>
      </footer>
    </div>
  )
}

export default App