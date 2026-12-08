import { useEffect } from 'react'

// Photos ki suraksha:
// - right-click / mobile long-press menu band
// - photos ko drag karke bahar nikaalna band
// - Ctrl/Cmd + S (save), Ctrl/Cmd + P (print) band
// - Print Screen dabate hi clipboard saaf + photos blur
// - Window se focus hate (snipping tool, screen recorder, tab switch) to photos blur
// Note: phone ke screenshot button ko koi bhi website rok nahi sakti — uske liye watermark hai.
export function usePhotoProtection() {
  useEffect(() => {
    const root = document.documentElement
    const shield = (on) => root.classList.toggle('shield-on', on)
    let timer

    const onContextMenu = (e) => e.preventDefault()
    const onDragStart = (e) => e.preventDefault()

    const onKeyDown = (e) => {
      const key = e.key.toLowerCase()
      if ((e.ctrlKey || e.metaKey) && (key === 's' || key === 'p')) e.preventDefault()
      // Windows snipping (Win+Shift+S) / Mac (Cmd+Shift+3/4/5)
      if ((e.metaKey && e.shiftKey) || key === 'printscreen') shield(true)
    }
    const onKeyUp = (e) => {
      if (e.key === 'PrintScreen') {
        shield(true)
        navigator.clipboard?.writeText?.('').catch(() => {})
        clearTimeout(timer)
        timer = setTimeout(() => shield(false), 1500)
      }
    }
    const onBlur = () => shield(true)
    const onFocus = () => shield(false)
    const onVisibility = () => shield(document.hidden)

    document.addEventListener('contextmenu', onContextMenu)
    document.addEventListener('dragstart', onDragStart)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('contextmenu', onContextMenu)
      document.removeEventListener('dragstart', onDragStart)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])
}
