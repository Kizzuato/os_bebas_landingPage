"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  Download,
  Settings,
  Terminal,
  HelpCircle,
  ChevronDown,
  Copy,
  Check,
  Zap,
  Shield,
  Lightbulb,
  Users,
} from "lucide-react";

/* =========================
   Reusable Code Block
========================= */
function CodeBlock({ code, id, language = "bash", description }) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mb-4">
      {description && (
        <p className="text-gray-300 text-sm mb-2">{description}</p>
      )}
      <div className="bg-gray-950 border border-gray-800 rounded-lg overflow-hidden">
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-800 bg-gray-900/50">
          <span className="text-xs font-mono text-gray-500">{language}</span>
          <button
            onClick={copyCode}
            aria-label="Copy code"
            className="p-1.5 bg-gray-800 hover:bg-gray-700 rounded transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4 text-gray-400" />
            )}
          </button>
        </div>
        <pre className="p-4 overflow-x-auto">
          <code className="text-gray-300 font-mono text-sm">{code}</code>
        </pre>
      </div>
    </div>
  );
}

export default function DokumentasiPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedFaq, setExpandedFaq] = useState(null);

  /* =========================
     Global Animation Observer
  ========================= */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0");
            entry.target.classList.add("animate-fadeInUp");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll("[data-animate]");
    elements.forEach((el) => {
      el.classList.add("opacity-0");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeTab]);

  const tabs = [
    { id: "overview", label: "Pengantar", icon: BookOpen },
    { id: "installation", label: "Instalasi", icon: Download },
    { id: "configuration", label: "Konfigurasi", icon: Settings },
    { id: "troubleshooting", label: "Troubleshooting", icon: Terminal },
    { id: "faq", label: "FAQ", icon: HelpCircle },
  ];

  /* =========================
     Render Content
  ========================= */
  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-8">
            <div data-animate>
              <h2 className="text-3xl font-bold text-white mb-4">
                Tentang BEBAS OS
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                <span className="text-accent font-semibold">
                  BEBAS (Building Educational Based Accessible System)
                </span>{" "}
                adalah sistem operasi Linux modern untuk pembelajaran dan
                pengembangan teknologi.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
                  <h3 className="text-green-400 font-semibold flex gap-2 mb-3">
                    <Lightbulb className="w-5 h-5" /> Filosofi
                  </h3>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>✓ Open-source & gratis</li>
                    <li>✓ Aksesibel untuk pemula</li>
                    <li>✓ Ringan & cepat</li>
                    <li>✓ Fokus edukasi</li>
                  </ul>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
                  <h3 className="text-blue-400 font-semibold flex gap-2 mb-3">
                    <Shield className="w-5 h-5" /> Keunggulan
                  </h3>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>✓ Debian LTS base</li>
                    <li>✓ GNOME Custom</li>
                    <li>✓ Dev tools siap pakai</li>
                    <li>✓ Branding kampus</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      case "installation":
        return (
          <div className="space-y-12">
            {/* ================== JUDUL ================== */}
            <div data-animate>
              <h2 className="text-3xl font-bold text-white mb-4">
                Instalasi BEBAS Custom OS (Windows)
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Panduan ini ditujukan untuk pengguna Windows dan pemula. Semua
                langkah dijelaskan tanpa perintah rumit dan dapat diikuti oleh
                siapa saja.
              </p>
            </div>

            {/* ================== STEP 1 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                1. Siapkan Peralatan
              </h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Laptop atau PC berbasis Windows</li>
                <li>Flashdisk minimal 8 GB</li>
                <li>File ISO BEBAS Custom OS</li>
                <li>Aplikasi Rufus (gratis)</li>
              </ul>
            </div>

            {/* ================== STEP 2 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                2. Download Aplikasi Rufus
              </h3>
              <p className="text-gray-300 mb-3">
                Rufus adalah aplikasi sederhana untuk membuat flashdisk
                installer.
              </p>
              <p className="text-gray-400">
                Unduh Rufus dari situs resminya, lalu jalankan (tidak perlu
                install).
              </p>
            </div>

            {/* ================== STEP 3 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                3. Membuat Flashdisk Installer
              </h3>

              <ol className="list-decimal list-inside text-gray-300 space-y-3">
                <li>Colokkan flashdisk ke komputer</li>
                <li>
                  Buka aplikasi <b>Rufus</b>
                </li>
                <li>
                  Pada bagian <b>Device</b>, pilih flashdisk Anda
                </li>
                <li>
                  Klik <b>Select</b>, lalu pilih file ISO BEBAS OS
                </li>
                <li>Biarkan pengaturan default</li>
                <li>
                  Klik <b>Start</b> dan tunggu sampai selesai
                </li>
              </ol>

              <p className="text-yellow-400 text-sm mt-4">
                ⚠️ Semua data di flashdisk akan terhapus.
              </p>
            </div>

            {/* ================== STEP 4 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                4. Boot dari Flashdisk
              </h3>
              <p className="text-gray-300 mb-4">
                Setelah flashdisk selesai dibuat:
              </p>
              <ol className="list-decimal list-inside text-gray-300 space-y-2">
                <li>Restart komputer</li>
                <li>
                  Tekan tombol <b>F12 / F10 / ESC</b> saat menyala
                </li>
                <li>Pilih flashdisk sebagai boot device</li>
              </ol>
            </div>

            {/* ================== STEP 5 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                5. Mulai Instalasi
              </h3>
              <p className="text-gray-300 mb-4">Setelah masuk BEBAS OS:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Pilih bahasa</li>
                <li>
                  Klik <b>Install BEBAS OS</b>
                </li>
                <li>Ikuti petunjuk di layar</li>
              </ul>
            </div>

            {/* ================== STEP 6 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                6. Pengaturan Dasar
              </h3>
              <p className="text-gray-300 mb-4">
                Saat instalasi, Anda akan diminta:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Memilih zona waktu</li>
                <li>Mengatur username & password</li>
                <li>Memilih metode instalasi disk (otomatis)</li>
              </ul>

              <p className="text-green-400 text-sm mt-3">
                ✔ Disarankan memilih instalasi otomatis untuk pemula
              </p>
            </div>

            {/* ================== STEP 7 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                7. Selesai & Masuk Sistem
              </h3>
              <p className="text-gray-300 mb-4">Setelah instalasi selesai:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  Klik <b>Restart</b>
                </li>
                <li>Cabut flashdisk</li>
                <li>Login ke BEBAS Custom OS</li>
              </ul>
            </div>

            {/* ================== PENUTUP ================== */}
            <div
              data-animate
              className="bg-accent/10 border border-accent/30 rounded-xl p-6"
            >
              <h3 className="text-xl font-semibold text-white mb-2">
                🎉 Instalasi Berhasil
              </h3>
              <p className="text-gray-300">
                Anda telah berhasil menginstal BEBAS Custom OS menggunakan
                Windows. Sistem siap digunakan untuk belajar dan kebutuhan
                akademik.
              </p>
            </div>
          </div>
        );
        return (
          <div className="space-y-12">
            {/* ================== JUDUL ================== */}
            <div data-animate>
              <h2 className="text-3xl font-bold text-white mb-4">
                Instalasi BEBAS Custom OS (Windows)
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Panduan ini ditujukan untuk pengguna Windows dan pemula. Semua
                langkah dijelaskan tanpa perintah rumit dan dapat diikuti oleh
                siapa saja.
              </p>
            </div>

            {/* ================== STEP 1 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                1. Siapkan Peralatan
              </h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Laptop atau PC berbasis Windows</li>
                <li>Flashdisk minimal 8 GB</li>
                <li>File ISO BEBAS Custom OS</li>
                <li>Aplikasi Rufus (gratis)</li>
              </ul>
            </div>

            {/* ================== STEP 2 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                2. Download Aplikasi Rufus
              </h3>
              <p className="text-gray-300 mb-3">
                Rufus adalah aplikasi sederhana untuk membuat flashdisk
                installer.
              </p>
              <p className="text-gray-400">
                Unduh Rufus dari situs resminya, lalu jalankan (tidak perlu
                install).
              </p>
            </div>

            {/* ================== STEP 3 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                3. Membuat Flashdisk Installer
              </h3>

              <ol className="list-decimal list-inside text-gray-300 space-y-3">
                <li>Colokkan flashdisk ke komputer</li>
                <li>
                  Buka aplikasi <b>Rufus</b>
                </li>
                <li>
                  Pada bagian <b>Device</b>, pilih flashdisk Anda
                </li>
                <li>
                  Klik <b>Select</b>, lalu pilih file ISO BEBAS OS
                </li>
                <li>Biarkan pengaturan default</li>
                <li>
                  Klik <b>Start</b> dan tunggu sampai selesai
                </li>
              </ol>

              <p className="text-yellow-400 text-sm mt-4">
                ⚠️ Semua data di flashdisk akan terhapus.
              </p>
            </div>

            {/* ================== STEP 4 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                4. Boot dari Flashdisk
              </h3>
              <p className="text-gray-300 mb-4">
                Setelah flashdisk selesai dibuat:
              </p>
              <ol className="list-decimal list-inside text-gray-300 space-y-2">
                <li>Restart komputer</li>
                <li>
                  Tekan tombol <b>F12 / F10 / ESC</b> saat menyala
                </li>
                <li>Pilih flashdisk sebagai boot device</li>
              </ol>
            </div>

            {/* ================== STEP 5 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                5. Mulai Instalasi
              </h3>
              <p className="text-gray-300 mb-4">Setelah masuk BEBAS OS:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Pilih bahasa</li>
                <li>
                  Klik <b>Install BEBAS OS</b>
                </li>
                <li>Ikuti petunjuk di layar</li>
              </ul>
            </div>

            {/* ================== STEP 6 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                6. Pengaturan Dasar
              </h3>
              <p className="text-gray-300 mb-4">
                Saat instalasi, Anda akan diminta:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Memilih zona waktu</li>
                <li>Mengatur username & password</li>
                <li>Memilih metode instalasi disk (otomatis)</li>
              </ul>

              <p className="text-green-400 text-sm mt-3">
                ✔ Disarankan memilih instalasi otomatis untuk pemula
              </p>
            </div>

            {/* ================== STEP 7 ================== */}
            <div data-animate>
              <h3 className="text-2xl font-semibold text-white mb-3">
                7. Selesai & Masuk Sistem
              </h3>
              <p className="text-gray-300 mb-4">Setelah instalasi selesai:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  Klik <b>Restart</b>
                </li>
                <li>Cabut flashdisk</li>
                <li>Login ke BEBAS Custom OS</li>
              </ul>
            </div>

            {/* ================== PENUTUP ================== */}
            <div
              data-animate
              className="bg-accent/10 border border-accent/30 rounded-xl p-6"
            >
              <h3 className="text-xl font-semibold text-white mb-2">
                🎉 Instalasi Berhasil
              </h3>
              <p className="text-gray-300">
                Anda telah berhasil menginstal BEBAS Custom OS menggunakan
                Windows. Sistem siap digunakan untuk belajar dan kebutuhan
                akademik.
              </p>
            </div>
          </div>
        );

      case "configuration":
        return (
          <div className="space-y-8">
            <div data-animate>
              <h2 className="text-3xl font-bold text-white mb-4">
                Konfigurasi Sistem
              </h2>
              <CodeBlock
                id="config-1"
                code="sudo dnf upgrade -y"
                description="Update sistem"
              />
            </div>
          </div>
        );

      case "troubleshooting":
        return (
          <div className="space-y-6">
            {["Boot lambat", "WiFi tidak terdeteksi", "Masalah grafis"].map(
              (item, i) => (
                <div
                  key={i}
                  data-animate
                  className="bg-secondary/40 border border-gray-800 rounded-lg p-6"
                >
                  <h3 className="text-accent font-semibold mb-2">{item}</h3>
                  <code className="text-gray-300 font-mono text-sm">
                    systemd-analyze blame
                  </code>
                </div>
              )
            )}
          </div>
        );

      case "faq":
        return (
          <div className="space-y-3">
            {[
              {
                q: "Apakah BEBAS gratis?",
                a: "Ya, BEBAS 100% gratis dan open-source.",
              },
              {
                q: "Bisa dual boot?",
                a: "Bisa, GRUB akan mendeteksi Windows otomatis.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                data-animate
                className="bg-secondary/40 border border-gray-800 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedFaq(expandedFaq === idx ? null : idx)
                  }
                  className="w-full p-6 flex justify-between items-center text-left"
                >
                  <span className="text-white font-semibold">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-accent transition-transform ${
                      expandedFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedFaq === idx && (
                  <div className="px-6 pb-6 text-gray-300">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-gray-900 pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div data-animate className="mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Dokumentasi BEBAS OS
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Panduan instalasi, konfigurasi, dan troubleshooting BEBAS OS
          </p>
        </div>

        {/* Tabs */}
        <div data-animate className="mb-8">
          <div className="flex flex-wrap gap-2 bg-secondary/40 p-2 rounded-xl border border-gray-800 w-fit">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                    activeTab === tab.id
                      ? "bg-accent text-primary"
                      : "text-gray-300 hover:bg-gray-800/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="bg-secondary/40 border border-gray-800 rounded-xl p-8">
          {renderContent()}
        </div>

        {/* Footer CTA */}
        <div
          data-animate
          className="mt-12 bg-gradient-to-r from-accent/20 to-orange-500/20 border border-accent/30 rounded-xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Butuh Bantuan?</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a className="px-6 py-3 bg-accent text-primary rounded-lg font-semibold flex items-center gap-2">
              <Users className="w-5 h-5" /> Discord
            </a>
            <a className="px-6 py-3 border border-accent text-accent rounded-lg font-semibold flex items-center gap-2">
              <Zap className="w-5 h-5" /> GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
