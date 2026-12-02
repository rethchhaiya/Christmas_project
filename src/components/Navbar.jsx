import { useEffect, useState } from 'react'
import { Menu, Music2, TreePine, Volume2, VolumeX, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Christmas Gallery', href: '#gallery' },
  { label: 'Activities', href: '#activities' },
  { label: 'About Christmas', href: '#about' },
]

export default function Navbar({ musicOn, onToggleMusic }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-night/85 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="group flex items-center gap-3"
          aria-label="Christmas Wonderland home"
        >
          <span className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold transition duration-500 group-hover:border-gold/60 group-hover:bg-gold/15">
            <TreePine size={21} strokeWidth={1.7} />
            <span className="absolute inset-0 -z-10 rounded-full bg-gold/25 blur-xl transition group-hover:bg-gold/40" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-gold/80">
              Christmas
            </span>
            <span className="mt-1 font-display text-xl text-white">
              Wonderland
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/65 transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicOn}
            aria-label={musicOn ? 'Pause Christmas music' : 'Play Christmas music'}
            className="ml-3 flex items-center gap-2.5 rounded-full border border-gold/25 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white/75 transition hover:border-gold/55 hover:bg-gold/10 hover:text-gold"
          >
            {musicOn ? (
              <Volume2 size={15} className="text-gold" />
            ) : (
              <VolumeX size={15} />
            )}
            <span>{musicOn ? 'Music on' : 'Music off'}</span>
            {musicOn ? (
              <span className="equalizer" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
            ) : (
              <Music2 size={13} className="text-white/35" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicOn}
            aria-label={musicOn ? 'Pause Christmas music' : 'Play Christmas music'}
            className={`grid h-10 w-10 place-items-center rounded-full border transition ${
              musicOn
                ? 'border-gold/50 bg-gold/15 text-gold'
                : 'border-white/15 bg-white/5 text-white/70'
            }`}
          >
            {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-gold/40 hover:text-gold"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-white/10 bg-night/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              onToggleMusic()
              closeMenu()
            }}
            className="mt-2 flex items-center gap-3 rounded-xl border border-gold/20 bg-gold/5 px-4 py-3 text-left text-sm font-medium text-white/80 transition hover:border-gold/40 hover:text-gold"
          >
            {musicOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            {musicOn ? 'Pause the Christmas music' : 'Play the Christmas music'}
          </button>
        </div>
      </div>
    </header>
  )
}
