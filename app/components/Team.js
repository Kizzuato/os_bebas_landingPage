'use client'

import { useEffect, useRef } from 'react'
import { Mail, Github, Linkedin } from 'lucide-react'

export default function Team() {
  const membersRef = useRef([])
  const sectionRef = useRef(null)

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
      { threshold: 0.5 }
    )

    membersRef.current.forEach(member => {
      if (member) observer.observe(member)
    })

    return () => observer.disconnect()
  }, [])

  const teamMembers = [
    {
      name: "Dzakiyya Puteri Aulia",
      nim: "152024127",
      role: "UI/UX & System Testing",
      contributions: ["GUI Design", "User Testing", "Documentation"],
      initials: "DPA"
    },
    {
      name: "Syahrina Alma Fitriana",
      nim: "152024142",
      role: "System Configuration",
      contributions: ["Package Management", "Network Config", "Security"],
      initials: "SAF"
    },
    {
      name: "Faza Nailah",
      nim: "152024163",
      role: "Package & Application",
      contributions: ["Software Selection", "Repository", "Dependencies"],
      initials: "FN"
    },
    {
      name: "Zahratu Thohiroh",
      nim: "152024198",
      role: "Build & Deployment",
      contributions: ["ISO Building", "Release", "Documentation"],
      initials: "ZT"
    }
  ]

  const roles = [
    { title: "Project Lead", count: 1 },
    { title: "Developers", count: 3 },
    { title: "Documentation", count: 2 },
    { title: "Testing", count: 2 }
  ]

  return (
    <section id="team" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-accent/10 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent mb-4">
            Team Behind
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Tim Pengembang
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Proyek ini dikembangkan oleh mahasiswa Program Studi Informatika ITENAS Bandung
          </p>
        </div>
        
        {/* Team stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {roles.map((role, idx) => (
            <div key={idx} className="bg-secondary/30 border border-gray-800 rounded-xl p-4 text-center hover:border-accent/30 transition-all duration-300">
              <div className="text-3xl font-bold text-accent">{role.count}</div>
              <div className="text-gray-300">{role.title}</div>
            </div>
          ))}
        </div>
        
        {/* Team members */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              ref={el => membersRef.current[index] = el}
              className="opacity-0 group"
            >
              <div className="bg-secondary/40 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-500 hover:scale-[1.02]">
                {/* Avatar */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-accent to-orange-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-white">{member.initials}</span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center border-4 border-secondary">
                    <span className="text-xs font-bold">IT</span>
                  </div>
                </div>
                
                {/* Info */}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <div className="text-accent font-medium mb-1">{member.role}</div>
                  <div className="text-gray-400 text-sm">NIM: {member.nim}</div>
                </div>
                
                {/* Contributions */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Kontribusi:</h4>
                  <ul className="space-y-2">
                    {member.contributions.map((contribution, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-300">
                        <svg className="w-4 h-4 text-accent mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {contribution}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Social links */}
                <div className="flex justify-center space-x-4">
                  {[
                    { icon: Mail, label: 'Email' },
                    { icon: Github, label: 'GitHub' },
                    { icon: Linkedin, label: 'LinkedIn' }
                  ].map((social, idx) => {
                    const IconComponent = social.icon
                    return (
                      <button
                        key={idx}
                        className="w-10 h-10 bg-gray-800/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-accent hover:bg-accent/10 transition-all duration-300"
                        title={social.label}
                      >
                        <IconComponent className="w-5 h-5" />
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Institution info */}
        <div className="bg-gradient-to-r from-primary to-secondary border border-gray-800 rounded-2xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-2/3 p-8 md:p-12">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-orange-500 rounded-2xl flex items-center justify-center mr-6">
                  <span className="text-2xl font-bold text-white">IT</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Program Studi Informatika</h3>
                  <p className="text-gray-300">Fakultas Teknologi Industri</p>
                </div>
              </div>
              
              <p className="text-gray-300 mb-6">
                Institut Teknologi Nasional (ITENAS) Bandung merupakan perguruan tinggi teknik swasta terkemuka 
                yang berkomitmen menghasilkan lulusan berkualitas di bidang teknologi dan industri.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-900/50 rounded-lg p-4">
                  <div className="text-sm text-gray-400">Tahun</div>
                  <div className="text-lg font-semibold text-white">2025</div>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-4">
                  <div className="text-sm text-gray-400">Mata Kuliah</div>
                  <div className="text-lg font-semibold text-white">Sistem Operasi</div>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/3 bg-gradient-to-br from-accent/20 to-orange-500/20 p-8 md:p-12 flex flex-col justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-4">ITENAS</div>
                <div className="text-gray-300">Institut Teknologi Nasional</div>
                <div className="text-gray-400 mt-2">Bandung, Jawa Barat</div>
                
                <a href="https://www.itenas.ac.id/" target="_blank" rel="noopener noreferrer">
                  <button className="mt-8 w-full border-2 border-accent text-accent py-3 rounded-lg font-semibold hover:bg-accent/10 transition-all duration-300">
                    Kunjungi Website ITENAS
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}