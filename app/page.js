'use client'

import { useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Download from './components/Download'
import Team from './components/Team'
import Documentation from './components/Documentation'

export default function Home() {
  useEffect(() => {
    // Tambahkan efek parallax sederhana
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallaxElements = document.querySelectorAll('.parallax')
      parallaxElements.forEach(el => {
        const speed = el.dataset.speed || 0.5
        el.style.transform = `translateY(${scrolled * speed}px)`
      })
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative">
      {/* Floating elements */}
      <div className="fixed top-1/4 left-5 w-4 h-4 bg-accent rounded-full opacity-30 animate-pulse"></div>
      <div className="fixed top-1/3 right-10 w-6 h-6 bg-blue-500 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      <div className="fixed bottom-1/4 left-10 w-3 h-3 bg-purple-500 rounded-full opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <Hero />
      <About />
      <Features />
      <Gallery />
      <Download />
      <Team />
      <Documentation />
    </div>
  )
}