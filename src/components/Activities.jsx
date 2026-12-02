import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Gift,
  Globe2,
  Sparkles,
  Star,
  X,
} from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const activities = [
  {
    id: 'gift',
    title: 'Open a Christmas Gift',
    kicker: 'A little surprise',
    description:
      'Some surprises are wrapped in paper. This one is wrapped in a little Christmas joy.',
    button: 'Unwrap a surprise',
    modalTitle: 'A gift, just for you',
    icon: Gift,
  },
  {
    id: 'wish',
    title: 'Make a Christmas Wish',
    kicker: 'A little hope',
    description:
      'Close your eyes, think of something lovely, and let the season answer.',
    button: 'Make a wish',
    modalTitle: 'Make a Christmas wish',
    icon: Star,
  },
  {
    id: 'story',
    title: 'Read a Christmas Story',
    kicker: 'A little wonder',
    description:
      'A short winter tale to read beside the glow of the tree.',
    button: 'Read the story',
    modalTitle: 'The Night the Forest Sang',
    icon: BookOpen,
  },
  {
    id: 'traditions',
    title: 'Discover Christmas Traditions',
    kicker: 'A little nostalgia',
    description:
      'Discover the little rituals that make Christmas feel like home.',
    button: 'Explore traditions',
    modalTitle: 'Traditions to treasure',
    icon: Globe2,
  },
]

const giftMessages = [
  'The best gifts do not always fit in a box. This one is a reminder to slow down, hold your people close and enjoy the glow.',
  'A tiny reminder from the North Pole: you are loved, you are welcome, and you make the season brighter just by being here.',
  'Somewhere between the ribbon and the paper is the real gift — a moment of pure, childlike Christmas joy. Keep it.',
]

const wishes = [
  'May your home be filled with laughter, your heart with peace, and your table with far too many cookies.',
  'May every light on your tree remind you of someone who loves you.',
  'May your days be merry, your cocoa be warm, and your Christmas morning be wonderfully slow.',
  'May you find a little magic in the ordinary, and a lot of joy in the people around you.',
  'May the season bring you quiet moments, happy memories and one perfect snowfall.',
]

const traditions = [
  {
    title: 'The Christmas tree',
    text: 'Evergreen branches have been brought indoors for centuries to celebrate life in the darkest days of winter. The lights came later — a reminder that even the longest night holds a little brightness.',
  },
  {
    title: 'Mistletoe and kisses',
    text: 'Mistletoe was sacred to ancient winter celebrations. Today, a sprig above the doorway is simply a lovely excuse to pause, smile and wish someone well.',
  },
  {
    title: 'The Christmas feast',
    text: 'From roast dinners to gingerbread, festive food is less about the menu and more about the chairs around the table. The best tradition is simply gathering.',
  },
]

