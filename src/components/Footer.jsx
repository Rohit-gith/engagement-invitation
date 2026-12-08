import { useState } from 'react'
import { invitation } from '../data/invitation'
import { Heart, Share } from './Icons'
import { Diya, Hashtag, LotusDivider } from './Ornaments'

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const { groom, bride } = invitation

  const handleShare = async () => {
    const data = {
      title: `${groom.name} & ${bride.name} — Engagement`,
      text: 'You are cordially invited to our Engagement & Ring Ceremony 💍',
      url: window.location.href,
    }
    try {
      if (navigator.share) {
        await navigator.share(data)
        return
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return // user ne share cancel kiya
    }
    copyLink(data.url)
  }

  // Purane browsers / bina HTTPS wale pages par bhi link copy ho jaye
  const copyLink = async (url) => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = url
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer className="px-4 pb-[calc(4rem+env(safe-area-inset-bottom))] pt-10 text-center">
      <div className="card mx-auto max-w-xl px-6 py-10">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">Awaiting your gracious presence</p>
        <LotusDivider className="my-4" />
        <p className="font-serif text-lg italic text-maroon/80">With best compliments from</p>
        <p className="mt-1 font-display text-lg font-semibold uppercase tracking-[0.12em] text-sindoor sm:text-xl">
          <span className="block">{groom.family}</span>
          <span className="block">&amp; {bride.family}</span>
        </p>

        <h2 className="mt-6 font-script text-[clamp(2.5rem,12vw,3.75rem)] leading-tight text-sindoor">
          {groom.shortName}
          <Heart className="mx-3 inline h-6 w-6 animate-heartbeat align-middle text-maroon" />
          {bride.shortName}
        </h2>

        <div className="mt-4 flex items-end justify-center gap-2">
          <Diya className="h-9 w-9" delay="-.4s" />
          <Diya className="h-11 w-11" />
          <Diya className="h-9 w-9" delay="-.8s" />
        </div>

        <button onClick={handleShare} className="btn-primary mt-8">
          <Share className="h-4 w-4" /> {copied ? 'Link copied!' : 'Share Invitation'}
        </button>

        <div className="mt-10">
          <Hashtag text={invitation.hashtag} size="md" />
        </div>
      </div>
    </footer>
  )
}
