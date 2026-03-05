export default function FunSection() {
  return (
    <section className="fun-section section-padding" id="fun">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-icon">🎀</div>
          <h2 className="text-gradient">Góc vui vẻ 8/3</h2>
          <p>Gửi chị em VIB những lời chúc yêu thương nhất!</p>
          <div className="section-divider" />
        </div>
        <div className="fun-card animate-on-scroll animate-delay-1">
          <div className="fun-emoji-row">
            {['✨', '👑', '💖', '🌸', '💎'].map((e, i) => (
              <span key={i}>{e}</span>
            ))}
          </div>
          <p className="fun-text">
            8/3 vui vẻ nha chị em VIB! 🎉<br /><br />
            Đi làm vẫn <span className="bold-pink">xinh</span>,{' '}
            tăng ca vẫn <span className="bold-pink">xinh</span>,{' '}
            nghỉ phép cũng vẫn <span className="bold-pink">xinh lung linh</span>! ✨<br /><br />
            Họp hành vẫn <span className="bold-pink">slay</span>,{' '}
            deadline vẫn <span className="bold-pink">chill</span>,{' '}
            KPI đạt hết vì chị em <span className="bold-pink">quá là giỏi</span>! 💪<br /><br />
            Chúc chị em luôn xinh đẹp như app có filter,{' '}
            nhưng <span className="bold-pink">tự tin gấp triệu lần</span> khi tắt filter nhé! 😘
          </p>
          <div className="fun-subtext">– Anh em VIB, thương lắm! 💕</div>
        </div>
      </div>
    </section>
  )
}
