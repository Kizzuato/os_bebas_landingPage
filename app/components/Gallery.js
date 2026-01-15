'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export default function Gallery() {
  const itemsRef = useRef([])
  const [activeImage, setActiveImage] = useState(null)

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
      { threshold: 0.3 }
    )

    itemsRef.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // ESC to close
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveImage(null)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  const screenshots = [
    {
      title: 'GRUB Menu',
      desc: 'Bootloader dengan tema BEBAS',
      src: '/gallery/grub.jpeg'
    },
    {
      title: 'Boot Screen',
      desc: 'Plymouth dengan animasi khas BEBAS',
      src: '/gallery/boot.jpeg'
    },
    {
      title: 'Login Screen',
      desc: 'Tampilan login dengan logo BEBAS',
      src: '/gallery/login.jpeg'
    },
    {
      title: 'Desktop Utama',
      desc: 'Wallpaper kampus dan dock custom',
      src: '/gallery/desktop.png'
    },
    {
      title: 'Aplikasi',
      desc: 'Menu aplikasi dengan kategori',
      src: '/gallery/apps.png'
    },
    {
      title: 'Terminal',
      desc: 'Terminal dengan MOTD BEBAS',
      src: '/gallery/terminal.png'
    }
  ]

  return (
    <>
      <section id="gallery" className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Galeri Screenshot
            </h2>
            <p className="text-gray-300 text-lg">
              Tampilan asli BEBAS Custom OS
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {screenshots.map((shot, index) => (
              <div
                key={index}
                ref={el => (itemsRef.current[index] = el)}
                className="opacity-0 group cursor-pointer"
                onClick={() => setActiveImage(shot)}
              >
                <div className="relative overflow-hidden rounded-2xl border border-gray-800 bg-secondary/40 hover:border-accent/50 transition-all duration-500 hover:scale-[1.02]">

                  {/* IMAGE */}
                  <div className="relative h-48">
                    <Image
                      src={shot.src}
                      alt={shot.title}
                      fill
                      className="object-cover"
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {shot.title}
                    </h3>
                    <p className="text-gray-300">{shot.desc}</p>
                  </div>

                  {/* HOVER */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-accent text-white px-6 py-2 rounded-lg font-semibold">
                      Lihat Full Size
                    </span>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LIGHTBOX MODAL ===== */}
      {activeImage && (
        <div
          className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-6xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute -top-12 right-0 text-white text-3xl hover:text-accent transition"
            >
              ×
            </button>

            <div className="relative w-full h-[70vh] rounded-xl overflow-hidden">
              <Image
                src={activeImage.src}
                alt={activeImage.title}
                fill
                className="object-contain bg-black"
                priority
              />
            </div>

            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold text-white">
                {activeImage.title}
              </h3>
              <p className="text-gray-300">
                {activeImage.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
