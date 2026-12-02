import { useState } from 'react'
import { Lightbulb, MousePointerClick, Sparkles } from 'lucide-react'
import Reveal from './Reveal'

const lightPositions = [
  { x: 220, y: 78 },
  { x: 188, y: 128 },
  { x: 252, y: 128 },
  { x: 170, y: 172 },
  { x: 220, y: 160 },
  { x: 270, y: 172 },
  { x: 158, y: 225 },
  { x: 282, y: 225 },
  { x: 132, y: 278 },
  { x: 308, y: 278 },
  { x: 195, y: 268 },
  { x: 245, y: 268 },
  { x: 220, y: 315 },
  { x: 118, y: 355 },
  { x: 322, y: 355 },
  { x: 92, y: 410 },
  { x: 348, y: 410 },
  { x: 170, y: 380 },
  { x: 270, y: 380 },
  { x: 140, y: 450 },
  { x: 300, y: 450 },
  { x: 220, y: 425 },
]

const lightColors = ['#E8C879', '#FF7A7A', '#FFFFFF', '#9FE8CF']

const ornaments = [
  { x: 202, y: 105, color: '#C62828' },
  { x: 252, y: 188, color: '#E8C879' },
  { x: 150, y: 250, color: '#C62828' },
  { x: 296, y: 300, color: '#E8C879' },
  { x: 108, y: 386, color: '#C62828' },
  { x: 332, y: 374, color: '#E8C879' },
  { x: 252, y: 458, color: '#C62828' },
  { x: 180, y: 332, color: '#E8C879' },
]

