// import Sidebar from "../components/Navbar"
import CodeBlock from "../components/CodeBlock"

export default function DocsPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-4 gap-12">
      {/* <Navbar /> */}

      <section className="lg:col-span-3 space-y-12">
        <header>
          <h1 className="text-4xl font-bold mb-4">
            Dokumentasi ITENAS OS
          </h1>
          <p className="text-zinc-400">
            Panduan instalasi dan penggunaan Custom OS berbasis Linux.
          </p>
        </header>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Instalasi Dasar</h2>
          <p className="text-zinc-400 mb-4">
            Instal aplikasi menggunakan APT package manager:
          </p>

          <CodeBlock
            code={`sudo apt update
sudo apt install vlc`}
          />
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">
            Konfigurasi GRUB
          </h2>

          <CodeBlock
            code={`sudo nano /etc/default/grub
sudo update-grub`}
          />
        </section>
      </section>
    </main>
  )
}
