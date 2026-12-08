import { SACRED_TEXT, BLESSING, IMAGES } from '../config'

type SplashProps = {
  closing: boolean
  onOpen: () => void
}

const SPARKLES = [
  { left: '12%', top: '22%', delay: 0 },
  { left: '82%', top: '18%', delay: 1.2 },
  { left: '20%', top: '72%', delay: 2.1 },
  { left: '74%', top: '66%', delay: 0.6 },
  { left: '50%', top: '12%', delay: 1.7 },
  { left: '88%', top: '42%', delay: 2.6 },
  { left: '8%', top: '48%', delay: 3.1 },
]

export default function Splash({ closing, onOpen }: SplashProps) {
  return (
    <div className={`splash ${closing ? 'splash--closing' : ''}`}>
      <img
        src={IMAGES.holdingHands}
        alt="Bride and groom holding hands"
        className="splash__bg"
      />
      <div className="splash__scrim" />

      <div className="splash__sparkles" aria-hidden="true">
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="splash__sparkle"
            style={{ left: s.left, top: s.top, animationDelay: `${s.delay}s` }}
          />
        ))}
      </div>

      <div className="splash__content">
        <p className="splash__sacred shimmer-text">{SACRED_TEXT}</p>
        <p className="splash__blessing">{BLESSING}</p>

        <p className="splash__eyebrow">Wedding Invitation</p>
        <h1 className="splash__names">
          Yedukondalu <span className="splash__amp">&amp;</span> Pavani
        </h1>
        <p className="splash__telugu">రేవు వారి వివాహ ఆహ్వానము</p>

        <div className="splash__ring" aria-hidden="true">
          <button
            type="button"
            className="btn-shimmer splash__open"
            onPointerUp={onOpen}
            onClick={onOpen}
          >
            <span className="btn-shimmer__text">Open Invitation</span>
          </button>
        </div>
      </div>

      <div className="splash__curtain splash__curtain--top" />
      <div className="splash__curtain splash__curtain--bottom" />
    </div>
  )
}
