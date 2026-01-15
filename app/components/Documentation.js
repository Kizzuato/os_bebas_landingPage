export default function Documentation() {
  const resources = [
    {
      title: "Laporan Proyek",
      desc: "PDF laporan lengkap pembuatan Custom OS",
      icon: "📘"
    },
    {
      title: "Source Code",
      desc: "Script konfigurasi dan build di GitHub",
      icon: "💻"
    },
    {
      title: "Panduan Instalasi",
      desc: "Step-by-step guide instalasi OS",
      icon: "📖"
    },
    {
      title: "FAQ",
      desc: "Pertanyaan umum dan troubleshooting",
      icon: "❓"
    }
  ]

  const faqs = [
    {
      q: "Apakah OS ini gratis?",
      a: "Ya, sepenuhnya gratis dan open-source untuk tujuan pendidikan."
    },
    {
      q: "Bisakah diupdate seperti Ubuntu?",
      a: "Ya, menggunakan repository default Ubuntu/openEuler."
    },
    {
      q: "Cocok untuk pemula?",
      a: "Dirancang ramah pengguna, cocok untuk mahasiswa."
    },
    {
      q: "Bagaimana cara install aplikasi tambahan?",
      a: "Bisa via terminal dengan apt atau Software Center."
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Dokumentasi & Sumber Daya</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Resource Tersedia</h3>
            <div className="space-y-4">
              {resources.map((resource, index) => (
                <a key={index} href="#" className="block bg-white p-6 rounded-xl shadow hover:shadow-lg transition group">
                  <div className="flex items-center">
                    <div className="text-3xl mr-4">{resource.icon}</div>
                    <div>
                      <div className="font-semibold text-lg group-hover:text-blue-600">{resource.title}</div>
                      <div className="text-gray-600">{resource.desc}</div>
                    </div>
                    <div className="ml-auto text-blue-500">
                      →
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-semibold mb-6">Pertanyaan Umum (FAQ)</h3>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow">
                  <div className="font-semibold text-lg mb-2 flex items-center">
                    <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3">
                      ?
                    </div>
                    {faq.q}
                  </div>
                  <div className="text-gray-600 pl-9">{faq.a}</div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4">Ingin Berkontribusi?</h3>
              <p className="mb-6">
                Proyek ini terbuka untuk kontribusi dari mahasiswa ITENAS lainnya.
                Tertarik memodifikasi, menambahkan fitur, atau memperbaiki bug?
              </p>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Lihat GitHub Repository
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}