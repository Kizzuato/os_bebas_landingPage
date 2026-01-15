'use client'

import { useEffect, useRef } from 'react'
const DOWNLOAD_LINK = "https://drive.google.com/file/d/1qzOyRpMuOygNeG9e-55ZYUcBjRH9RN47/view?usp=drive_link";

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0')
            entry.target.classList.add('animate-fadeInUp')
          }
        })
      },
      { threshold: 0.5 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background efek */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-gray-900"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      
      <div ref={heroRef} className="container mx-auto px-4 py-20 relative z-10 opacity-0">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent mb-6 animate-pulse-glow">
            <span className="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse"></span>
            Building Educational Based Accessible System
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              BEBAS
            </span>
            <span className="block text-3xl md:text-4xl font-normal text-gray-300">
              Custom OS
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Sistem operasi <span className="text-accent font-semibold">terbuka, ringan, dan fleksibel</span> untuk pembelajaran dan pengembangan.
            Dibangun khusus untuk memenuhi kebutuhan akademik <span className="text-orange-400 font-semibold">Institut Teknologi Nasional Bandung</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href={DOWNLOAD_LINK} target="_blank" rel="noopener noreferrer">
            <button className="group relative overflow-hidden bg-gradient-to-r from-accent to-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300 transform hover:-translate-y-1">
              <span className="relative z-10 flex items-center">
                <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Unduh ISO v1.0
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            </a>
            
            <a href="/dokumentasi" className="group border-2 border-accent text-accent px-8 py-4 rounded-xl font-semibold text-lg hover:bg-accent/10 transition-all duration-300 transform hover:-translate-y-1">
              <span className="flex items-center">
                <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Lihat Dokumentasi
              </span>
            </a>
          </div>
          
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Basis Sistem', value: 'Debian' },
              { label: 'Desktop', value: 'GNOME Custom' },
              { label: 'Arsitektur', value: 'x86_64' },
              { label: 'Ukuran ISO', value: '2.8 GB' }
            ].map((item, idx) => (
              <div key={idx} className="bg-secondary/50 backdrop-blur-sm border border-gray-800 rounded-xl p-4 hover:border-accent/30 transition-all duration-300 hover:scale-105">
                <div className="text-gray-400 text-sm">{item.label}</div>
                <div className="text-xl font-semibold text-white">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-accent rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  )
}