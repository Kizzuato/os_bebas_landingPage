'use client'
import { useEffect } from 'react'

export default function ParallaxWrapper({ children }) {
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      document.querySelectorAll('.parallax').forEach(el => {
        const speed = Number(el.dataset.speed || 0.5)
        el.style.transform = `translateY(${scrolled * speed}px)`
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return <div className="relative">{children}</div>
}
