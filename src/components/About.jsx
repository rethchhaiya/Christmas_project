import {
  Gift,
  HeartHandshake,
  Music2,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react'
import Reveal from './Reveal'

const values = [
  {
    icon: HeartHandshake,
    title: 'Togetherness',
    text: 'The table is fuller and the room is warmer.',
  },
  {
    icon: Gift,
    title: 'Giving',
    text: 'A gift is a little piece of attention, wrapped up.',
  },
  {
    icon: Sparkles,
    title: 'Wonder',
    text: 'Keep looking up. The sky is full of it.',
  },
]

export default function About({ musicOn, onToggleMusic }) {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute left-0 top-1/4 h-80 w-80 rounded-full bg-holly/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-gradient-to-r from-transparent to-gold/70" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-gold">
                About Christmas
              </span>
            </div>

            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Christmas is not just a season.
              <span className="block italic text-gold">It is a feeling.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-8 text-white/55 sm:text-base">
              It is the hush of snow at midnight, the smell of pine in a warm
              room and the way a small light can make a whole evening feel
              special. Christmas asks us to slow down, look around and be a
              little kinder than necessary.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <div
                    key={value.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition duration-300 hover:border-gold/25 hover:bg-gold/[0.04]"
                  >
                    <Icon size={19} className="text-gold" strokeWidth={1.7} />
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-white/75">
                      {value.title}
                    </p>
                    <p className="mt-2 text-xs leading-6 text-white/38">
                      {value.text}
                    </p>
                  </div>
                )
              })}
            </div>

            <blockquote className="mt-8 border-l-2 border-gold/40 pl-5">
              <p className="font-display text-xl italic leading-9 text-white/70">
                “The magic of Christmas is not in the presents. It is in the
                pause.”
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-[2rem] border border-gold/20 bg-gradient-to-br from-forest/85 via-forest/60 to-night p-6 shadow-[0_40px_120px_-60px_rgba(0,0,0,1)] sm:p-8">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-holly/10 blur-3xl" />

              <div className="relative flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.28em] text-gold">
                  <Music2 size={14} />
                  Sounds of the season
                </div>
                <span
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[8px] font-bold uppercase tracking-[0.18em] transition ${
                    musicOn
                      ? 'border-gold/30 bg-gold/10 text-gold'
                      : 'border-white/10 bg-white/5 text-white/35'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      musicOn ? 'animate-pulse bg-gold' : 'bg-white/30'
                    }`}
                  />
                  {musicOn ? 'Now playing' : 'Paused'}
                </span>
              </div>

              <div className="relative mt-7 flex items-center gap-4">
                <div className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-br from-holly via-[#7d1c1c] to-forest text-gold shadow-[0_20px_40px_-20px_rgba(198,40,40,0.7)]">
                  <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_45%)]" />
                  <Music2 size={29} className="relative" strokeWidth={1.6} />
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/30">
                    Christmas instrumental
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-tight text-white">
                    Jingle Bells
                    <span className="block text-base italic text-gold/80">
                      Calm version
                    </span>
                  </h3>
                  <p className="mt-1 text-xs text-white/35">
                    Kevin MacLeod · Royalty-free
                  </p>
                </div>
              </div>

              <div className="relative mt-7 flex items-center gap-4">
                <button
                  type="button"
                  onClick={onToggleMusic}
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-night transition hover:-translate-y-0.5 hover:bg-[#f1d894]"
                >
                  {musicOn ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  {musicOn ? 'Pause the music' : 'Play the music'}
                </button>
                {musicOn ? (
                  <span className="equalizer h-6" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                ) : (
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/25">
                    <Music2 size={16} />
                  </span>
                )}
              </div>

              <div className="relative mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4 text-[9px] leading-5 text-white/25">
                <span>No autoplay. Press play when you are ready.</span>
                <a
                  href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100188"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 text-gold/55 underline decoration-gold/20 underline-offset-4 transition hover:text-gold"
                >
                  CC BY 3.0
                </a>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                ['25', 'December'],
                ['1', 'Magical night'],
                ['∞', 'Memories'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] px-3 py-4 text-center"
                >
                  <p className="font-display text-2xl text-gold">{value}</p>
                  <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.16em] text-white/30">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
