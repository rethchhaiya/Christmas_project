import { useEffect, useRef, useState } from 'react'
import About from './components/About'
import Activities from './components/Activities'
import CountdownSection from './components/CountdownSection'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Hero from './components/Hero'
import InteractiveTree from './components/InteractiveTree'
import Navbar from './components/Navbar'
import Snowfall from './components/Snowfall'
import Wishes from './components/Wishes'
import { useCountdown } from './hooks/useCountdown'

function App() {
  const countdown = useCountdown()
  const audioRef = useRef(null)
  const [musicOn, setMusicOn] = useState(false)

  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return undefined

    const timeout = window.setTimeout(() => {
      const target = document.getElementById(hash.slice(1))
      if (!target) return

      const top = target.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'auto' })
    }, 150)

    return () => window.clearTimeout(timeout)
  }, [])

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      audio.volume = 0.38
      const playRequest = audio.play()
      if (playRequest) {
        playRequest.catch(() => setMusicOn(false))
      }
    } else {
      audio.pause()
    }
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-night text-white">
      <a
        href="#gallery"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-night"
      >
        Skip to the Christmas gallery
      </a>

      <Snowfall />
      <Navbar musicOn={musicOn} onToggleMusic={toggleMusic} />

      <main>
        <Hero countdown={countdown} />
        <CountdownSection countdown={countdown} />
        <Gallery />
        <Activities />
        <InteractiveTree />
        <Wishes />
        <About musicOn={musicOn} onToggleMusic={toggleMusic} />
      </main>

      <Footer />

      <audio
        ref={audioRef}
        src="/audio/jingle-bells.mp3"
        loop
        preload="metadata"
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
      />
    </div>
  )
}

export default App
