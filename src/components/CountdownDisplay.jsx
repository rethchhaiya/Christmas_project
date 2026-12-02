export default function CountdownDisplay({ countdown, compact = false }) {
  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ]

  return (
    <div className={`grid grid-cols-4 ${compact ? 'gap-2' : 'gap-2.5 sm:gap-4'}`}>
      {units.map((unit) => (
        <div
          key={unit.label}
          className={
            compact
              ? 'rounded-xl border border-white/10 bg-night/35 px-2 py-2.5 backdrop-blur-md'
              : 'rounded-2xl border border-white/10 bg-white/[0.045] px-2 py-5 shadow-[0_20px_60px_-40px_rgba(232,200,121,0.5)] backdrop-blur-sm sm:px-4 sm:py-6'
          }
        >
          <div
            className={
              compact
                ? 'font-display text-2xl leading-none tracking-tight text-white'
                : 'font-display text-4xl leading-none tracking-tight text-white sm:text-5xl lg:text-6xl'
            }
          >
            {String(unit.value).padStart(2, '0')}
          </div>
          <div
            className={
              compact
                ? 'mt-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-white/45'
                : 'mt-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-white/45 sm:text-[10px]'
            }
          >
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  )
}
