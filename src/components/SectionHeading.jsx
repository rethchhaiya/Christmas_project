export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}) {
  const centered = align === 'center'

  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      <div
        className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
      >
        <span className="h-px w-9 bg-gradient-to-r from-transparent to-gold/70" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
          {eyebrow}
        </span>
        <span className="h-px w-9 bg-gradient-to-l from-transparent to-gold/70" />
      </div>
      <h2 className="mt-5 font-display text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-8 text-white/60 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  )
}
