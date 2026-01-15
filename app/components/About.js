export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Tentang ITENAS Custom OS</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-blue-700">Latar Belakang</h3>
            <p className="text-gray-600 mb-6">
              Custom OS ITENAS dikembangkan sebagai proyek akademik untuk menciptakan lingkungan
              komputasi yang optimal untuk kegiatan pembelajaran, praktikum, dan penelitian.
              Sistem ini dimodifikasi dari openEuler/Ubuntu dengan fokus pada stabilitas,
              keamanan, dan kemudahan penggunaan.
            </p>
            
            <h3 className="text-xl font-semibold mb-4 text-blue-700">Tujuan</h3>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              <li>Menyediakan OS yang sesuai kebutuhan kurikulum Informatika ITENAS</li>
              <li>Mempermudah setup lingkungan praktikum</li>
              <li>Mengurangi ketergantungan pada software proprietary</li>
              <li>Sebagai media pembelajaran sistem operasi</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4 text-blue-700">Spesifikasi Teknis</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="space-y-4">
                <div>
                  <div className="font-medium">Basis Sistem</div>
                  <div className="text-gray-600">openEuler / Ubuntu Server 22.04</div>
                </div>
                <div>
                  <div className="font-medium">Desktop Environment</div>
                  <div className="text-gray-600">GNOME dengan modifikasi tema ITENAS</div>
                </div>
                <div>
                  <div className="font-medium">Arsitektur</div>
                  <div className="text-gray-600">x86_64 (64-bit)</div>
                </div>
                <div>
                  <div className="font-medium">Kernel</div>
                  <div className="text-gray-600">Linux 5.15+</div>
                </div>
                <div>
                  <div className="font-medium">Tools Build</div>
                  <div className="text-gray-600">Cubic, Systemback</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}