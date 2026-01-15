export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-50 to-indigo-50 py-20 md:py-32">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-blue-600">ITENAS Custom OS</span>
            <br />
            Sistem Operasi Khusus Kampus
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Sistem operasi berbasis openEuler yang dikustomisasi untuk kebutuhan pembelajaran,
            praktikum, dan penelitian di lingkungan Institut Teknologi Nasional Bandung.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
              Unduh Sekarang
            </button>
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition font-semibold">
              Lihat Dokumentasi
            </button>
          </div>
        </div>
        
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-full max-w-2xl">
            {/* Mockup laptop dengan screenshot OS */}
            <div className="bg-gray-900 rounded-xl p-2 shadow-2xl">
              <div className="flex space-x-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="bg-gray-800 rounded-lg h-64 md:h-80 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-2xl mb-2">ITENAS OS</div>
                  <div className="text-gray-400">Screenshot Desktop</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}