import { useState, useEffect, useRef } from 'react'
import {
  collection,
  addDoc,
  onSnapshot,
  orderBy,
  query,
  limit,
  serverTimestamp,
} from 'firebase/firestore'
import { db, IS_FIREBASE_CONFIGURED } from '../firebase'

const DEFAULT_WISHES = [
  { name: 'Một người ngưỡng mộ ẩn danh', dept: '', message: 'Chúc tất cả chị em VIB một ngày 8/3 thật vui, thật đẹp và ngập tràn yêu thương! 🌸', timestamp: null },
  { name: 'Anh Thắng', dept: 'IT Department', message: 'Cảm ơn các chị em đã luôn kiên nhẫn với mấy cái lỗi hệ thống 😄 Chúc 8/3 vui vẻ!', timestamp: null },
  { name: 'Ẩn danh', dept: '', message: 'Những đóa hoa đẹp nhất hôm nay xin dành tặng cho những người phụ nữ tuyệt vời nhất – chị em VIB! 💐', timestamp: null },
]

function formatTimestamp(ts) {
  if (!ts) return ''
  const date = ts.toDate ? ts.toDate() : new Date(ts)
  return date.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}

function burstConfetti() {
  const colors = ['#f48fb1', '#ce93d8', '#ffd54f', '#80cbc4', '#ff8a65', '#e1bee7', '#ffcdd2']
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div')
    Object.assign(confetti.style, {
      position: 'fixed',
      top: '50%',
      left: '50%',
      width: `${Math.random() * 10 + 5}px`,
      height: `${Math.random() * 10 + 5}px`,
      background: colors[Math.floor(Math.random() * colors.length)],
      borderRadius: Math.random() > 0.5 ? '50%' : '2px',
      pointerEvents: 'none',
      zIndex: '10001',
    })
    document.body.appendChild(confetti)
    const angle = Math.random() * Math.PI * 2
    const velocity = Math.random() * 300 + 200
    const vx = Math.cos(angle) * velocity
    const vy = Math.sin(angle) * velocity
    const rotation = Math.random() * 360
    let startTime = null
    const animate = (time) => {
      if (!startTime) startTime = time
      const elapsed = (time - startTime) / 1000
      const x = vx * elapsed
      const y = vy * elapsed + 0.5 * 800 * elapsed * elapsed
      const opacity = Math.max(0, 1 - elapsed * 0.8)
      confetti.style.transform = `translate(${x}px, ${y}px) rotate(${rotation * elapsed}deg)`
      confetti.style.opacity = opacity
      if (opacity > 0) requestAnimationFrame(animate)
      else confetti.remove()
    }
    requestAnimationFrame(animate)
  }
}

export default function WishForm({ showToast }) {
  const [name, setName] = useState('')
  const [dept, setDept] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [wishes, setWishes] = useState([])
  const [loading, setLoading] = useState(true)

  // Local storage fallback
  const localWishesRef = useRef(
    JSON.parse(localStorage.getItem('vib83-wishes') || 'null') || DEFAULT_WISHES
  )

  useEffect(() => {
    if (IS_FIREBASE_CONFIGURED) {
      const q = query(collection(db, 'wishes'), orderBy('timestamp', 'desc'), limit(100))
      const unsub = onSnapshot(
        q,
        (snapshot) => {
          setLoading(false)
          setWishes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
        },
        () => {
          setLoading(false)
          showToast('⚠️ Không thể tải lời chúc.')
        }
      )
      return unsub
    } else {
      setLoading(false)
      setWishes(localWishesRef.current)
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!message.trim()) return
    setSending(true)

    if (IS_FIREBASE_CONFIGURED) {
      try {
        await addDoc(collection(db, 'wishes'), {
          name: name.trim() || 'Ẩn danh',
          dept: dept.trim() || '',
          message: message.trim(),
          timestamp: serverTimestamp(),
        })
        setSuccess(true)
        burstConfetti()
        showToast('💌 Lời chúc đã được gửi thành công!')
        setTimeout(() => {
          setName(''); setDept(''); setMessage(''); setSuccess(false)
        }, 4000)
      } catch {
        showToast('❌ Gửi thất bại! Vui lòng thử lại.')
      } finally {
        setSending(false)
      }
    } else {
      const newWish = { name: name.trim() || 'Ẩn danh', dept: dept.trim() || '', message: message.trim(), timestamp: null }
      localWishesRef.current = [newWish, ...localWishesRef.current]
      localStorage.setItem('vib83-wishes', JSON.stringify(localWishesRef.current))
      setWishes([...localWishesRef.current])
      setSuccess(true)
      burstConfetti()
      showToast('💌 Lời chúc đã lưu (chế độ offline)!')
      setTimeout(() => {
        setName(''); setDept(''); setMessage(''); setSuccess(false)
      }, 4000)
      setSending(false)
    }
  }

  return (
    <section className="wish-section section-padding" id="wishform">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <div className="section-icon">💝</div>
          <h2 className="text-gradient">Gửi lời chúc của bạn</h2>
          <p>Viết lời chúc ẩn danh gửi đến chị em VIB nhé!</p>
          <div className="section-divider" />
        </div>

        <div className="wish-form-card animate-on-scroll animate-delay-1">
          {!IS_FIREBASE_CONFIGURED && (
            <div className="firebase-notice show">
              ⚠️ <strong>Chưa cấu hình Firebase.</strong> Đang lưu lời chúc offline (localStorage).
            </div>
          )}

          {!success ? (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>👤 Tên của bạn (không bắt buộc)</label>
                <input className="form-input" placeholder="Ẩn danh hoặc nhập tên bạn..." value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>🏢 Phòng ban</label>
                <input className="form-input" placeholder="VD: Phòng Kinh doanh, Marketing..." value={dept} onChange={e => setDept(e.target.value)} />
              </div>
              <div className="form-group">
                <label>💌 Lời chúc của bạn *</label>
                <textarea className="form-input" placeholder="Viết lời chúc yêu thương tại đây..." required value={message} onChange={e => setMessage(e.target.value)} />
              </div>
              <button type="submit" className="form-btn" disabled={sending}>
                <span>{sending ? 'Đang gửi...' : 'Gửi lời chúc'}</span>
                {sending ? '⏳' : '💌'}
              </button>
            </form>
          ) : (
            <div className="form-success show">
              <div className="success-icon">🎉💖</div>
              <p className="success-text">
                <strong>Cảm ơn bạn!</strong><br />
                Lời chúc của bạn đã được ghi nhận 💕<br />
                Chị em VIB sẽ rất vui khi đọc được!
              </p>
            </div>
          )}
        </div>

        {/* Wall of wishes */}
        <div className="wishes-wall animate-on-scroll animate-delay-2">
          <h3>🌸 Bảng lời chúc yêu thương</h3>
          {loading ? (
            <div className="wishes-loading">
              <div className="spinner" />
              <p>Đang tải lời chúc... 🌸</p>
            </div>
          ) : wishes.length === 0 ? (
            <p className="wishes-empty">Hãy là người đầu tiên gửi lời chúc! 🌸</p>
          ) : (
            <div className="wishes-list">
              {wishes.map((w, i) => (
                <div className="wish-item" key={w.id || i}>
                  <p className="wish-content">"{w.message}"</p>
                  <div className="wish-meta">
                    <span>💝</span>
                    <span>{w.name || 'Ẩn danh'}{w.dept ? ` – ${w.dept}` : ''}</span>
                    {w.timestamp && <span>• {formatTimestamp(w.timestamp)}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
