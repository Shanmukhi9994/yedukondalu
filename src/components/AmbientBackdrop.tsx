import { useMemo } from 'react'
import type { CSSProperties } from 'react'

type Particle = {
  left: number
  size: number
  delay: number
  duration: number
  drift: number
  opacity: number
}

function makeParticles(count: number, minSize: number, maxSize: number): Particle[] {
  return Array.from({ length: count }, () => ({
    left: Math.random() * 100,
    size: minSize + Math.random() * (maxSize - minSize),
    delay: Math.random() * 24,
    duration: 14 + Math.random() * 18,
    drift: -60 + Math.random() * 120,
    opacity: 0.35 + Math.random() * 0.45,
  }))
}

function particleStyle(p: Particle): CSSProperties {
  return {
    left: `${p.left}%`,
    width: `${p.size}px`,
    height: `${p.size}px`,
    animationDelay: `${p.delay}s`,
    animationDuration: `${p.duration}s`,
    '--drift': `${p.drift}px`,
    opacity: p.opacity,
  } as CSSProperties
}

export default function AmbientBackdrop() {
  const leaves = useMemo(() => makeParticles(7, 16, 26), [])
  const petals = useMemo(() => makeParticles(10, 10, 16), [])
  const motes = useMemo(() => makeParticles(14, 3, 6), [])

  return (
    <div className="ambient" aria-hidden="true">
      {leaves.map((p, i) => (
        <span key={`leaf-${i}`} className="ambient__leaf" style={particleStyle(p)} />
      ))}
      {petals.map((p, i) => (
        <span key={`petal-${i}`} className="ambient__petal" style={particleStyle(p)} />
      ))}
      {motes.map((p, i) => (
        <span key={`mote-${i}`} className="ambient__mote" style={particleStyle(p)} />
      ))}
    </div>
  )
}
