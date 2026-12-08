import { useInviteStore } from '../store/useInviteStore'
import { invitation } from '../data/invitation'

// Background gaana: "Mangal Rang" (~3.8 min ka hissa), envelope tap par shuru hota hai
// (browser bina tap ke awaaz nahi bajane dete). Ek baar shuru hone par lagatar bajta hai:
// khatam hone se pehle doosri copy dheere se shuru hoti hai aur pehli dheere se khatam
// (crossfade) — beech mein koi chuppi ya "restart" jaisa jhatka nahi.
// Volume Web Audio GainNode se badhta/ghatta hai (iPhone par bhi kaam karta hai).

const SRC = invitation.music.src
const VOLUME = 0.5 // poori awaaz (0–1)
const SILENT = 0.0001
const FADE_IN_S = 7 // pehli baar shuru hone par (movie jaisa)
const XFADE_S = 6 // loop crossfade
const RESUME_FADE_S = 2 // tab wapas aane / unmute par
const STOP_FADE_S = 1.2 // mute karne par

const setOn = (musicOn) => useInviteStore.setState({ musicOn })

let ctx
let master // poori awaaz (fade-in / mute)
let players = [] // [{ audio, gain }] — do copies, crossfade ke liye
let active = 0
let crossing = false
let crossTimer
let stopTimer

function makeAudio() {
  const a = new Audio(SRC)
  a.preload = 'none' // tap se pehle download nahi hoga
  a.crossOrigin = 'anonymous'
  return a
}

// AudioContext tap ke andar hi banna chahiye (warna browser awaaz block karte hain)
function ensureGraph() {
  if (players.length) return
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)
  if (AC) {
    try {
      ctx = new AC()
      master = ctx.createGain()
      master.gain.value = SILENT
      master.connect(ctx.destination)
      players = [0, 1].map((i) => {
        const audio = makeAudio()
        const gain = ctx.createGain()
        gain.gain.value = i === 0 ? 1 : 0
        ctx.createMediaElementSource(audio).connect(gain).connect(master)
        audio.addEventListener('timeupdate', () => onTime(i))
        return { audio, gain }
      })
      return
    } catch {
      ctx = null
      master = null
    }
  }
  // Bahut purane browser: ek hi audio, seedha loop
  const audio = makeAudio()
  audio.loop = true
  players = [{ audio, gain: null }]
}

// Gaana khatam hone se XFADE_S pehle: agli copy shuru, equal-power crossfade
function onTime(i) {
  if (i !== active || crossing || !useInviteStore.getState().musicOn) return
  const cur = players[i]
  const left = cur.audio.duration - cur.audio.currentTime
  if (!cur.audio.duration || left > XFADE_S) return

  const nextIdx = 1 - i
  const next = players[nextIdx]
  crossing = true
  next.audio.currentTime = 0
  next.audio
    .play()
    .then(() => {
      const dur = Math.max(1, Math.min(XFADE_S, left - 0.1))
      const n = 64
      const inC = new Float32Array(n)
      const outC = new Float32Array(n)
      for (let k = 0; k < n; k++) {
        const x = k / (n - 1)
        inC[k] = Math.sin((x * Math.PI) / 2)
        outC[k] = Math.cos((x * Math.PI) / 2)
      }
      const now = ctx.currentTime
      for (const [p, c] of [[next, inC], [cur, outC]]) {
        p.gain.gain.cancelScheduledValues(0)
        p.gain.gain.setValueAtTime(c[0], now)
        p.gain.gain.setValueCurveAtTime(c, now + 0.01, dur)
      }
      active = nextIdx
      clearTimeout(crossTimer)
      crossTimer = setTimeout(finishCross, dur * 1000 + 150)
    })
    .catch(() => {
      crossing = false
    })
}

// Crossfade turant poora karo (khatam hone par, ya beech mein pause/mute hone par)
function finishCross() {
  clearTimeout(crossTimer)
  if (!crossing) return
  crossing = false
  const old = players[1 - active]
  const cur = players[active]
  old.audio.pause()
  if (ctx) {
    const now = ctx.currentTime
    old.gain.gain.cancelScheduledValues(0)
    old.gain.gain.setValueAtTime(0, now)
    cur.gain.gain.cancelScheduledValues(0)
    cur.gain.gain.setValueAtTime(1, now)
  }
}

// Kaan ke hisaab se naram curve: badhte waqt x², ghatte waqt (1-x)²
function easedValue(from, target, x) {
  return target > from ? from + (target - from) * x * x : target + (from - target) * (1 - x) * (1 - x)
}

let fallbackTimer
function rampTo(target, seconds) {
  if (master && ctx) {
    const now = ctx.currentTime
    const g = master.gain
    const from = Math.max(g.value, SILENT)
    const curve = new Float32Array(64)
    for (let i = 0; i < curve.length; i++) curve[i] = Math.max(easedValue(from, target, i / (curve.length - 1)), SILENT)
    // Pehle se chal raha fade (jaise mute ke turant baad unmute) poora hatao, phir naya
    g.cancelScheduledValues(0)
    g.setValueAtTime(from, now)
    g.setValueCurveAtTime(curve, now + 0.01, seconds)
    return
  }
  // Fallback (Web Audio nahi hai)
  const a = players[0]?.audio
  if (!a) return
  clearInterval(fallbackTimer)
  const steps = 40
  const from = a.volume
  let i = 0
  fallbackTimer = setInterval(() => {
    i++
    a.volume = Math.min(1, Math.max(0, easedValue(from, target, i / steps)))
    if (i >= steps) clearInterval(fallbackTimer)
  }, (seconds * 1000) / steps)
}

function pauseAll() {
  finishCross()
  players.forEach((p) => p.audio.pause())
}

function start(fadeSeconds) {
  clearTimeout(stopTimer)
  ensureGraph()
  if (ctx?.state === 'suspended') ctx.resume()
  if (master) {
    master.gain.cancelScheduledValues(0)
    master.gain.setValueAtTime(SILENT, ctx.currentTime)
  } else {
    players[0].audio.volume = 0
  }
  const p = players[active].audio.play()
  const go = () => rampTo(VOLUME, fadeSeconds)
  if (p && p.then) p.then(go).catch(() => setOn(false))
  else go()
}

// Envelope tap par
export function playMusic() {
  setOn(true)
  start(FADE_IN_S)
}

export function pauseMusic() {
  setOn(false)
  rampTo(SILENT, STOP_FADE_S)
  clearTimeout(stopTimer)
  stopTimer = setTimeout(pauseAll, STOP_FADE_S * 1000 + 100)
}

export function toggleMusic() {
  if (useInviteStore.getState().musicOn) pauseMusic()
  else {
    setOn(true)
    start(RESUME_FADE_S)
  }
}

// Tab / app badalne par: turant ruko; wapas aane par dheere se shuru
export function onVisibilityChange() {
  if (!players.length) return
  if (document.hidden) {
    clearTimeout(stopTimer)
    pauseAll()
  } else if (useInviteStore.getState().musicOn) {
    start(RESUME_FADE_S)
  }
}

// Sirf development (npm run dev) mein testing ke liye — live site par nahi
if (import.meta.env.DEV && typeof window !== 'undefined') {
  window.__musicDebug = () => ({
    master: master ? master.gain.value : players[0]?.audio.volume,
    state: ctx?.state,
    active,
    crossing,
    players: players.map((p) => ({ t: +p.audio.currentTime.toFixed(2), paused: p.audio.paused, gain: p.gain ? +p.gain.gain.value.toFixed(3) : null })),
    seek: (s) => { players[active].audio.currentTime = s },
  })
}
