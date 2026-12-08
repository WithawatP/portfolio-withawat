import { useEffect, useRef, useState } from 'react'
import KnobSwitch from './ui/KnobSwitch'
import CountUp from './ui/CountUp'
import Icon from './ui/Icon'
import { IconKey } from './ui/Key'
import ProjectClip from './ui/ProjectClip'
import { useContent } from '../lib/content'
import { useMediaQuery } from '../lib/useMediaQuery'
import manydokkWebm from '../assets/clips/manydokk-loop.webm'
import manydokkMp4 from '../assets/clips/manydokk-loop.mp4'
import manydokkPoster from '../assets/clips/manydokk-loop.webp'
import atelierWebm from '../assets/clips/atelier-loop.webm'
import atelierMp4 from '../assets/clips/atelier-loop.mp4'
import atelierPoster from '../assets/clips/atelier-loop.webp'

// Each project's clip in the screen, by the project's id in portfolio.js: WebM first, MP4 for Safari.
const CLIPS = {
  manydokk: { webm: manydokkWebm, mp4: manydokkMp4, poster: manydokkPoster },
  atelier: { webm: atelierWebm, mp4: atelierMp4, poster: atelierPoster },
}

const PROJECT_VIEWS = ['build', 'test']

const EYEBROW = 'text-eyebrow font-semibold uppercase tracking-caps text-label'
const SMALL_LABEL = 'text-eyebrow font-semibold uppercase tracking-caps-sm text-label'
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

// design.md 6.1: the project keys. One Key per project in a radio group; the selected key stays pressed in
// with its LED lit, the other stays raised. Arrow keys, Home and End move between them, as on the switch.
function ProjectKeys({ projects, value, onChange, label }) {
  const buttonRefs = useRef([])
  const activeIndex = Math.max(
    0,
    projects.findIndex((project) => project.id === value)
  )

  const select = (index) => {
    onChange(projects[index].id)
    buttonRefs.current[index]?.focus()
  }

  const handleKeyDown = (event, index) => {
    const count = projects.length
    let next = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + count) % count
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = count - 1
    else return
    event.preventDefault()
    select(next)
  }

  return (
    <div role="radiogroup" aria-label={label} className="grid grid-cols-2 gap-3 wide:flex wide:gap-5">
      {projects.map((project, index) => {
        const isActive = index === activeIndex
        return (
          <button
            key={project.id}
            ref={(node) => {
              buttonRefs.current[index] = node
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`inline-flex min-w-0 items-center justify-center gap-[9px] whitespace-nowrap rounded-[10px] border border-ground bg-ground px-3 py-3.5 text-[15px] font-semibold [transition:all_.3s] wide:px-[26px] ${FOCUS} ${
              isActive
                ? 'cursor-default text-ink sh-key-pressed'
                : 'cursor-pointer text-switch-off sh-key active:text-key-pressed active:sh-key-pressed'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full [transition:all_.3s] ${
                isActive ? 'bg-accent [box-shadow:var(--led-glow)]' : 'bg-faint'
              }`}
            />
            {project.name}
          </button>
        )
      })}
    </div>
  )
}

