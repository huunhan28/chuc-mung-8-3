export default function Footer({ showToast }) {
  const shareOnFacebook = () => {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent('Chúc Mừng Ngày 8/3 – Ngày Quốc tế Phụ nữ! 🌸 Từ VIB – Vietnam International Bank')
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank', 'width=600,height=400')
  }

  const shareOnZalo = () => {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent('Chúc Mừng Ngày 8/3 – Ngày Quốc tế Phụ nữ! 🌸 Từ VIB')
    window.open(`https://zalo.me/share?url=${url}&title=${text}`, '_blank', 'width=600,height=400')
  }

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => showToast('🔗 Đã sao chép link thành công!'))
      .catch(() => {
        const textarea = document.createElement('textarea')
        textarea.value = window.location.href
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        showToast('🔗 Đã sao chép link!')
      })
  }

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="vib-badge">VIB</span>
            Vietnam International Bank
          </div>
          <p className="footer-message">
            🌸 Từ toàn thể anh em <strong>VIB – Vietnam International Bank</strong> –<br />
            Chúc chị em luôn rạng rỡ và hạnh phúc! 🌸
          </p>
          <div className="footer-share">
            <button className="share-btn facebook" onClick={shareOnFacebook}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Chia sẻ Facebook
            </button>
            <button className="share-btn zalo" onClick={shareOnZalo}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.18-.168-.408-.264-.66-.264H7.08c-.252 0-.48.096-.66.264-.168.18-.264.408-.264.66v6.36c0 .252.096.48.264.66.18.168.408.264.66.264h4.14l2.34 2.34c.12.12.276.18.444.18.096 0 .192-.024.276-.072.252-.12.408-.372.408-.648V16.1h2.22c.252 0 .48-.096.66-.264.168-.18.264-.408.264-.66V8.82c0-.252-.096-.48-.264-.66z" />
              </svg>
              Chia sẻ Zalo
            </button>
            <button className="share-btn copy-link" onClick={copyLink}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
              Sao chép Link
            </button>
          </div>
          <div className="footer-divider" />
          <p className="footer-copy">
            © 2026 VIB – Vietnam International Bank. Made with <span className="heart">♥</span> for our amazing women.
          </p>
        </div>
      </div>
    </footer>
  )
}
