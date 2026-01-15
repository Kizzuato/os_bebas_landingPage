'use client'

import { useEffect, useRef } from 'react'
import { Github, MessageCircle, Facebook, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  const footerRef = useRef(null)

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

    if (footerRef.current) observer.observe(footerRef.current)
    return () => observer.disconnect()
  }, [])

  const links = {
    Product: [
      { label: 'Download', href: '#download' },
      { label: 'Features', href: '#features' },
      { label: 'Screenshots', href: '#gallery' },
      { label: 'Documentation', href: '#documentation' }
    ],
    Community: [
      { label: 'GitHub', href: '#' },
      { label: 'Discord', href: '#' },
      { label: 'Forum', href: '#' },
      { label: 'Contributing', href: '#' }
    ],
    Legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Use', href: '#' },
      { label: 'License', href: '#' },
      { label: 'Disclaimer', href: '#' }
    ],
    Contact: [
      { label: 'itenas-os@itenas.ac.id', href: 'mailto:itenas-os@itenas.ac.id' },
      { label: 'Informatika ITENAS', href: 'https://itenas.ac.id' },
      { label: 'Bandung, Indonesia', href: '#' }
    ]
  }

  const socials = [
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: MessageCircle, label: 'Discord', href: '#' },
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' }
  ]

  return (
    <footer className="bg-primary border-t border-gray-800 pt-16 pb-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div ref={footerRef} className="opacity-0">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-orange-500 rounded-xl flex items-center justify-center">
                  <span className="text-xl font-bold text-white">IT</span>
                </div>
                <div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-accent to-orange-400 bg-clip-text text-transparent">
                    ITENAS OS
                  </div>
                  <div className="text-sm text-gray-400">Custom Operating System</div>
                </div>
              </div>
              
              <p className="text-gray-400 mb-6 max-w-md">
                Sistem operasi kustom untuk pendidikan tinggi, dikembangkan oleh mahasiswa 
                Program Studi Informatika ITENAS Bandung sebagai proyek pembelajaran.
              </p>
              
              {/* Social links */}
              <div className="flex space-x-4 mb-8">
                {socials.map((social, idx) => {
                  const IconComponent = social.icon
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      className="w-10 h-10 bg-secondary border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent/50 hover:bg-accent/10 transition-all duration-300"
                      title={social.label}
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  )
                })}
              </div>
              
              {/* Newsletter */}
              <div className="bg-secondary/50 border border-gray-800 rounded-xl p-4">
                <div className="text-sm font-medium text-white mb-2">Stay Updated</div>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Email address"
                    className="flex-1 bg-gray-900/50 border border-gray-700 rounded-l-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-accent"
                  />
                  <button className="bg-accent text-white px-4 py-2 rounded-r-lg font-medium hover:bg-orange-600 transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
            
            {/* Links */}
            {Object.entries(links).map(([category, items]) => (
              <div key={category}>
                <h4 className="text-lg font-bold text-white mb-4">{category}</h4>
                <ul className="space-y-3">
                  {items.map((item, idx) => (
                    <li key={idx}>
                      <a
                        href={item.href}
                        className="text-gray-400 hover:text-accent transition-colors duration-200 flex items-center group"
                      >
                        <span className="w-1.5 h-1.5 bg-accent rounded-full opacity-0 group-hover:opacity-100 mr-2 transition-opacity"></span>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          {/* Divider */}
          <div className="border-t border-gray-800 my-8"></div>
          
          {/* Bottom section */}
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-500 text-sm mb-4 md:mb-0">
              <div className="flex items-center space-x-6">
                <span>© {new Date().getFullYear()} ITENAS Custom OS Project</span>
                <span className="hidden md:inline">•</span>
                <span>All rights reserved</span>
              </div>
              <div className="mt-2 text-gray-600">
                Dibuat dengan ❤️ untuk tujuan pembelajaran dan akademik
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
              <span>Debian™</span>
              <span>•</span>
              <span>Ubuntu®</span>
              <span>•</span>
              <span>Linux®</span>
              <span>•</span>
              <span>GNOME®</span>
            </div>
          </div>
          
          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:shadow-orange-500/30 hover:scale-110 transition-all duration-300"
            title="Back to top"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}