function BuildView({ title, rows }) {
  return (
    <div className="flex flex-col gap-[18px]">
      <h4 className={EYEBROW}>{title}</h4>
      <ul className="flex flex-col gap-[18px]">
        {rows.map((row) => (
          <li key={row.title} className="flex items-center gap-3.5">
            <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full text-ink-2 sh-well">
              <Icon name={row.icon} className="h-[19px] w-[19px]" />
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[15px] font-semibold text-ink">{row.title}</span>
              <span className="text-[13px] leading-normal text-muted">{row.line}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function TestView({ testing, active }) {
  return (
    <div className="flex flex-col gap-[18px]">
      <h4 className={EYEBROW}>{testing.title}</h4>
      <div className="flex items-baseline gap-3.5">
        <span className="font-display text-[clamp(42px,4vw,56px)] leading-none text-accent">
          <CountUp value={testing.count} active={active} />
        </span>
        <span className="max-w-[240px] text-[13px] leading-normal text-muted">
          {testing.countCaption}
        </span>
      </div>
      {testing.notes.map((note) => (
        <div key={note.tag} className="flex flex-col gap-1">
          <span className={SMALL_LABEL}>{note.tag}</span>
          <p className="text-sm leading-[1.55] text-ink">{note.short}</p>
        </div>
      ))}
    </div>
  )
}

// design.md 7, peak 2: the panel's entrance. It plays once about a quarter of the panel is on screen:
// the panel rises (0.65s), its screen lights up (0.6s, in index.css), then the switch LED lights (0.3s).
// It plays again only after the panel has gone off the bottom of the screen (the reader scrolled back
// above it). Coming back to it from below, or with reduced motion, it is simply finished.
const INTRO_THRESHOLD = 0.25
const LED_DELAY_MS = 1250

function useDeviceIntro(introRef) {
  // The finished pose is the default, so without JavaScript nothing is left hidden.
  const [pose, setPose] = useState('play')
  const [ledLit, setLedLit] = useState(true)

  useEffect(() => {
    const intro = introRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let observer = null
    let timer = 0
    let current = 'play'

    const show = (next, lit) => {
      current = next
      setPose(next)
      setLedLit(lit)
    }
    const finish = () => {
      clearTimeout(timer)
      show('play', true)
    }
    const reset = () => {
      clearTimeout(timer)
      show('ready', false)
    }
    const play = () => {
      show('play', false)
      timer = window.setTimeout(() => setLedLit(true), LED_DELAY_MS)
    }

    const apply = () => {
      observer?.disconnect()
      if (!motion.matches) {
        finish()
        return
      }
      if (intro.getBoundingClientRect().top >= window.innerHeight) reset()
      else finish()

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            const below = entry.boundingClientRect.top >= entry.rootBounds.bottom
            // Off the bottom: ready to play again. Off the top without playing (a nav tap went past): finished.
            if (below) reset()
            else if (current === 'ready') finish()
            return
          }
          if (current === 'ready' && entry.intersectionRatio >= INTRO_THRESHOLD) play()
        },
        { threshold: [0, INTRO_THRESHOLD] }
      )
      observer.observe(intro)
    }

    apply()
    motion.addEventListener('change', apply)
    return () => {
      motion.removeEventListener('change', apply)
      observer?.disconnect()
      clearTimeout(timer)
    }
  }, [introRef])

  return { pose, ledLit }
}

export default function FeaturedProject() {
  const { projects, ui } = useContent()
  const projectViews = PROJECT_VIEWS.map((id) => ({ id, label: ui.featured.views[id] }))
  const [projectId, setProjectId] = useState(projects[0].id)
  const [projectView, setProjectView] = useState('build')
  const [clipChoice, setClipChoice] = useState(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const introRef = useRef(null)
  const { pose, ledLit } = useDeviceIntro(introRef)
  const project = projects.find((item) => item.id === projectId) ?? projects[0]

  return (
    <section
      id="featured"
      aria-labelledby="featured-title"
      className="flex flex-col gap-7 wide:gap-12"
    >
      <div className="flex flex-col gap-7 wide:gap-10">
        <div className="flex flex-col gap-4 wide:gap-[18px]">
          <h2 id="featured-title" className={EYEBROW}>
            {ui.featured.eyebrow}
          </h2>
          <ProjectKeys
            projects={projects}
            value={projectId}
            onChange={setProjectId}
            label={ui.featured.projectsLabel}
          />
        </div>

        {/* Every project's heading shares one grid cell, so the block keeps the tallest height. */}
        <div className="grid">
          {projects.map((item) => {
            const isActive = item.id === projectId
            return (
              <div
                key={item.id}
                inert={!isActive}
                className={`col-start-1 row-start-1 flex min-w-0 flex-col gap-6 wide:flex-row wide:flex-wrap wide:items-end wide:justify-between wide:gap-10 ${
                  isActive ? 'visible' : 'invisible'
                }`}
              >
                <div className="flex max-w-[620px] flex-col gap-3.5">
                  <p className={EYEBROW}>{item.context}</p>
                  <h3 className="text-[clamp(32px,3.4vw,48px)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
                    {item.name}
                  </h3>
                  <p className="text-[clamp(15px,1.2vw,17px)] leading-[1.65] text-body">
                    {item.summary}
                  </p>
                </div>
                <dl className="flex flex-wrap gap-x-10 gap-y-4">
                  {item.facts.map((fact) => (
                    <div key={fact.label} className="flex flex-col gap-1">
                      <dt className={SMALL_LABEL}>{fact.label}</dt>
                      <dd className="text-sm font-semibold text-ink">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )
          })}
        </div>
      </div>

      {/* The wrapper is what the observer watches: it never moves, while the panel inside starts lower. */}
      <div ref={introRef} data-intro={pose} className="device-intro">
        <div className="device-panel flex flex-col gap-6 rounded-[32px] bg-ground p-4 sh-device wide:grid wide:grid-cols-[55fr_45fr] wide:gap-10 wide:rounded-[48px] wide:p-8">
          <div className="flex min-w-0 flex-col justify-center">
            <div className="device-screen rounded-3xl p-2.5 sh-screen">
              <ProjectClip
                key={project.id}
                sources={CLIPS[project.id]}
                description={ui.featured.clip.description[project.id]}
                labels={ui.featured.clip}
                choice={clipChoice}
                onChoice={setClipChoice}
                reduced={reduced}
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-6 px-1 pb-2 wide:gap-8 wide:py-2 wide:pl-0 wide:pr-2">
            <KnobSwitch
              options={projectViews}
              value={projectView}
              onChange={setProjectView}
              ariaLabel={ui.featured.viewsLabel}
              role="radiogroup"
              showLed
              ledLit={ledLit}
              className="w-full max-w-[320px] self-center"
            />

            {/* Every project's side (both views, tech line, keys) shares one grid cell, and so do the two
                views inside it, so the panel keeps the tallest height whatever is selected. */}
            <div className="grid">
              {projects.map((item) => {
                const isProject = item.id === projectId
                return (
                  <div
                    key={item.id}
                    inert={!isProject}
                    className={`col-start-1 row-start-1 flex min-w-0 flex-col gap-6 wide:gap-8 ${
                      isProject ? 'visible' : 'invisible'
                    }`}
                  >
                    <div aria-live="polite" className="grid">
                      {projectViews.map((view) => {
                        const isActive = view.id === projectView
                        // `visible` on a child would show it inside a hidden project, so it needs both.
                        const isShown = isProject && isActive
                        return (
                          <div
                            key={view.id}
                            inert={!isActive}
                            className={`col-start-1 row-start-1 min-w-0 ${isShown ? 'visible' : 'invisible'}`}
                          >
                            {view.id === 'build' ? (
                              <BuildView title={item.buildTitle} rows={item.buildRows} />
                            ) : (
                              <TestView testing={item.testing} active={isShown} />
                            )}
                          </div>
                        )
                      })}
                    </div>

                    <p className="text-[13px] leading-[1.6] text-muted">{item.techLine.join(' · ')}</p>

                    <div className="grid grid-cols-4 gap-2 wide:flex wide:gap-7">
                      {item.links.map((link) => (
                        <IconKey
                          key={link.label}
                          href={link.href}
                          icon={link.icon}
                          label={link.shortLabel}
                          external
                        />
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
