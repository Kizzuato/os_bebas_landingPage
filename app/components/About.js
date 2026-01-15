'use client'

import { useEffect, useRef } from 'react'

export default function About() {
  const cardsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.remove('opacity-0')
              entry.target.classList.add('animate-fadeInUp')
            }, index * 200)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50% 0px' }
    )

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/30 to-primary" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent mb-4">
            Tentang Proyek
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Mengapa BEBAS?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            BEBAS adalah sistem operasi yang dirancang untuk memberikan kebebasan,
            aksesibilitas, dan fleksibilitas dalam pengembangan dan pembelajaran teknologi.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Freedom */}
          <div
            ref={(el) => (cardsRef.current[0] = el)}
            className="opacity-0 bg-secondary/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-accent/50 transition-all duration-500 hover:scale-[1.02]"
          >
            <h3 className="text-2xl font-bold mb-4 text-white">Kebebasan (Freedom)</h3>
            <p className="text-gray-300 leading-relaxed">
              BEBAS adalah sistem operasi{' '}
              <span className="text-accent font-semibold">open-source dan gratis</span>.
              Anda bebas menggunakan, memodifikasi, dan mendistribusikan sistem ini.
            </p>
          </div>

          {/* Accessible */}
          <div
            ref={(el) => (cardsRef.current[1] = el)}
            className="opacity-0 bg-secondary/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-accent/50 transition-all duration-500 hover:scale-[1.02]"
          >
            <h3 className="text-2xl font-bold mb-4 text-white">
              Aksesibel & Fleksibel
            </h3>
            <ul className="space-y-3 text-gray-300">
              {[
                'Interface ramah untuk semua level pengguna',
                'Performa optimal di hardware terbatas',
                'Mudah dikustomisasi',
                'Cocok untuk pembelajaran',
                'Didukung komunitas'
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech Stack */}
        <div
          ref={(el) => (cardsRef.current[2] = el)}
          className="opacity-0 bg-gradient-to-r from-primary to-secondary border border-gray-800 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-8 text-center text-white">
            Teknologi & Tools
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Debian', 'GNOME', 'Cubic', 'Systemback'].map((tech) => (
              <div key={tech} className="text-center">
                <div className="w-20 h-20 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-white">
                    {tech[0]}
                  </span>
                </div>
                <div className="font-semibold text-white">{tech}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
