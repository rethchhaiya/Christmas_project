import { useEffect, useState } from 'react'
import { Heart, LockKeyhole, Send, Sparkles, Star } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const STORAGE_KEY = 'christmas-wonderland-wishes'

function loadWishes() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(dateString))
}

export default function Wishes() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [wishes, setWishes] = useState(loadWishes)
  const [greeting, setGreeting] = useState(() => loadWishes()[0] ?? null)
  const [error, setError] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes))
    } catch {
      // A private browsing session may not allow local storage.
    }
  }, [wishes])

  const handleSubmit = (event) => {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanMessage = message.trim()

    if (!cleanName || !cleanMessage) {
      setError('Add your name and a little wish before sending it off.')
      return
    }

    const newWish = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: cleanName,
      message: cleanMessage,
      createdAt: new Date().toISOString(),
    }

    setWishes((current) => [newWish, ...current])
    setGreeting(newWish)
    setName('')
    setMessage('')
    setError('')
  }

  return (
    <section
      id="wishes"
      className="relative overflow-hidden border-y border-white/10 bg-forest/25 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-gold/10 blur-[110px]" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-holly/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="A wish for the season"
            title={
              <>
                Leave a wish
                <span className="block italic text-gold">beneath the tree.</span>
              </>
            }
            description="Write something warm, something hopeful, something just for you. Your wish will stay tucked safely in this browser."
          />
        </Reveal>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="glass-panel h-full rounded-[1.75rem] p-6 shadow-[0_30px_90px_-55px_rgba(0,0,0,1)] sm:p-8"
            >
              <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.28em] text-gold">
                <Sparkles size={13} />
                Your Christmas note
              </div>

              <label
                htmlFor="wish-name"
                className="mt-6 block text-xs font-semibold uppercase tracking-[0.18em] text-white/45"
              >
                Your name
              </label>
              <input
                id="wish-name"
                type="text"
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  setError('')
                }}
                maxLength={40}
                placeholder="Clara"
                className="mt-2 w-full rounded-xl border border-white/10 bg-night/45 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-gold/50 focus:ring-2 focus:ring-gold/10"
              />

              <div className="mt-5 flex items-end justify-between gap-4">
                <label
                  htmlFor="wish-message"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/45"
                >
                  Your Christmas wish
                </label>
                <span className="text-[10px] tabular-nums text-white/25">
                  {message.length}/220
                </span>
              </div>
              <textarea
                id="wish-message"
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value)
                  setError('')
                }}
                maxLength={220}
                rows={4}
                placeholder="May the season bring you…"
                className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-night/45 px-4 py-3 text-sm leading-7 text-white outline-none transition placeholder:text-white/25 focus:border-gold/50 focus:ring-2 focus:ring-gold/10"
              />

              {error ? (
                <p className="mt-3 rounded-lg border border-holly/30 bg-holly/10 px-3 py-2 text-xs text-red-200">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-night shadow-[0_18px_45px_-20px_rgba(232,200,121,0.8)] transition hover:-translate-y-0.5 hover:bg-[#f1d894]"
              >
                <Send size={16} />
                Send my wish
              </button>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[10px] text-white/30">
                <LockKeyhole size={11} />
                Saved privately in your browser. No account, no cloud.
              </p>
            </form>
          </Reveal>

          <Reveal delay={120}>
            <div
              aria-live="polite"
              className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold/25 bg-gradient-to-br from-forest via-forest/75 to-night p-6 shadow-[0_35px_100px_-55px_rgba(0,0,0,1)] sm:p-8"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-holly/10 blur-3xl" />

              <div className="relative flex items-start justify-between gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <Star size={18} fill="currentColor" />
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-white/25">
                  {wishes.length === 0
                    ? 'A blank page'
                    : `${wishes.length} wish${wishes.length === 1 ? '' : 'es'} kept`}
                </span>
              </div>

              {greeting ? (
                <div className="animate-fade-in relative flex flex-1 flex-col">
                  <p className="mt-7 text-[9px] font-bold uppercase tracking-[0.28em] text-gold/80">
                    Your personalised greeting
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-tight text-white sm:text-4xl">
                    Merry Christmas,{' '}
                    <span className="gold-text italic">{greeting.name}</span>.
                  </h3>
                  <p className="mt-5 font-display text-xl italic leading-9 text-white/75">
                    “{greeting.message}”
                  </p>
                  <div className="mt-auto flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                    <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/35">
                      <Heart size={12} className="text-holly" />
                      With love, from the North Pole
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-white/25">
                      {formatDate(greeting.createdAt)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative flex flex-1 flex-col items-center justify-center py-14 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full border border-gold/20 bg-gold/5 text-gold">
                    <Sparkles size={25} />
                  </div>
                  <p className="mt-6 font-display text-2xl text-white/85">
                    Your wish belongs here.
                  </p>
                  <p className="mt-2 max-w-xs text-sm leading-7 text-white/40">
                    Fill in the little note on the left and watch your
                    personalised greeting appear in the glow.
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {wishes.length > 0 ? (
          <Reveal delay={100}>
            <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-night/25 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-gold/75">
                  Whispers under the tree
                </p>
                <span className="text-[10px] text-white/25">
                  Newest first
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {wishes.slice(0, 3).map((wish) => (
                  <div
                    key={wish.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.025] p-4"
                  >
                    <p className="font-display text-lg text-gold">
                      {wish.name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-6 text-white/45">
                      {wish.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
