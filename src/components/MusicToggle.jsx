import { useState, useRef } from 'react'

export default function MusicToggle({ showToast }) {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  const toggle = () => {
    const audio = document.getElementById('bgMusic')
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.volume = 0.3
      audio.play().catch(() => showToast('🎵 Trình duyệt chặn tự động phát nhạc. Hãy thử lại!'))
      setPlaying(true)
    }
  }

  return (
    <button
      className={`music-toggle${playing ? ' playing' : ''}`}
      onClick={toggle}
      title="Bật/Tắt nhạc nền"
      aria-label="Toggle music"
    >
      <div className="music-bars">
        <div className="bar" style={{ height: '4px' }} />
        <div className="bar" style={{ height: '4px' }} />
        <div className="bar" style={{ height: '4px' }} />
        <div className="bar" style={{ height: '4px' }} />
      </div>
    </button>
  )
}
