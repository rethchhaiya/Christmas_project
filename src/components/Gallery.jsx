import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const galleryItems = [
  {
    src: '/images/tree-a.jpg',
    title: 'The Golden Tree',
    tag: 'Christmas Trees',
    description:
      'A thousand tiny lights, a hundred golden ornaments and one very happy heart.',
    className:
      'h-[380px] sm:col-span-2 sm:h-[420px] lg:col-span-2 lg:row-span-2 lg:h-auto',
  },
  {
    src: '/images/village-b.jpg',
    title: 'Snowfall in the Valley',
    tag: 'Snowy Villages',
    description:
      'Warm windows glowing through the blue hush of a winter evening.',
    className:
      'h-[280px] sm:col-span-2 lg:col-span-2 lg:h-auto',
  },
  {
    src: '/images/decor-a.jpg',
    title: 'Little Lights, Big Magic',
    tag: 'Christmas Decorations',
    description:
      'A tiny tree, a paper star and the softest golden glow of the season.',
    className: 'h-[300px] lg:h-auto',
  },
  {
    src: '/images/santa-b.jpg',
    title: 'A Visit from St. Nicholas',
    tag: 'Santa Claus',
    description:
      'The kindest eyes in the North Pole, waiting beside the Christmas tree.',
    className: 'h-[300px] lg:h-auto',
  },
  {
    src: '/images/gifts-a.jpg',
    title: 'Wrapped with Love',
    tag: 'Christmas Gifts',
    description:
      'Tiny trees, red ribbon and the promise of a happy Christmas morning.',
    className: 'h-[300px] sm:col-span-1 lg:col-span-2 lg:h-auto',
  },
  {
    src: '/images/food-a.jpg',
    title: 'Sugar & Spice',
    tag: 'Festive Food',
    description:
      'Gingerbread smiles and candy canes, made sweeter by sharing them.',
    className: 'h-[300px] sm:col-span-1 lg:col-span-2 lg:h-auto',
  },
]

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const selected = selectedIndex === null ? null : galleryItems[selectedIndex]

  useEffect(() => {
    if (selectedIndex === null) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedIndex(null)
      if (event.key === 'ArrowRight') {
        setSelectedIndex((index) => (index + 1) % galleryItems.length)
      }
      if (event.key === 'ArrowLeft') {
        setSelectedIndex(
          (index) => (index - 1 + galleryItems.length) % galleryItems.length,
        )
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex])

  const showPrevious = () => {
    setSelectedIndex(
      (index) => (index - 1 + galleryItems.length) % galleryItems.length,
    )
  }

  const showNext = () => {
    setSelectedIndex((index) => (index + 1) % galleryItems.length)
  }

  return (
    <section id="gallery" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-holly/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="A gallery of wonder"
            title={
              <>
                Christmas moments,
                <span className="block italic text-gold">caught in the light.</span>
              </>
            }
            description="Wander through a little collection of the season's most beautiful things. Tap any photograph to step closer."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[190px]">
          {galleryItems.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 65}
              className={item.className}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${item.title}`}
                className="group relative h-full w-full overflow-hidden rounded-[1.4rem] border border-white/10 bg-forest text-left shadow-[0_24px_70px_-40px_rgba(0,0,0,0.9)] transition duration-500 hover:border-gold/35"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/20 to-transparent opacity-90" />
                <span className="absolute inset-0 bg-gold/0 transition duration-500 group-hover:bg-gold/5" />

                <span className="absolute right-4 top-4 grid h-9 w-9 translate-y-1 place-items-center rounded-full border border-white/25 bg-night/45 text-white/85 opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Expand size={15} />
                </span>

                <span className="absolute inset-x-0 bottom-0 block p-5 sm:p-6">
                  <span className="inline-flex rounded-full border border-gold/25 bg-night/45 px-3 py-1 text-[8px] font-bold uppercase tracking-[0.22em] text-gold backdrop-blur-sm">
                    {item.tag}
                  </span>
                  <span className="mt-3 block font-display text-2xl leading-tight text-white transition duration-300 group-hover:text-gold">
                    {item.title}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 text-center text-xs tracking-[0.18em] text-white/30">
            EVERY PICTURE TELLS A CHRISTMAS STORY
          </p>
        </Reveal>
      </div>

      {selected ? (
        <div
          className="animate-fade-in fixed inset-0 z-[80] flex items-center justify-center bg-night/95 p-4 backdrop-blur-xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Christmas gallery preview"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close gallery preview"
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-gold/40 hover:text-gold sm:right-8 sm:top-8"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showPrevious()
            }}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-night/60 text-white/80 backdrop-blur-md transition hover:border-gold/40 hover:text-gold sm:left-8"
          >
            <ChevronLeft size={21} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showNext()
            }}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-night/60 text-white/80 backdrop-blur-md transition hover:border-gold/40 hover:text-gold sm:right-8"
          >
            <ChevronRight size={21} />
          </button>

          <div
            className="animate-scale-in w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="overflow-hidden rounded-[1.5rem] border border-white/15 bg-forest/60 shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]">
              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[68vh] w-full object-contain bg-night/60"
              />
              <div className="flex flex-col gap-3 border-t border-white/10 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-gold">
                    {selected.tag}
                  </span>
                  <h3 className="mt-1 font-display text-3xl text-white">
                    {selected.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-white/55">
                    {selected.description}
                  </p>
                </div>
                <span className="text-xs tabular-nums tracking-[0.18em] text-white/35">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(galleryItems.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
