import { useMemo } from 'react'

function createFlakes(count) {
  return Array.from({ length: count }, (_, index) => {
    const size = Math.random() * 3.4 + 1.6
    return {
      id: index,
      left: Math.random() * 100,
      size,
      duration: Math.random() * 11 + 9,
      delay: Math.random() * -20,
      drift: Math.random() * 160 - 80,
      opacity: Math.random() * 0.55 + 0.35,
      blur: size < 2.4 ? 0.6 : 0,
    }
  })
}

export default function Snowfall() {
  const flakes = useMemo(() => createFlakes(64), [])

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            filter: flake.blur ? `blur(${flake.blur}px)` : 'none',
            '--duration': `${flake.duration}s`,
            '--delay': `${flake.delay}s`,
            '--drift': `${flake.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
