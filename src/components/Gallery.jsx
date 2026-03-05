import { galleryItems } from '../data/quotes'

const delayClasses = ['animate-delay-1', 'animate-delay-2', 'animate-delay-3']

export default function Gallery() {
  return (
    <section className="gallery-section section-padding" id="gallery">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-icon">🖼️</div>
          <h2 className="text-gradient">Khoảnh khắc & Cảm hứng</h2>
          <p>Những hình ảnh tươi đẹp dành tặng chị em VIB</p>
          <div className="section-divider" />
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`gallery-card animate-on-scroll ${delayClasses[i % 3]}`}
              style={{ background: item.bg }}
            >
              <div className="gallery-illustration">{item.emoji}</div>
              <div className="gallery-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
