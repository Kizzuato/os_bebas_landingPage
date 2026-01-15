export default function Gallery() {
  const screenshots = [
    { title: "Boot Screen (Plymouth)", desc: "Animasi boot khas ITENAS" },
    { title: "Login Screen", desc: "Tampilan login dengan logo ITENAS" },
    { title: "Desktop Utama", desc: "Wallpaper kampus dan dock custom" },
    { title: "GRUB Menu", desc: "Bootloader dengan tema ITENAS" },
    { title: "Aplikasi Terinstall", desc: "Menu aplikasi dengan kategori" },
    { title: "Terminal Custom", desc: "Terminal dengan MOTD ITENAS" }
  ]

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Galeri Screenshot</h2>
        <p className="text-gray-600 text-center mb-12">
          Lihat bagaimana ITENAS Custom OS terlihat setelah dimodifikasi
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {screenshots.map((shot, index) => (
            <div key={index} className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-transform duration-300 hover:-translate-y-2">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-48 flex items-center justify-center">
                <div className="text-center text-white p-4">
                  <div className="text-2xl mb-2">ITENAS OS</div>
                  <div className="text-blue-100">{shot.title}</div>
                </div>
              </div>
              <div className="p-6 bg-gray-50">
                <h3 className="font-semibold text-lg mb-2">{shot.title}</h3>
                <p className="text-gray-600">{shot.desc}</p>
                <button className="mt-4 text-blue-600 hover:text-blue-800 font-medium flex items-center">
                  Lihat detail
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}