import { useRef } from 'react'
import { quotes } from '../data/quotes'

const delayClasses = ['animate-delay-1', 'animate-delay-2', 'animate-delay-3', 'animate-delay-4']

export default function Quotes() {
  return (
    <section className="quotes-section section-padding" id="quotes">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-icon">💬</div>
          <h2 className="text-gradient">Lời chúc yêu thương từ 14 anh em</h2>
          <p>Gửi đến các chị em xinh đẹp tuyệt vời của team mình! 🌷</p>
          <div className="section-divider" />
        </div>
        <div className="quotes-grid">
          {quotes.map((q, i) => (
            <QuoteCard key={q.id} quote={q} delayClass={delayClasses[i % 4]} />
          ))}
        </div>
      </div>
    </section>
  )
}

function QuoteCard({ quote, delayClass }) {
  const cardRef = useRef(null)

  const handleMouseEnter = () => {
    const dots = cardRef.current?.querySelectorAll('.confetti-dot')
    dots?.forEach(dot => {
      dot.style.animation = 'none'
      void dot.offsetWidth
      dot.style.animation = 'confettiBurst 0.8s ease forwards'
    })
  }

  return (
    <div
      className={`quote-card animate-on-scroll ${delayClass}`}
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
    >
      {quote.confettiColors.map((color, idx) => {
        const style = { background: color }
        if (idx === 0) { style.top = '10%'; style.left = '20%' }
        else if (idx === 1) { style.top = '15%'; style.right = '20%' }
        else { style.bottom = '20%'; style.left = '30%' }
        return <div key={idx} className="confetti-dot" style={style} />
      })}
      <div className="quote-emoji">{quote.emoji}</div>
      <p className="quote-text">"{quote.text}"</p>
      <div className="quote-author">
        <div className="quote-author-avatar" style={{ background: quote.avatarGradient }}>
          {quote.avatarLetter}
        </div>
        <div className="quote-author-info">
          <div className="name">{quote.name}</div>
        </div>
      </div>
    </div>
  )
}