function GiftExperience() {
  const [open, setOpen] = useState(false)
  const [messageIndex, setMessageIndex] = useState(0)

  const openGift = () => {
    if (open) {
      setMessageIndex((index) => (index + 1) % giftMessages.length)
    }
    setOpen(true)
  }

  return (
    <div>
      <div className="relative mx-auto my-8 h-48 w-52">
        {open ? (
          <>
            <Sparkles
              size={18}
              className="absolute left-1 top-6 animate-pulse text-gold"
            />
            <Sparkles
              size={13}
              className="absolute right-2 top-16 animate-pulse text-gold/70"
            />
            <Star
              size={11}
              fill="currentColor"
              className="absolute -left-2 top-24 animate-pulse text-gold/70"
            />
          </>
        ) : null}

        <div
          className={`absolute inset-x-0 top-8 mx-auto h-40 w-48 ${
            open ? 'gift-open' : ''
          }`}
        >
          <div className="gift-lid absolute left-0 top-0 z-10 h-10 w-48 rounded-lg bg-gradient-to-r from-[#e05252] to-holly shadow-[0_12px_28px_-12px_rgba(0,0,0,0.8)]">
            <span className="absolute left-1/2 top-0 h-full w-7 -translate-x-1/2 bg-gold/90" />
            <span className="absolute left-1/2 top-1/2 h-12 w-16 -translate-x-1/2 -translate-y-1/2">
              <span className="absolute left-0 top-1/2 h-7 w-7 -translate-y-1/2 rotate-45 rounded-full border-2 border-gold bg-holly" />
              <span className="absolute right-0 top-1/2 h-7 w-7 -translate-y-1/2 -rotate-45 rounded-full border-2 border-gold bg-holly" />
              <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
            </span>
          </div>
          <div className="absolute inset-x-2 bottom-0 h-32 overflow-hidden rounded-lg bg-gradient-to-br from-holly to-[#8d1d1d] shadow-[0_25px_50px_-25px_rgba(198,40,40,0.75)]">
            <span className="absolute left-1/2 top-0 h-full w-7 -translate-x-1/2 bg-gold/90" />
            <span className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 bg-gold/20" />
            <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/15" />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gold/15 bg-gold/[0.045] p-4 text-center">
        {open ? (
          <p className="animate-fade-in font-display text-lg italic leading-8 text-white/85">
            “{giftMessages[messageIndex]}”
          </p>
        ) : (
          <p className="text-sm leading-7 text-white/50">
            Go on — the ribbon is just waiting to be pulled.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={openGift}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-night transition hover:bg-[#f1d894]"
      >
        <Gift size={16} />
        {open ? 'Open another little gift' : 'Unwrap the gift'}
      </button>
    </div>
  )
}

function WishExperience() {
  const [wishIndex, setWishIndex] = useState(0)

  return (
    <div>
      <div className="relative my-8 overflow-hidden rounded-[1.5rem] border border-gold/20 bg-gradient-to-br from-gold/10 via-white/[0.03] to-holly/10 px-5 py-10 text-center">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl" />
        <Star
          size={24}
          fill="currentColor"
          className="relative mx-auto text-gold"
        />
        <p className="relative mt-5 font-display text-xl italic leading-9 text-white/90 sm:text-2xl">
          “{wishes[wishIndex]}”
        </p>
      </div>
      <button
        type="button"
        onClick={() => setWishIndex((index) => (index + 1) % wishes.length)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-night transition hover:bg-[#f1d894]"
      >
        <Sparkles size={16} />
        Make another wish
      </button>
    </div>
  )
}

function StoryExperience() {
  return (
    <div className="space-y-4 text-sm leading-7 text-white/65">
      <p>
        On the longest night of the year, when the village was tucked beneath a
        quilt of snow, a small girl named Elsie heard a sound outside her
        window. It was not the wind. It was music.
      </p>
      <p>
        She followed it past the sleeping houses and into the pine forest, where
        every tree was strung with tiny lights. The animals had gathered in a
        quiet circle: a fox, two rabbits, an owl and a very old stag with frost
        on his antlers.
      </p>
      <p>
        “We sing every year,” whispered the owl, “so the forest remembers how to
        shine.” Elsie sat on a fallen log and listened until the sky turned
        silver. When she walked home, she carried a little of that music with
        her.
      </p>
      <p className="font-display text-lg italic text-gold">
        And ever after, whenever she saw a Christmas tree glow, she heard the
        forest sing.
      </p>
    </div>
  )
}

function TraditionsExperience() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="space-y-2.5">
      {traditions.map((tradition, index) => {
        const isOpen = openIndex === index
        return (
          <div
            key={tradition.title}
            className={`overflow-hidden rounded-2xl border transition ${
              isOpen
                ? 'border-gold/25 bg-gold/[0.05]'
                : 'border-white/10 bg-white/[0.025]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-white/85 transition hover:text-gold"
            >
              {tradition.title}
              <ChevronDown
                size={16}
                className={`shrink-0 text-gold transition duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-4 text-sm leading-7 text-white/55">
                  {tradition.text}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function ActivityModal({ activity, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  const Icon = activity.icon

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[80] flex items-center justify-center bg-night/90 p-4 backdrop-blur-xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="activity-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-scale-in relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[1.75rem] border border-white/15 bg-forest p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,1)] sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close activity"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-white/60 transition hover:border-gold/40 hover:text-gold"
        >
          <X size={17} />
        </button>

        <span className="relative grid h-12 w-12 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold">
          <Icon size={21} strokeWidth={1.7} />
        </span>
        <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.28em] text-gold">
          {activity.kicker}
        </p>
        <h3
          id="activity-modal-title"
          className="mt-2 pr-8 font-display text-3xl leading-tight text-white sm:text-4xl"
        >
          {activity.modalTitle}
        </h3>

        <div className="mt-5">
          {activity.id === 'gift' ? <GiftExperience /> : null}
          {activity.id === 'wish' ? <WishExperience /> : null}
          {activity.id === 'story' ? <StoryExperience /> : null}
          {activity.id === 'traditions' ? <TraditionsExperience /> : null}
        </div>
      </div>
    </div>
  )
}

export default function Activities() {
  const [activeId, setActiveId] = useState(null)
  const activeActivity = activities.find((activity) => activity.id === activeId)

  return (
    <section
      id="activities"
      className="section-glow relative overflow-hidden border-y border-white/10 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-holly/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Things to do"
            title={
              <>
                A little magic
                <span className="block italic text-gold">for you to make.</span>
              </>
            }
            description="Four small Christmas moments, waiting for a click. Open, wish, read and discover — there is no wrong way to celebrate."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {activities.map((activity, index) => {
            const Icon = activity.icon
            return (
              <Reveal key={activity.id} delay={index * 70} className="h-full">
                <article className="hover-lift group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-forest/45 p-6 backdrop-blur-sm hover:border-gold/30 sm:p-7">
                  <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-gold/10 blur-3xl transition duration-500 group-hover:bg-gold/20" />
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-13 w-13 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold transition duration-500 group-hover:border-gold/50 group-hover:bg-gold/15">
                      <Icon size={23} strokeWidth={1.6} />
                    </span>
                    <span className="font-display text-sm italic text-white/25">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl leading-tight text-white transition duration-300 group-hover:text-gold sm:text-3xl">
                    {activity.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-7 text-white/50">
                    {activity.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => setActiveId(activity.id)}
                    className="mt-6 inline-flex w-fit items-center gap-2 border-b border-gold/30 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-gold transition hover:border-gold hover:text-[#f1d894]"
                  >
                    {activity.button}
                    <ArrowUpRight
                      size={14}
                      className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>

      {activeActivity ? (
        <ActivityModal
          key={activeActivity.id}
          activity={activeActivity}
          onClose={() => setActiveId(null)}
        />
      ) : null}
    </section>
  )
}
