import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import PetalsContainer from './components/PetalsContainer'
import Hero from './components/Hero'
import Leadership from './components/Leadership'
import Quotes from './components/Quotes'
import Gallery from './components/Gallery'
import FunSection from './components/FunSection'
import WishForm from './components/WishForm'
import Footer from './components/Footer'
import MusicToggle from './components/MusicToggle'
import ScrollTop from './components/ScrollTop'
import Toast from './components/Toast'
import { useDarkMode } from './hooks/useDarkMode'
import { useToast } from './hooks/useToast'

export default function App() {
  const { isDark, toggleDark } = useDarkMode()
  const { toastMsg, showToast } = useToast()

  // Scroll animations observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Parallax on hero
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const hero = document.querySelector('.hero-content')
      if (hero && scrollY < window.innerHeight) {
        hero.style.transform = `translateY(${scrollY * 0.15}px)`
        hero.style.opacity = String(1 - (scrollY / window.innerHeight) * 0.5)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <PetalsContainer />
      <Navbar isDark={isDark} toggleDark={toggleDark} />
      <Hero />
      <Leadership />
      <Quotes />
      <Gallery />
      <FunSection />
      <WishForm showToast={showToast} />
      <Footer showToast={showToast} />
      <MusicToggle showToast={showToast} />
      <ScrollTop />
      <Toast message={toastMsg} />
      <audio id="bgMusic" loop preload="none">
        <source src="https://cdn.pixabay.com/download/audio/2022/02/22/audio_d1718ab41b.mp3?filename=beautiful-dream-150498.mp3" type="audio/mpeg" />
      </audio>
    </>
  )
}
