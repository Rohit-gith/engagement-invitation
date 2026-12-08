import { useInviteStore } from '../store/useInviteStore'
import { invitation } from '../data/invitation'

// Background gaana: "Mangal Rang" ka mukhya hissa (file pehle se kata hua hai)
// Envelope tap par shuru hota hai (browser bina tap ke awaaz nahi bajane dete).
// Movie jaisa smooth: Web Audio GainNode se volume curve par dheere badhta/ghatta hai
// (ye iPhone par bhi kaam karta hai, jahan audio.volume kaam nahi karta).

const SRC = invitation.music.src
const VOLUME = 0.5 // poori awaaz (0–1)
const SILENT = 0.0001 // exponential ramp 0 tak nahi ja sakta
const FADE_IN_S = 7 // pehli baar shuru hone par
const LOOP_FADE_S = 3 // loop ke kinaaron par
const RESUME_FADE_S = 2 // tab wapas aane / unmute par
const STOP_FADE_S = 1.2 // mute karne par

const setOn = (musicOn) => useInviteStore.setState({ musicOn })

let audio
let ctx
let gain
let fadingOut = false
let stopTimer

export function getAudio() {
  if (!audio) {
    audio = new Audio(SRC)
    audio.preload = 'none' // tap se pehle download nahi hoga
    audio.crossOrigin = 'anonymous'

    // Loop: end se pehle dheere band, phir shuru se dheere chalu
    audio.addEventListener('timeupdate', () => {
      const left = audio.duration - audio.currentTime
      if (!fadingOut && audio.duration && left < LOOP_FADE_S) {
        fadingOut = true
        rampTo(SILENT, Math.max(0.3, left - 0.1))
      }
    })
    audio.addEventListener('ended', () => {
      fadingOut = false
      audio.currentTime = 0
      if (useInviteStore.getState().musicOn) {
        audio.play().then(() => rampTo(VOLUME, LOOP_FADE_S)).catch(() => {})
      }
    })
  }
  return audio
}

// AudioContext tap ke andar hi banna chahiye (warna browser awaaz block karte hain)
function ensureGraph() {
  if (ctx || typeof window === 'undefined') return
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return // bahut purane browser: seedha audio.volume use hoga
  try {
    ctx = new AC()
    gain = ctx.createGain()
    gain.gain.value = SILENT
    ctx.createMediaElementSource(getAudio()).connect(gain).connect(ctx.destination)
  } catch {
    ctx = null
    gain = null
  }
}

// Kaan ke hisaab se naram curve: badhte waqt shuru se halki sunai de aur barabar badhe,
// ghatte waqt dheere dheere khatam ho (koi jhatka nahi)
function easedValue(from, target, x) {
  return target > from
    ? from + (target - from) * x * x // ease-in (x²)
    : target + (from - target) * (1 - x) * (1 - x) // ease-out
}

let fallbackTimer
function rampTo(target, seconds) {
  const a = getAudio()
  if (gain && ctx) {
    const now = ctx.currentTime
    const g = gain.gain
    const from = Math.max(g.value, SILENT)
    const curve = new Float32Array(64)
    for (let i = 0; i < curve.length; i++) curve[i] = Math.max(easedValue(from, target, i / (curve.length - 1)), SILENT)
    g.cancelScheduledValues(now)
    g.setValueAtTime(from, now)
    g.setValueCurveAtTime(curve, now + 0.01, seconds)
    return
  }
  // Fallback (Web Audio nahi hai)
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

function start(fadeSeconds) {
  const a = getAudio()
  clearTimeout(stopTimer)
  ensureGraph()
  if (ctx?.state === 'suspended') ctx.resume()
  if (gain) gain.gain.value = SILENT
  else a.volume = 0
  const p = a.play()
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
  stopTimer = setTimeout(() => getAudio().pause(), STOP_FADE_S * 1000 + 100)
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
  const a = getAudio()
  if (document.hidden) {
    a.pause()
  } else if (useInviteStore.getState().musicOn) {
    start(RESUME_FADE_S)
  }
}


// Sirf development (npm run dev) mein testing ke liye — live site par nahi
if (import.meta.env.DEV && typeof window !== 'undefined') {
  window.__musicDebug = () => ({ gain: gain ? gain.gain.value : audio?.volume, state: ctx?.state, paused: audio?.paused })
}
