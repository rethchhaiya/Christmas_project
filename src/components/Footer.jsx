import {
  ArrowUp,
  Bird,
  Camera,
  MessageCircle,
  Play,
  TreePine,
} from 'lucide-react'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Christmas Gallery', href: '#gallery' },
  { label: 'Activities', href: '#activities' },
  { label: 'Wishing Tree', href: '#tree' },
  { label: 'Wishes', href: '#wishes' },
  { label: 'About Christmas', href: '#about' },
]

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com', icon: Camera },
  { label: 'Facebook', href: 'https://www.facebook.com', icon: MessageCircle },
  { label: 'YouTube', href: 'https://www.youtube.com', icon: Play },
  { label: 'Twitter', href: 'https://www.twitter.com', icon: Bird },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#04110d]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[100px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.8fr_0.8fr]">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label="Christmas Wonderland home"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                <TreePine size={21} strokeWidth={1.7} />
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
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/40">
              A small corner of the internet where the snow keeps falling, the
              lights keep glowing and there is always room for one more wish.
            </p>
            <p className="mt-5 font-display text-lg italic text-gold/75">
              Merry Christmas, and a little magic to you.
            </p>
          </div>

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-gold/70">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 transition hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-gold/70">
              Follow the glow
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/45 transition hover:-translate-y-0.5 hover:border-gold/40 hover:bg-gold/10 hover:text-gold"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
            <a
              href="#home"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white/35 transition hover:text-gold"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full border border-white/10">
                <ArrowUp size={13} />
              </span>
              Back to the top
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-[10px] leading-5 text-white/25 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Christmas Wonderland. Made with love, snow and a little
            sparkle.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Photography via Pexels</span>
            <span className="hidden h-1 w-1 rounded-full bg-white/20 sm:block" />
            <span>
              Music by{' '}
              <a
                href="https://incompetech.com"
                target="_blank"
                rel="noreferrer"
                className="text-gold/50 underline decoration-gold/20 underline-offset-2 transition hover:text-gold"
              >
                Kevin MacLeod
              </a>{' '}
              · CC BY 3.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
