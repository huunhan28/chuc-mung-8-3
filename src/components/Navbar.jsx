import { useEffect, useState } from 'react'

export default function Navbar({ isDark, toggleDark }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <a href="#" className="nav-logo">
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" fill="url(#logoGrad)" />
            <text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle" fill="white" fontFamily="Arial" fontWeight="700" fontSize="10">VIB</text>
            <defs>
              <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
                <stop stopColor="#0066b3" />
                <stop offset="1" stopColor="#00a650" />
              </linearGradient>
            </defs>
          </svg>
          <span className="full-name">VIB</span>
          <span style={{ color: 'var(--text-light)', fontWeight: 400, fontSize: '0.85rem' }}>| 8/3</span>
        </a>
        <div className="nav-actions">
          <button className="btn-icon" onClick={toggleDark} title="Chế độ tối/sáng" aria-label="Toggle dark mode">
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}
