export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-lg"></div>
              <span className="text-xl font-bold">ITENAS OS</span>
            </div>
            <p className="text-gray-400">
              Sistem operasi kustom untuk pendidikan tinggi, dikembangkan oleh mahasiswa Informatika ITENAS Bandung.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Navigasi</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-white transition">Tentang</a></li>
              <li><a href="#features" className="hover:text-white transition">Fitur</a></li>
              <li><a href="#gallery" className="hover:text-white transition">Galeri</a></li>
              <li><a href="#download" className="hover:text-white transition">Unduh</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Resource</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Dokumentasi</a></li>
              <li><a href="#" className="hover:text-white transition">GitHub</a></li>
              <li><a href="#" className="hover:text-white transition">Laporan PDF</a></li>
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Kontak</h3>
            <ul className="space-y-2 text-gray-400">
              <li>📧 itenas-os@itenas.ac.id</li>
              <li>📍 ITENAS Bandung</li>
              <li>📱 @itenas_os (Instagram)</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>© {new Date().getFullYear()} ITENAS Custom OS Project. All rights reserved.</p>
          <p className="mt-2 text-sm">Dikembangkan untuk tujuan akademik dan pendidikan.</p>
          <p className="text-xs mt-4 text-gray-600">
            openEuler dan Ubuntu adalah trademark dari pemiliknya masing-masing.
          </p>
        </div>
      </div>
    </footer>
  )
}