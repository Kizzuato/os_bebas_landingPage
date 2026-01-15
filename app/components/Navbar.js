'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-orange-500 rounded-lg flex items-center justify-center animate-pulse-glow">
            <span className="text-white font-bold text-xl">B</span>
          </div>
          <div>
            <div className="text-xl font-bold bg-gradient-to-r from-accent to-orange-400 bg-clip-text text-transparent">
              BEBAS OS
            </div>
            <div className="text-xs text-gray-400">Custom Operating System</div>
          </div>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/#about" className="text-gray-300 hover:text-accent transition-colors duration-200 hover:scale-105">Tentang</Link>
          <Link href="/#features" className="text-gray-300 hover:text-accent transition-colors duration-200 hover:scale-105">Fitur</Link>
          <Link href="/#gallery" className="text-gray-300 hover:text-accent transition-colors duration-200 hover:scale-105">Galeri</Link>
          <Link href="/#download" className="text-gray-300 hover:text-accent transition-colors duration-200 hover:scale-105">Unduh</Link>
          <Link href="/#team" className="text-gray-300 hover:text-accent transition-colors duration-200 hover:scale-105">Tim</Link>
        </div>
        
        <a href="/dokumentasi" className="relative overflow-hidden group bg-gradient-to-r from-accent to-orange-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300">
          <span className="relative z-10">Baca Dokumentasi</span>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </a>
      </div>
    </nav>
  )
}