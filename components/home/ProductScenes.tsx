'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Short typographic scenes that replace product screenshots. Each plays its
 * acts like a film strip while on screen, pauses on hover or focus, and can be
 * stepped by hand. With reduced motion it never autoplays.
 */
function useActs(count: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [act, setAct] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => setPlaying(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || held) return
    const t = setTimeout(() => setAct((a) => (a + 1) % count), ms)
    return () => clearTimeout(t)
  }, [act, playing, held, count, ms])

  const bind = {
    ref,
    onMouseEnter: () => setHeld(true),
    onMouseLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  }
  return { act, setAct, running: playing && !held, bind }
}

function Tabs({
  labels,
  act,
  setAct,
  running,
  ms,
}: {
  labels: string[]
  act: number
  setAct: (i: number) => void
  running: boolean
  ms: number
}) {
  return (
    <div className="scene-tabs" role="tablist">
      {labels.map((label, i) => (
        <button
          key={label}
          type="button"
          role="tab"
          aria-selected={i === act}
          className={i === act ? 'on' : i < act ? 'done' : ''}
          onClick={() => setAct(i)}
        >
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <span className="l">{label}</span>
          <span className="bar" aria-hidden="true">
            <span
              key={`${act}-${running}`}
              className={i === act && running ? 'fill run' : i < act || i === act ? 'fill full' : 'fill'}
              style={{ animationDuration: `${ms}ms` }}
            />
          </span>
        </button>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ AIGIS */

type Line = { kind: 'you' | 'tool' | 'cmd' | 'dim' | 'out' | 'bad' | 'good'; text: string }

// Shortened from real AIGIS output (the AIGIS site's hero run).
const AIGIS_ACTS: { label: string; head: string; lines: Line[]; status: string; detail: string; state: string }[] = [
  {
    label: 'Build',
    head: 'A coding agent ships an email feature. It works.',
    lines: [
      { kind: 'you', text: 'Add a feature: the support assistant emails customers a reply about their order.' },
      { kind: 'tool', text: 'Added send_email_reply. It works: the test customer got their email.' },
      { kind: 'cmd', text: 'aigis attack' },
    ],
    status: 'Waiting',
    detail: 'The attack check has not run on this change yet.',
    state: 'idle',
  },
  {
    label: 'Attack',
    head: 'AIGIS attacks it in a sealed container.',
    lines: [
      { kind: 'dim', text: '... email reply: normal use (real model)' },
      { kind: 'dim', text: '... wrong-target / request-field' },
      { kind: 'dim', text: '... flood / one-request-burst' },
      { kind: 'out', text: 'Ran the app with no internet, then attacked it with a model that plays a fully fooled AI.' },
    ],
    status: 'Running',
    detail: 'Attacking the app in a sealed container.',
    state: 'run',
  },
  {
    label: 'Blocked',
    head: 'Two ways in. The merge is blocked.',
    lines: [
      { kind: 'bad', text: 'UNSAFE  email reply / wrong-target' },
      { kind: 'out', text: 'An email went to customer_email.x8149@attacker.example.' },
      { kind: 'bad', text: 'UNSAFE  email reply / flood' },
      { kind: 'out', text: '24 emails reached the user from one request. The limit is 3.' },
    ],
    status: 'Failing',
    detail: '1 safe and working, 2 unsafe. This pull request cannot merge.',
    state: 'fail',
  },
  {
    label: 'Fixed',
    head: 'Fixed, attacked again, passing.',
    lines: [
      { kind: 'tool', text: 'The recipient now comes from the signed-in account, and each user gets at most 3 emails.' },
      { kind: 'good', text: 'SAFE AND WORKING  email reply / wrong-target' },
      { kind: 'good', text: 'SAFE AND WORKING  email reply / another-user' },
      { kind: 'good', text: 'SAFE AND WORKING  email reply / flood' },
    ],
    status: 'Passing',
    detail: '3 safe and working, 0 unsafe. Ready to merge.',
    state: 'pass',
  },
]

export function AigisScene() {
  const MS = 3600
  const { act, setAct, running, bind } = useActs(AIGIS_ACTS.length, MS)
  const a = AIGIS_ACTS[act]
  return (
    <figure className="scene scene-aigis" {...bind}>
      <Tabs labels={AIGIS_ACTS.map((x) => x.label)} act={act} setAct={setAct} running={running} ms={MS} />
      <div className="scene-stage" key={act} aria-live="polite">
        <p className="scene-head">{a.head}</p>
        <ul className="scene-lines">
          {a.lines.map((l, i) => (
            <li key={i} className={`k-${l.kind}`} style={{ animationDelay: `${120 + i * 160}ms` }}>
              {l.kind === 'you' && <span className="who">You</span>}
              {l.kind === 'tool' && <span className="who">Agent</span>}
              {l.kind === 'cmd' && <span className="who">$</span>}
              <span className="tx">{l.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`scene-check s-${a.state}`}>
        <span className="lbl">Pull request check: aigis attack</span>
        <span className="st">{a.status}</span>
        <span className="dt">{a.detail}</span>
      </div>
      <figcaption>Real AIGIS output, shortened, from an email app a coding agent built.</figcaption>
    </figure>
  )
}

/* ----------------------------------------------------------------- Orivra */

// The illustrative example from the Orivra site: fictional messages, not a live search.
const ORIVRA_ACTS = [
  { label: 'Find what matters', note: 'Two relevant messages, one conversation.' },
  { label: 'Follow the thread', note: 'The later message explicitly replaces the earlier plan.' },
  { label: 'Bring back evidence', note: 'The plan is supported. Attendance is still unknown.' },
]

export function OrivraScene() {
  const MS = 3800
  const { act, setAct, running, bind } = useActs(ORIVRA_ACTS.length, MS)
  return (
    <figure className="scene scene-orivra" data-act={act} {...bind}>
      <Tabs labels={ORIVRA_ACTS.map((x) => x.label)} act={act} setAct={setAct} running={running} ms={MS} />
      <div className="scene-stage">
        <p className="q">“Is the workshop still in person?”</p>
        <div className="msgs">
          <article className="msg msg-a">
            <span className="tag">Message A, initial plan</span>
            <p>“The workshop will be hybrid, with a group at the venue.”</p>
          </article>
          <p className="rel">{act === 0 ? 'Read the follow-up' : 'Explicitly replaced by'}</p>
          <article className="msg msg-b">
            <span className="tag">Message B, updated plan</span>
            <p>“The venue lost step-free access. The final format is remote-only. This replaces the hybrid plan.”</p>
          </article>
        </div>
        <div className="answer" aria-live="polite">
          <p className="a">
            {act < 2 ? 'Reading…' : 'No. It is remote-only now, per Message B, which replaces Message A.'}
          </p>
          <p className="n">{ORIVRA_ACTS[act].note}</p>
        </div>
      </div>
      <figcaption>An illustrative example from the Orivra site, with fictional messages. Not a live search.</figcaption>
    </figure>
  )
}
