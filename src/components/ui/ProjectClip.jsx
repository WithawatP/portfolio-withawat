import { useEffect, useId, useRef, useState } from 'react'
import Icon from './Icon'

// design.md 6.4: the device panel's screen plays a short muted loop. The screen itself is the play and pause
// button (click, tap, Enter, Space); a small glyph shows for a moment after a toggle or on keyboard focus,
// and nothing stays on the picture. The clip plays only while about a quarter of it is on screen, and
// pauses off screen. With reduced motion it waits on its poster until the reader presses Play.
// `choice` is the reader's own 'play' or 'pause' (null until they press), kept by the section, so a pause
// holds when the project changes.
const VISIBLE_RATIO = 0.25

export default function ProjectClip({ sources, description, labels, choice, onChoice, reduced }) {
  const videoRef = useRef(null)
  const buttonRef = useRef(null)
  const syncRef = useRef(null)
  const wantRef = useRef(false)
  const [flash, setFlash] = useState(null)
  const descriptionId = useId()
  const wantPlay = choice ? choice === 'play' : !reduced

  useEffect(() => {
    const video = videoRef.current
    // React sets `muted` as a property only on the client; a muted clip is also what lets it play by script.
    video.muted = true
    let visible = false

    const sync = () => {
      if (visible && wantRef.current) {
        if (video.paused) video.play()?.catch(() => {})
      } else if (!video.paused) {
        video.pause()
      }
    }
    syncRef.current = sync

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= VISIBLE_RATIO
        sync()
      },
      { threshold: [0, VISIBLE_RATIO] }
    )
    observer.observe(buttonRef.current)
    return () => {
      observer.disconnect()
      syncRef.current = null
      video.pause()
    }
  }, [])

  useEffect(() => {
    wantRef.current = wantPlay
    syncRef.current?.()
  }, [wantPlay])

  // The glyph shows what the screen does next, like its label.
  const showGlyph = (playNext) => setFlash((old) => ({ icon: playNext ? 'pause' : 'play', n: (old?.n ?? 0) + 1 }))

  const toggle = () => {
    const next = !wantPlay
    onChoice(next ? 'play' : 'pause')
    showGlyph(next)
  }

  const handleFocus = (event) => {
    let keyboard = false
    try {
      keyboard = event.currentTarget.matches(':focus-visible')
    } catch {
      keyboard = false
    }
    if (keyboard) showGlyph(wantPlay)
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggle}
      onFocus={handleFocus}
      aria-label={wantPlay ? labels.pause : labels.play}
      aria-describedby={descriptionId}
      className="device-clip relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl bg-screen focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={sources.poster}
        width="1200"
        height="750"
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none block h-full w-full object-cover"
      >
        <source src={sources.webm} type="video/webm" />
        <source src={sources.mp4} type="video/mp4" />
      </video>
      <span id={descriptionId} className="sr-only">
        {description}
      </span>
      {flash && (
        <span
          key={flash.n}
          aria-hidden="true"
          onAnimationEnd={() => setFlash(null)}
          className="clip-glyph absolute left-1/2 top-1/2 -ml-6 -mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-ground text-ink sh-key"
        >
          <Icon name={flash.icon} className="h-5 w-5" strokeWidth={2} />
        </span>
      )}
    </button>
  )
}
