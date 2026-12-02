import { ArrowDown, Sparkles, Star } from 'lucide-react'
import CountdownDisplay from './CountdownDisplay'

const glowingLights = [
  { className: 'left-[8%] top-[26%] h-2 w-2 bg-gold', delay: '0s' },
  { className: 'left-[16%] top-[42%] h-1.5 w-1.5 bg-red-300', delay: '1.2s' },
  { className: 'right-[10%] top-[24%] h-2.5 w-2.5 bg-gold', delay: '0.6s' },
  { className: 'right-[18%] top-[48%] h-1.5 w-1.5 bg-white', delay: '1.8s' },
  { className: 'left-[24%] top-[16%] h-1 w-1 bg-white', delay: '2.2s' },
  { className: 'right-[25%] top-[13%] h-1 w-1 bg-gold', delay: '0.9s' },
]

export default function Hero({ countdown }) {
  return (
    <section
      id="home"
      className="hero-vignette relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32"
    >
      <div className="absolute inset-0 -z-20">
        <img
          src="/images/village-b.jpg"
          alt="A snow-covered Christmas village glowing beneath a winter mountain"
          className="h-full w-full scale-105 object-cover object-center"
        />
      </div>
      <div className="hero-overlay absolute inset-0 -z-10" />

      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/10 blur-[110px]" />
      <div className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-72 w-72 rounded-full bg-holly/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 -z-10 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />

      {glowingLights.map((light, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={`twinkle pointer-events-none absolute hidden rounded-full shadow-[0_0_16px_4px_rgba(232,200,121,0.45)] sm:block ${light.className}`}
          style={{ animationDelay: light.delay }}
        />
      ))}

      <div className="relative mx-auto w-full max-w-6xl px-5 text-center sm:px-8">
        <div className="animate-fade-in mx-auto inline-flex items-center gap-2.5 rounded-full border border-gold/25 bg-night/30 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold backdrop-blur-md">
          <Star size={12} fill="currentColor" />
          December 25 · A night of wonder
          <Star size={12} fill="currentColor" />
        </div>

        <h1 className="mt-8 font-display text-[3.2rem] leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-[6.7rem]">
          Welcome to
          <span className="gold-text mt-2 block italic text-glow">
            Christmas Wonderland
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/68 sm:text-lg sm:leading-9">
          Step into a world of falling snow, glowing lights and quiet magic.
          Wrap yourself in the warmth of the season and make a little room for
          wonder.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#gallery"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-night shadow-[0_18px_45px_-18px_rgba(232,200,121,0.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f1d894] hover:shadow-[0_24px_60px_-18px_rgba(232,200,121,0.9)] sm:w-auto"
          >
            Explore Wonderland
            <ArrowDown
              size={17}
              className="transition duration-300 group-hover:translate-y-0.5"
            />
          </a>
          <a
            href="#wishes"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white/85 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-gold/45 hover:bg-gold/10 hover:text-gold sm:w-auto"
          >
            <Sparkles
              size={17}
              className="text-gold transition duration-300 group-hover:rotate-12"
            />
            Feel the Magic
          </a>
        </div>

        <div className="glass-panel mx-auto mt-12 max-w-xl rounded-[1.75rem] p-3.5 shadow-[0_30px_90px_-45px_rgba(0,0,0,0.9)] sm:p-4">
          <div className="flex items-center justify-between gap-4 px-2 pb-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45">
              Until Christmas morning
            </span>
            <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              <Sparkles size={12} />
              {countdown.isChristmas
                ? 'The magic is here'
                : `${countdown.days} sleeps`}
            </span>
          </div>
          <CountdownDisplay countdown={countdown} compact />
        </div>
      </div>

      <a
        href="#countdown"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/35 transition hover:text-gold md:flex"
        aria-label="Scroll to the Christmas countdown"
      >
        <span className="text-[8px] font-semibold uppercase tracking-[0.35em]">
          Scroll to explore
        </span>
        <span className="h-9 w-px bg-gradient-to-b from-gold/70 to-transparent" />
      </a>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-night to-transparent" />
    </section>
  )
}
