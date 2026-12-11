import { useEffect, useState } from 'react'

// Opening animation, played once per page load: bamboo culms grow out of
// the ground, leaves sprout, the brand rises, then the whole curtain lifts
// to reveal the store. Click, tap or any key skips it.
const PLAY_MS = 2300
const LEAVE_MS = 750

// Lets the home carousel hold its first slide until the curtain lifts.
let lifted = false
export const introLifted = () => lifted
const lift = () => {
  if (lifted) return
  lifted = true
  window.dispatchEvent(new Event('intro:lifted'))
}

// left (%), height (vh), width (px), delay (ms), segment length (px)
const STALKS = [
  [4, 78, 26, 0, 74],
  [13, 58, 18, 160, 56],
  [22, 92, 30, 80, 86],
  [70, 86, 28, 120, 80],
  [80, 62, 20, 260, 60],
  [90, 96, 32, 40, 90],
  [97, 70, 22, 200, 66],
]

const WORD_A = 'GreenLife'.split('')
const WORD_B = 'Bamboo'.split('')

export default function Intro() {
  const [phase, setPhase] = useState('play') // play -> leave -> done

  useEffect(() => {
    if (phase !== 'play') lift()
    if (phase === 'done') return
    const t = setTimeout(
      () => setPhase(phase === 'play' ? 'leave' : 'done'),
      phase === 'play' ? PLAY_MS : LEAVE_MS,
    )
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase === 'done') return
    const skip = () => setPhase((p) => (p === 'play' ? 'leave' : p))
    window.addEventListener('keydown', skip)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', skip)
      document.documentElement.style.overflow = ''
    }
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      className={'intro' + (phase === 'leave' ? ' is-leaving' : '')}
      onClick={() => setPhase('leave')}
      role="presentation"
    >
      <div className="intro__sun" />
      {STALKS.map(([left, h, w, delay, seg], n) => (
        <div
          key={n}
          className="intro__stalk"
          style={{ left: left + '%', height: h + 'vh', width: w, '--d': delay + 'ms', '--seg': seg + 'px' }}
        >
          <i className="intro__leaf intro__leaf--l" />
          <i className="intro__leaf intro__leaf--r" />
        </div>
      ))}

      <div className="intro__brand">
        <span className="intro__mark"><img src="images/gl/logo.png" alt="" /></span>
        <p className="intro__word" aria-label="GreenLife Bamboo">
          {WORD_A.map((c, n) => <span key={'a' + n} style={{ '--d': 700 + n * 45 + 'ms' }}>{c}</span>)}
          <b>{WORD_B.map((c, n) => <span key={'b' + n} style={{ '--d': 1110 + n * 45 + 'ms' }}>{c}</span>)}</b>
        </p>
        <p className="intro__tag">Plastic-free, from our grove to your kitchen</p>
      </div>
      <div className="intro__ground" />
    </div>
  )
}