export default function InteractiveTree() {
  const [lights, setLights] = useState(() => lightPositions.map(() => true))
  const [lightsOn, setLightsOn] = useState(true)

  const litCount = lightsOn ? lights.filter(Boolean).length : 0
  const treeLit = litCount > 0

  const toggleLight = (index) => {
    setLightsOn(true)
    setLights((current) =>
      current.map((isOn, lightIndex) =>
        lightIndex === index ? !isOn : isOn,
      ),
    )
  }

  const toggleAllLights = () => {
    if (treeLit) {
      setLightsOn(false)
    } else {
      setLightsOn(true)
      setLights(lightPositions.map(() => true))
    }
  }

  return (
    <section id="tree" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.055] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                <Sparkles size={14} />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-gold">
                The wishing tree
              </span>
            </div>

            <h2 className="mt-5 max-w-xl font-display text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Give the tree
              <span className="block italic text-gold">a little glow.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/55 sm:text-base">
              Every light holds a tiny wish. Tap the bulbs to turn them on and
              off, then switch the whole tree off to see how quiet Christmas
              can be.
            </p>

            <div className="glass-panel mt-8 flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-full border transition ${
                    treeLit
                      ? 'border-gold/40 bg-gold/15 text-gold shadow-[0_0_24px_rgba(232,200,121,0.2)]'
                      : 'border-white/10 bg-white/5 text-white/35'
                  }`}
                >
                  <Lightbulb size={18} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                    {treeLit ? 'Lights glowing' : 'Lights off'}
                  </p>
                  <p className="mt-1 text-xs text-white/40">
                    {treeLit
                      ? `${litCount} of ${lightPositions.length} lights are shining`
                      : 'Tap the tree to bring the magic back'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleAllLights}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold transition hover:border-gold/60 hover:bg-gold/15"
              >
                <Lightbulb size={14} />
                {treeLit ? 'Turn lights off' : 'Light the tree'}
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-white/35">
              <MousePointerClick size={14} className="text-gold/70" />
              Click any light on the tree to make it twinkle.
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mx-auto w-full max-w-[29rem]">
              <div
                className={`pointer-events-none absolute inset-8 rounded-full blur-[70px] transition duration-700 ${
                  treeLit ? 'bg-gold/20' : 'bg-gold/0'
                }`}
              />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-forest/75 via-forest/50 to-night/80 p-3 shadow-[0_40px_120px_-50px_rgba(0,0,0,1)] sm:p-5">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(232,200,121,0.12),transparent_55%)]" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-night/60 to-transparent" />

                <svg
                  viewBox="0 0 440 560"
                  className="relative z-10 w-full drop-shadow-[0_30px_30px_rgba(0,0,0,0.45)]"
                  role="group"
                  aria-label="Interactive Christmas tree. Click the lights to toggle them."
                >
                  <defs>
                    <linearGradient id="treeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#23654e" />
                      <stop offset="55%" stopColor="#123d2f" />
                      <stop offset="100%" stopColor="#0b2b22" />
                    </linearGradient>
                    <linearGradient id="trunkGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3a241a" />
                      <stop offset="100%" stopColor="#24150f" />
                    </linearGradient>
                    <radialGradient id="starGradient" cx="50%" cy="40%" r="65%">
                      <stop offset="0%" stopColor="#fff6d9" />
                      <stop offset="60%" stopColor="#e8c879" />
                      <stop offset="100%" stopColor="#b98c3e" />
                    </radialGradient>
                    <filter id="softGlow" x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <ellipse
                    cx="220"
                    cy="522"
                    rx="124"
                    ry="18"
                    fill="#030e0b"
                    opacity="0.55"
                  />

                  <rect
                    x="202"
                    y="482"
                    width="36"
                    height="46"
                    rx="7"
                    fill="url(#trunkGradient)"
                  />

                  <polygon
                    points="220,48 156,205 284,205"
                    fill="url(#treeGradient)"
                    stroke="#2b6c54"
                    strokeWidth="1"
                  />
                  <polygon
                    points="220,130 118,342 322,342"
                    fill="url(#treeGradient)"
                    stroke="#2b6c54"
                    strokeWidth="1"
                  />
                  <polygon
                    points="220,240 64,490 376,490"
                    fill="url(#treeGradient)"
                    stroke="#2b6c54"
                    strokeWidth="1"
                  />

                  <path
                    d="M64 490 Q126 474 184 489 T304 486 T376 490"
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M118 342 Q174 330 226 341 T322 342"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  <g opacity={treeLit ? 1 : 0.35} className="transition-opacity duration-500">
                    <polygon
                      points="220,6 231,31 258,34 238,52 244,79 220,65 196,79 202,52 182,34 209,31"
                      fill="url(#starGradient)"
                      stroke="#fff4d0"
                      strokeWidth="1.2"
                      filter={treeLit ? 'url(#softGlow)' : undefined}
                    />
                    <circle
                      cx="220"
                      cy="44"
                      r="24"
                      fill="#E8C879"
                      opacity={treeLit ? 0.18 : 0}
                      className="transition-opacity duration-500"
                    />
                  </g>

                  {ornaments.map((ornament, index) => (
                    <g key={`${ornament.x}-${ornament.y}`}>
                      <line
                        x1={ornament.x}
                        y1={ornament.y - 16}
                        x2={ornament.x}
                        y2={ornament.y - 6}
                        stroke="#E8C879"
                        strokeWidth="1"
                        opacity="0.45"
                      />
                      <circle
                        cx={ornament.x}
                        cy={ornament.y}
                        r="9"
                        fill={ornament.color}
                        stroke="#f7e7b8"
                        strokeWidth="1"
                        opacity={treeLit ? 1 : 0.55}
                        className="transition-opacity duration-500"
                        style={{ animationDelay: `${index * 0.18}s` }}
                      />
                      <circle
                        cx={ornament.x - 2.5}
                        cy={ornament.y - 2.5}
                        r="2.2"
                        fill="#ffffff"
                        opacity="0.55"
                      />
                    </g>
                  ))}

                  {lightPositions.map((light, index) => {
                    const isOn = lightsOn && lights[index]
                    const color = lightColors[index % lightColors.length]
                    return (
                      <g
                        key={`${light.x}-${light.y}`}
                        role="button"
                        tabIndex={0}
                        aria-label={`Toggle light ${index + 1}`}
                        aria-pressed={isOn}
                        onClick={() => toggleLight(index)}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault()
                            toggleLight(index)
                          }
                        }}
                        className="cursor-pointer outline-none"
                      >
                        <circle
                          cx={light.x}
                          cy={light.y}
                          r="14"
                          fill={color}
                          opacity={isOn ? 0.22 : 0}
                          filter={isOn ? 'url(#softGlow)' : undefined}
                          className="transition-opacity duration-300"
                        />
                        <circle
                          cx={light.x}
                          cy={light.y}
                          r="5.2"
                          fill={isOn ? color : '#3f514a'}
                          stroke={isOn ? '#fff8e2' : '#5a6b64'}
                          strokeWidth="1"
                          className={`transition-colors duration-300 ${
                            isOn ? 'tree-light-on' : ''
                          }`}
                          style={{
                            animationDelay: `${(index % 7) * 0.26}s`,
                            transformBox: 'fill-box',
                            transformOrigin: 'center',
                          }}
                        />
                      </g>
                    )
                  })}
                </svg>

                <div className="relative z-10 flex items-center justify-center gap-2 pb-1 pt-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-white/25">
                  <Sparkles size={11} className="text-gold/60" />
                  Made of light and little wishes
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
