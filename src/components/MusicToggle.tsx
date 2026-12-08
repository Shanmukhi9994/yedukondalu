import { useEffect, useRef, useState } from 'react'
import { Music, Pause } from 'lucide-react'
import { MUSIC_CONFIG } from '../config'

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio(MUSIC_CONFIG.src)
    audio.loop = true
    audio.volume = 0.65
    audioRef.current = audio

    // Try to start automatically (allowed after the "Open Invitation" tap).
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false))

    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
    }
  }

  return (
    <button
      type="button"
      className={`music-toggle ${playing ? 'music-toggle--on' : ''}`}
      onClick={toggle}
      aria-label={playing ? 'Pause wedding song' : 'Play wedding song'}
      title={MUSIC_CONFIG.title}
    >
      {playing ? <Pause size={18} /> : <Music size={18} />}
    </button>
  )
}
