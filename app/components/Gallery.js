'use client'

import { useEffect, useRef } from 'react'

export default function Gallery() {
  const itemsRef = useRef([])
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.remove('opacity-0')
              entry.target.classList.add('animate-fadeInUp')
            }, index * 150)
          }
        })
      },
      { threshold: 0.5 }
    )

    itemsRef.current.forEach(item => {
      if (item) observer.observe(item)
    })

    return () => observer.disconnect()
  }, [])

  const screenshots = [
    {
      title: "Boot Screen",
      desc: "Plymouth dengan animasi khas ITENAS",
      tags: ["plymouth", "boot"],
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Login Screen",
      desc: "Tampilan login dengan logo ITENAS",
      tags: ["gdm", "login"],
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "Desktop Utama",
      desc: "Wallpaper kampus dan dock custom",
      tags: ["gnome", "desktop"],
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "GRUB Menu",
      desc: "Bootloader dengan tema ITENAS",
      tags: ["grub", "bootloader"],
      color: "from-yellow-500/20 to-orange-500/20"
    },
    {
      title: "Aplikasi",
      desc: "Menu aplikasi dengan kategori",
      tags: ["software", "apps"],
      color: "from-red-500/20 to-rose-500/20"
    },
    {
      title: "Terminal",
      desc: "Terminal dengan MOTD ITENAS",
      tags: ["terminal", "cli"],
      color: "from-indigo-500/20 to-violet-500/20"
    }
  ]

  return (
    <section id="gallery" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-accent/5 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent mb-4">
            Visual Preview
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Galeri Screenshot
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Lihat bagaimana ITENAS Custom OS terlihat setelah berbagai modifikasi dilakukan
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {screenshots.map((shot, index) => (
            <div
              key={index}
              ref={el => itemsRef.current[index] = el}
              className="opacity-0 group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl border border-gray-800 bg-secondary/40 backdrop-blur-sm hover:border-accent/50 transition-all duration-500 hover:scale-[1.02]">
                {/* Mock screenshot */}
                <div className={`h-48 ${shot.color} relative`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-white/90 mb-2">ITENAS OS</div>
                      <div className="text-white/70">{shot.title}</div>
                    </div>
                  </div>
                  {/* Mock window controls */}
                  <div className="absolute top-4 left-4 flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/70"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/70"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/70"></div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
                      {shot.title}
                    </h3>
                    <div className="text-accent">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-4">{shot.desc}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {shot.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gray-800/50 text-gray-300 text-sm rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                  <button className="bg-accent text-white px-6 py-2 rounded-lg font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    Lihat Full Size
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Lightbox preview (simulated) */}
        <div className="text-center">
          <div className="inline-flex items-center px-6 py-3 bg-secondary/50 backdrop-blur-sm border border-gray-800 rounded-xl hover:border-accent/50 transition-all duration-300 group cursor-pointer">
            <svg className="w-5 h-5 text-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-white font-medium">Lihat Semua Screenshot (12+)</span>
            <svg className="w-4 h-4 ml-3 text-gray-400 group-hover:text-accent transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}