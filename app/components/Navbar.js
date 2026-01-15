export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg"></div>
          <span className="text-xl font-bold text-blue-700">ITENAS OS</span>
        </div>
        
        <div className="hidden md:flex space-x-8">
          <a href="#about" className="hover:text-blue-600 transition">Tentang</a>
          <a href="#features" className="hover:text-blue-600 transition">Fitur</a>
          <a href="#gallery" className="hover:text-blue-600 transition">Galeri</a>
          <a href="#download" className="hover:text-blue-600 transition">Unduh</a>
          <a href="#team" className="hover:text-blue-600 transition">Tim</a>
        </div>
        
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Unduh ISO
        </button>
      </div>
    </nav>
  )
}