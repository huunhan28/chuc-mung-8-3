import { useEffect, useRef } from 'react'

const PETAL_COLORS = ['#f48fb1', '#f8bbd0', '#ce93d8', '#e1bee7', '#ffcdd2', '#ffd54f', '#80cbc4']
const PETAL_SHAPES = [
  `<svg viewBox="0 0 20 20"><ellipse cx="10" cy="12" rx="6" ry="8" fill="currentColor" opacity="0.7" transform="rotate(-15 10 12)"/></svg>`,
  `<svg viewBox="0 0 20 20"><path d="M10 18s-7-5.4-7-10c0-2.8 2.2-5 5-5 1.5 0 2.9.7 3.8 1.8L10 6.5l-1.8-1.7C9.1 3.7 10.5 3 12 3c2.8 0 5 2.2 5 5 0 4.6-7 10-7 10z" fill="currentColor" opacity="0.6"/></svg>`,
  `<svg viewBox="0 0 20 20"><polygon points="10,1 12.5,7.5 19,8 14,12.5 15.5,19 10,15.5 4.5,19 6,12.5 1,8 7.5,7.5" fill="currentColor" opacity="0.5"/></svg>`,
  `<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="5" fill="currentColor" opacity="0.6"/></svg>`,
]

export default function PetalsContainer() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    function createPetal() {
      const petal = document.createElement('div')
      petal.classList.add('petal')
      const size = Math.random() * 16 + 8
      petal.style.width = size + 'px'
      petal.style.height = size + 'px'
      petal.style.left = Math.random() * 100 + '%'
      petal.style.color = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]
      petal.innerHTML = PETAL_SHAPES[Math.floor(Math.random() * PETAL_SHAPES.length)]
      const duration = Math.random() * 6 + 6
      petal.style.animationDuration = duration + 's'
      petal.style.animationDelay = Math.random() * 2 + 's'
      container.appendChild(petal)
      setTimeout(() => petal.remove(), (duration + 3) * 1000)
    }

    const interval = setInterval(createPetal, 500)
    for (let i = 0; i < 8; i++) setTimeout(createPetal, i * 200)

    return () => clearInterval(interval)
  }, [])

  return <div className="petals-container" ref={containerRef} />
}
