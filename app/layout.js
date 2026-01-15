import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export const metadata = {
  title: 'ITENAS Custom OS - Sistem Operasi Khusus Kampus',
  description: 'Sistem operasi kustom berbasis openEuler untuk kebutuhan akademik dan laboratorium ITENAS Bandung',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-gray-50 text-gray-800">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}