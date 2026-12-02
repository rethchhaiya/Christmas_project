import { Sparkles } from 'lucide-react'
import CountdownDisplay from './CountdownDisplay'
import Reveal from './Reveal'

export default function CountdownSection({ countdown }) {
  const sleeps = countdown.days
  const message = countdown.isChristmas
    ? 'Christmas is here. Let the wonder begin.'
    : `Only ${sleeps} ${sleeps === 1 ? 'sleep' : 'sleeps'} until the magic begins.`

  return (
    <section
      id="countdown"
      className="relative overflow-hidden border-y border-white/10 bg-forest/35 py-16 sm:py-20"
    >
      <div className="festive-grid absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-holly/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-gold/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                <Sparkles size={14} />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-gold">
                The final stretch
              </span>
            </div>
            <h2 className="mt-5 max-w-xl font-display text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl">
              {message.split(' until')[0]}
              {!countdown.isChristmas && (
                <span className="text-gold"> until the magic begins.</span>
              )}
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/55 sm:text-base">
              {countdown.isChristmas
                ? 'May your day be filled with laughter, warm embraces and a little bit of Christmas magic.'
                : 'Make a cup of something warm, hang the last ornament and let the anticipation sparkle.'}
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div className="relative rounded-[2rem] border border-white/10 bg-night/45 p-3 shadow-[0_30px_90px_-55px_rgba(0,0,0,1)] backdrop-blur-sm sm:p-4">
              <div className="absolute -top-3 left-8 flex items-center gap-1.5 rounded-full border border-gold/25 bg-forest px-3 py-1 text-[8px] font-bold uppercase tracking-[0.24em] text-gold">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                Live countdown
              </div>
              <CountdownDisplay countdown={countdown} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
