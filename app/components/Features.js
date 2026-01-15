'use client'

import { useEffect, useRef } from 'react'
import { Palette, Package, Zap, Tag, Wrench, BookMarked } from 'lucide-react'

export default function Features() {
  const cardsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.remove('opacity-0')
              entry.target.classList.add('animate-fadeInUp')
            }, index * 100)
          }
        })
      },
      { threshold: 0.5 }
    )

    cardsRef.current.forEach(card => {
      if (card) observer.observe(card)
    })

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      title: "Bebas & Open Source",
      icon: Package,
      items: ["Kode sumber terbuka", "Gratis selamanya", "No licensing costs", "Komunitas global"],
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "Edukatif",
      icon: BookMarked,
      items: ["Tool pembelajaran optimal", "Dokumentasi lengkap", "Tutorial step-by-step", "Resource akademik"],
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "Built dengan Standar",
      icon: Wrench,
      items: ["Debian LTS base", "GNOME desktop", "Security hardened", "Professional quality"],
      gradient: "from-red-500/20 to-rose-500/20"
    },
    {
      title: "Aksesibel",
      icon: Palette,
      items: ["User-friendly UI", "Custom branding BEBAS", "Responsive design", "Mudah dikonfigurasi"],
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Ringan & Cepat",
      icon: Zap,
      items: ["Minimal footprint", "Fast boot times", "Optimal performance", "Low resource usage"],
      gradient: "from-yellow-500/20 to-orange-500/20"
    },
    {
      title: "Sustainable",
      icon: Tag,
      items: ["Long-term support", "Regular updates", "Active community", "Future-proof"],
      gradient: "from-indigo-500/20 to-violet-500/20",
      gradient: "from-indigo-500/20 to-violet-500/20"
    }
  ]

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-accent/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent mb-4">
            Modifikasi & Fitur
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Fitur Unggulan BEBAS
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Dirancang untuk memberikan pengalaman terbaik: Bebas, Edukatif, Built dengan Standar, Aksesibel, dan Sustainable.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="opacity-0 bg-secondary/40 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-500 group"
            >
              <div className="flex items-start mb-6">
                <div className={`w-14 h-14 rounded-xl ${feature.gradient} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white pt-2">{feature.title}</h3>
              </div>
              
              <ul className="space-y-3">
                {feature.items.map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-300 group/item">
                    <svg className="w-5 h-5 text-accent mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="group-hover/item:text-white transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-6 pt-6 border-t border-gray-800">
                <button className="text-accent hover:text-orange-400 font-medium flex items-center text-sm group/btn">
                  Detail lebih lanjut
                  <svg className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "100%", label: "Open Source", desc: "Free to modify" },
            { value: "50+", label: "Package", desc: "Pre-installed" },
            { value: "2.8GB", label: "ISO Size", desc: "Compact" },
            { value: "v1.0", label: "Stable", desc: "Latest release" }
          ].map((stat, idx) => (
            <div key={idx} className="text-center p-6 bg-secondary/30 rounded-2xl border border-gray-800 hover:border-accent/30 transition-all duration-300">
              <div className="text-3xl font-bold bg-gradient-to-r from-accent to-orange-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-white mt-2">{stat.label}</div>
              <div className="text-sm text-gray-400">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}