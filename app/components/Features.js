export default function Features() {
  const features = [
    {
      title: "UI/UX Kustomisasi",
      items: ["Tema khas ITENAS", "Ikon custom", "Wallpaper kampus", "Plymouth boot screen"],
      color: "blue"
    },
    {
      title: "Aplikasi Terpasang",
      items: ["Firefox", "VLC Media Player", "LibreOffice", "GIMP", "Visual Studio Code"],
      color: "green"
    },
    {
      title: "Aplikasi Dihapus",
      items: ["Thunderbird", "Rhythmbox", "Totem Videos", "Aplikasi bawaan tidak penting"],
      color: "red"
    },
    {
      title: "Rebranding Sistem",
      items: ["GRUB theme", "Login screen custom", "MOTD (Message of the Day)", "Nama distro ITENAS"],
      color: "purple"
    },
    {
      title: "Optimasi Performa",
      items: ["Minimal services", "Driver kompatibel", "Update security", "Konfigurasi jaringan"],
      color: "yellow"
    },
    {
      title: "Build & Distribusi",
      items: ["ISO installer", "Live USB support", "Repository default", "Dokumentasi lengkap"],
      color: "indigo"
    }
  ]

  const getColorClass = (color) => {
    const colors = {
      blue: "bg-blue-100 text-blue-800",
      green: "bg-green-100 text-green-800",
      red: "bg-red-100 text-red-800",
      purple: "bg-purple-100 text-purple-800",
      yellow: "bg-yellow-100 text-yellow-800",
      indigo: "bg-indigo-100 text-indigo-800"
    }
    return colors[color] || colors.blue
  }

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Modifikasi & Fitur</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Berbagai penyesuaian yang dilakukan untuk menciptakan pengalaman penggunaan yang optimal
          sesuai kebutuhan akademik ITENAS.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${getColorClass(feature.color)}`}>
                {feature.title}
              </div>
              
              <ul className="space-y-2">
                {feature.items.map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}