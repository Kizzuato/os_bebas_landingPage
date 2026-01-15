export default function Download() {
  return (
    <section id="download" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-6">Unduh ITENAS Custom OS</h2>
              <p className="text-gray-600 mb-8">
                Dapatkan ISO installer untuk mencoba atau menginstal sistem operasi kustom ITENAS.
                Cocok untuk praktikum, penelitian, atau penggunaan sehari-hari.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Sistem Minimum</h3>
                  <ul className="text-gray-600 space-y-1">
                    <li>• RAM: 2 GB (rekomendasi 4 GB)</li>
                    <li>• Storage: 20 GB ruang kosong</li>
                    <li>• Processor: 64-bit dual-core</li>
                    <li>• Boot: USB atau DVD</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">File Tersedia</h3>
                  <ul className="text-gray-600 space-y-1">
                    <li>• itenas-os-v1.0.iso (2.8 GB)</li>
                    <li>• SHA256 checksum</li>
                    <li>• Dokumentasi instalasi</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2 bg-gray-900 p-8 md:p-12 flex flex-col justify-center">
              <div className="text-white mb-8">
                <div className="text-5xl font-bold mb-2">v1.0</div>
                <div className="text-gray-300">Release: Januari 2025</div>
                <div className="text-gray-300">Basis: openEuler 22.04</div>
              </div>
              
              <div className="space-y-4">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition flex items-center justify-center">
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Unduh ISO (2.8 GB)
                </button>
                
                <button className="w-full border-2 border-gray-700 text-gray-300 hover:bg-gray-800 font-semibold py-4 rounded-lg transition">
                  Lihat Panduan Instalasi
                </button>
                
                <button className="w-full border-2 border-blue-500 text-blue-400 hover:bg-blue-900 font-semibold py-4 rounded-lg transition">
                  Verifikasi Checksum
                </button>
              </div>
              
              <div className="mt-8 text-gray-400 text-sm">
                <p>📘 Panduan: Boot dari USB → Ikuti installer → Nikmati OS!</p>
                <p className="mt-2">⚠️ Backup data penting sebelum instalasi.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}