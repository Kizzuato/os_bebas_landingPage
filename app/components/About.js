'use client'

import { useEffect, useRef } from 'react'

export default function About() {
  const sectionRef = useRef(null)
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
      { threshold: 0.1, rootMargin: '0px 0px -50% 0px' } // Adjust these values as needed
    )

    cardsRef.current.forEach(card => {
      if (card) observer.observe(card)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/30 to-primary"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent mb-4">
            Tentang Proyek
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Mengapa ITENAS Custom OS?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Sebuah solusi terintegrasi untuk mendukung kegiatan akademik dengan lingkungan komputasi yang stabil, aman, dan efisien.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div ref={el => cardsRef.current[0] = el} className="opacity-0 bg-secondary/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-accent/50 transition-all duration-500 hover:scale-[1.02]">
            <div className="w-14 h-14 bg-gradient-to-br from-accent to-orange-500 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">Latar Belakang</h3>
            <p className="text-gray-300 leading-relaxed">
              Proyek ini lahir dari kebutuhan akan lingkungan komputasi yang optimal untuk kegiatan pembelajaran,
              praktikum, dan penelitian di Program Studi Informatika ITENAS. Dengan memodifikasi sistem operasi
              berbasis Linux, kami menciptakan solusi yang sesuai dengan kurikulum dan kebutuhan laboratorium.
            </p>
          </div>
          
          <div ref={el => cardsRef.current[1] = el} className="opacity-0 bg-secondary/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-accent/50 transition-all duration-500 hover:scale-[1.02]">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">Tujuan Pengembangan</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3"></div>
                <span>Menyediakan OS yang sesuai kebutuhan kurikulum</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3"></div>
                <span>Mempermudah setup lingkungan praktikum</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3"></div>
                <span>Mengurangi ketergantungan software proprietary</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3"></div>
                <span>Media pembelajaran sistem operasi</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Tech Stack */}
        <div ref={el => cardsRef.current[2] = el} className="opacity-0 bg-gradient-to-r from-primary to-secondary border border-gray-800 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-8 text-center text-white">Teknologi & Tools</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'openEuler', desc: 'Base System', color: 'bg-red-500/20' },
              { name: 'GNOME', desc: 'Desktop Env', color: 'bg-blue-500/20' },
              { name: 'Cubic', desc: 'ISO Builder', color: 'bg-green-500/20' },
              { name: 'Systemback', desc: 'Backup Tool', color: 'bg-purple-500/20' }
            ].map((tech, idx) => (
              <div key={idx} className="text-center group">
                <div className={`${tech.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-2xl font-bold text-white">{tech.name.charAt(0)}</div>
                </div>
                <div className="font-semibold text-white">{tech.name}</div>
                <div className="text-sm text-gray-400">{tech.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}