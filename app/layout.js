import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Inter } from 'next/font/google'

// Load font via next/font (BEST PRACTICE)
const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: 'BEBAS Custom OS - Sistem Operasi Akademik',
  description:
    'Sistem operasi kustom berbasis Debian untuk kebutuhan pembelajaran ITENAS Bandung',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`scroll-smooth ${inter.variable}`}>
      <body className="bg-gradient-to-br from-gray-900 to-primary font-sans">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
