"use client";

import { useEffect, useRef, useState } from "react";
import { Book, Code, BookOpen, Wrench, Video } from "lucide-react";

export default function Documentation() {
  const itemsRef = useRef([]);
  const [activeAccordion, setActiveAccordion] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.remove("opacity-0");
              entry.target.classList.add("animate-fadeInUp");
            }, index * 100);
          }
        });
      },
      { threshold: 0.5 }
    );

    itemsRef.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  const resources = [
    {
      title: "Laporan Lengkap",
      desc: "PDF dokumentasi Laporan Proyek Kelompok 4",
      size: "PDF",
      icon: Book,
      color: "from-blue-500/20 to-cyan-500/20",
      link: "https://drive.google.com/file/d/1sJ5NFP4xLSREd22qH7XoZArk5JL2Bt6_/view?usp=drive_link",
    },
    {
      title: "ISO BEBAS Custom OS",
      desc: "File ISO instalasi BEBAS Custom OS",
      size: "ISO",
      icon: Code,
      color: "from-green-500/20 to-emerald-500/20",
      link: "https://drive.google.com/file/d/1qzOyRpMuOygNeG9e-55ZYUcBjRH9RN47/view?usp=drive_link",
    },
    {
      title: "Video Dokumentasi",
      desc: "Video dokumentasi tentang BEBAS Custom OS",
      size: "Video",
      icon: Video,
      color: "from-purple-500/20 to-pink-500/20",
      link: "https://drive.google.com/file/d/1Ps2fdjPod62prDl1Fm3nRrUJZhI2A5Jb/view?usp=drive_link",
    },
  ];

  const faqs = [
    {
      q: "Apakah OS ini gratis?",
      a: "Ya, sepenuhnya gratis dan open-source untuk tujuan pendidikan. Anda dapat menggunakan, memodifikasi, dan mendistribusikan sesuai lisensi open source.",
    },
    {
      q: "Bisakah diupdate seperti Ubuntu?",
      a: "Ya, menggunakan repository default Ubuntu/Debian. Sistem dapat diupdate secara reguler melalui package manager apt.",
    },
    {
      q: "Cocok untuk pemula?",
      a: "Dirancang ramah pengguna dengan GUI yang intuitif. Cocok untuk mahasiswa dan pengguna Linux pemula.",
    },
    {
      q: "Bagaimana cara install aplikasi tambahan?",
      a: "Bisa via terminal dengan apt atau menggunakan Software Center GUI. Repository default sudah terkonfigurasi.",
    },
    {
      q: "Apakah support gaming?",
      a: "Fokus utama untuk kebutuhan akademik. Support gaming terbatas, tetapi dapat diinstall driver GPU dan Steam.",
    },
    {
      q: "Bagaimana cara berkontribusi?",
      a: "Kunjungi repository GitHub kami. Kami menerima pull request, bug reports, dan saran fitur.",
    },
  ];

  const tutorials = [
    { title: "Installation Guide", duration: "10 min", level: "Beginner" },
    { title: "Customization", duration: "15 min", level: "Intermediate" },
  ];

  return (
    <section id="documentation" className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent mb-4">
            Learning Resources
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Dokumentasi & Laporan Proyek
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Temukan berbagai resource untuk mempelajari lebih lanjut tentang BEBAS
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Resources */}
          <div className="lg:col-span-6">
            <h3 className="text-2xl font-bold text-white mb-6">
              Resource Tersedia
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {resources.map((resource, index) => (
                <a
                  href={resource.link}
                  key={index}
                  target="_blank"
                  rel="noopener noreferrer"
                  ref={(el) => (itemsRef.current[index] = el)}
                  className="opacity-0 group"
                >
                  <div className="bg-secondary/40 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-accent/50 transition-all duration-500 hover:scale-[1.02]">
                    <div className="flex items-start mb-4">
                      <div
                        className={`w-14 h-14 rounded-xl ${resource.color} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <resource.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-white mb-2">
                          {resource.title}
                        </h4>
                        <p className="text-gray-300 text-sm">{resource.desc}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-800">
                      <span className="text-gray-400 text-sm">
                        {resource.size}
                      </span>
                      {/* <button className="text-accent hover:text-orange-400 font-medium flex items-center text-sm group/btn">
                        Download
                        <svg className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </button> */}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Tutorials */}
          {/* <div>
            <h3 className="text-2xl font-bold text-white mb-6">Tutorial Cepat</h3>
            <div className="space-y-4">
              {tutorials.map((tutorial, index) => (
                <div
                  key={index}
                  ref={el => itemsRef.current[resources.length + index] = el}
                  className="opacity-0 bg-secondary/40 backdrop-blur-sm border border-gray-800 rounded-xl p-4 hover:border-accent/50 transition-all duration-300"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">{tutorial.title}</h4>
                    <span className="text-sm px-2 py-1 rounded-full bg-gray-800 text-gray-300">
                      {tutorial.duration}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Level: {tutorial.level}</span>
                    <button className="text-accent text-sm font-medium hover:text-orange-400">
                      Baca →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div> */}
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Pertanyaan Umum (FAQ)
          </h3>
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div
                key={index}
                ref={(el) =>
                  (itemsRef.current[
                    resources.length + tutorials.length + index
                  ] = el)
                }
                className="opacity-0 mb-4"
              >
                <div className="bg-secondary/40 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden">
                  <button
                    onClick={() =>
                      setActiveAccordion(
                        activeAccordion === index ? null : index
                      )
                    }
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-white/5 transition-colors duration-300"
                  >
                    <span className="text-lg font-medium text-white">
                      {faq.q}
                    </span>
                    <svg
                      className={`w-5 h-5 text-accent transform transition-transform duration-300 ${
                        activeAccordion === index ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      activeAccordion === index ? "max-h-96" : "max-h-0"
                    }`}
                  >
                    <div className="px-6 py-4 border-t border-gray-800">
                      <p className="text-gray-300">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Community CTA */}
        <div className="bg-gradient-to-r from-accent/20 to-orange-500/20 border border-accent/30 rounded-2xl p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ingin Berkontribusi?
            </h3>
            <p className="text-gray-300 mb-6">
              Proyek ini terbuka untuk kontribusi dari seluruh komunitas. Baik
              Anda mahasiswa ITENAS atau pengembang dari luar, kami menyambut
              partisipasi Anda.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* <button className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-300 flex items-center justify-center">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z"
                    clipRule="evenodd"
                  />
                </svg>
                Fork di GitHub
              </button> */}

              {/* <button className="border-2 border-accent text-accent px-6 py-3 rounded-lg font-semibold hover:bg-accent/10 transition-colors duration-300 flex items-center justify-center">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
                  />
                </svg>
                Join Discord
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
