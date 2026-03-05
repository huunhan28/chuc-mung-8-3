import { useEffect, useRef } from 'react'
import { useCountdown } from '../hooks/useCountdown'

const TARGET_DATE = '2026-03-08T00:00:00+07:00'

export default function Hero() {
  const { timeLeft, isPast } = useCountdown(TARGET_DATE)
  const sparklesRef = useRef(null)

  useEffect(() => {
    const container = sparklesRef.current
    if (!container) return
    const COLORS = ['#ffd54f', '#f48fb1', '#ce93d8', '#80cbc4', '#fff']
    for (let i = 0; i < 30; i++) {
      const sparkle = document.createElement('div')
      sparkle.classList.add('sparkle')
      sparkle.style.left = Math.random() * 100 + '%'
      sparkle.style.top = Math.random() * 100 + '%'
      sparkle.style.animationDelay = Math.random() * 3 + 's'
      sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's'
      sparkle.style.background = COLORS[Math.floor(Math.random() * COLORS.length)]
      container.appendChild(sparkle)
    }
  }, [])

  const handleCtaClick = (e) => {
    e.preventDefault()
    document.getElementById('leadership')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-pattern" />
      <div className="hero-orbs">
        <div className="hero-orb" />
        <div className="hero-orb" />
        <div className="hero-orb" />
        <div className="hero-orb" />
      </div>
      <div className="sparkle-container" ref={sparklesRef} />
      <div className="hero-content">
        <div className="hero-badge">
          <span className="dot" />
          Vietnam International Bank
        </div>
        <p className="hero-date">Ngày 8 tháng 3 năm 2026</p>
        <h1>
          Chúc Mừng <span className="highlight text-gradient">Ngày 8/3</span><br />
          Ngày Quốc tế Phụ nữ!
        </h1>
        <p className="hero-subtitle">
          Cảm ơn những người phụ nữ tuyệt vời đã làm nên sức sống và thành công của{' '}
          <strong style={{ color: 'var(--pink-deep)' }}>VIB – Vietnam International Bank</strong>! 💐
        </p>
        <a href="#leadership" className="hero-cta" onClick={handleCtaClick}>
          Xem lời chúc từ Ban Lãnh đạo
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </a>

        <div className="hero-countdown">
          {isPast ? (
            <div className="happy-badge">🎉 Happy Women's Day 2026! 🌸</div>
          ) : timeLeft ? (
            <>
              <p className="countdown-label">⏳ Đếm ngược đến ngày 8/3</p>
              <div className="countdown-boxes">
                {[
                  { value: timeLeft.days, label: 'Ngày' },
                  { value: String(timeLeft.hours).padStart(2, '0'), label: 'Giờ' },
                  { value: String(timeLeft.minutes).padStart(2, '0'), label: 'Phút' },
                  { value: String(timeLeft.seconds).padStart(2, '0'), label: 'Giây' },
                ].map(({ value, label }) => (
                  <div className="countdown-box" key={label}>
                    <div className="number">{value}</div>
                    <div className="label">{label}</div>
                  </div>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </section>
  )
}
