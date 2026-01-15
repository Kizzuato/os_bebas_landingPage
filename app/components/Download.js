"use client";

import { useEffect, useRef, useState } from "react";
import { HardDrive, Disc3, Zap, Plug } from "lucide-react";
const DOWNLOAD_LINK =
  "https://drive.google.com/file/d/1qzOyRpMuOygNeG9e-55ZYUcBjRH9RN47/view?usp=drive_link";


export default function Download() {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState("iso");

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

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const requirements = [
    { spec: "RAM", value: "2 GB minimum (4 GB recommended)", icon: HardDrive },
    { spec: "Storage", value: "20 GB free space", icon: Disc3 },
    { spec: "Processor", value: "64-bit dual-core", icon: Zap },
    { spec: "Boot", value: "USB 2.0+ or DVD", icon: Plug },
  ];

  const downloadOptions = [
    {
      type: "iso",
      title: "ISO Installer",
      size: "2.8 GB",
      desc: "File utama untuk instalasi clean",
      features: ["Full system", "Live mode", "Installer"],
    },
    {
      type: "ova",
      title: "Virtual Machine",
      size: "4.2 GB",
      desc: "VM image untuk VirtualBox/VMware",
      features: ["Pre-configured", "Ready to run", "Development"],
    },
    {
      type: "scripts",
      title: "Build Scripts",
      size: "150 MB",
      desc: "Script untuk build custom ISO",
      features: ["Source code", "Config files", "Documentation"],
    },
  ];

  return (
    <section
      id="download"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-gray-900"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-96 bg-accent/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent mb-4">
              Get Started
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Unduh BEBAS Custom OS
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Pilih metode instalasi yang sesuai dengan kebutuhan Anda
            </p>
          </div>

          <div className="bg-secondary/40 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden mb-12">
            {/* Tabs */}
            <div className="flex border-b border-gray-800">
              {downloadOptions.map((option) => (
                <button
                  key={option.type}
                  onClick={() => setActiveTab(option.type)}
                  className={`flex-1 px-6 py-4 text-lg font-medium transition-all duration-300 ${
                    activeTab === option.type
                      ? "bg-accent/10 text-accent border-b-2 border-accent"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {option.title}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="p-8">
              {downloadOptions.map(
                (option) =>
                  activeTab === option.type && (
                    <div key={option.type} className="animate-fadeInUp">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-gradient-to-br from-accent to-orange-500 rounded-xl flex items-center justify-center mr-4">
                              <span className="text-2xl">↓</span>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-white">
                                {option.title}
                              </div>
                              <div className="text-gray-400">
                                Size: {option.size}
                              </div>
                            </div>
                          </div>

                          <p className="text-gray-300 mb-6">{option.desc}</p>

                          <ul className="space-y-3 mb-8">
                            {option.features.map((feature, idx) => (
                              <li
                                key={idx}
                                className="flex items-center text-gray-300"
                              >
                                <svg
                                  className="w-5 h-5 text-accent mr-3"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-primary/50 border border-gray-800 rounded-xl p-6">
                          <h4 className="text-lg font-semibold text-white mb-4">
                            System Requirements
                          </h4>
                          <div className="space-y-4">
                            {requirements.map((req, idx) => {
                              const IconComponent = req.icon;
                              return (
                                <div
                                  key={idx}
                                  className="flex items-center p-3 bg-gray-900/50 rounded-lg"
                                >
                                  <IconComponent className="w-6 h-6 mr-4 text-accent" />
                                  <div>
                                    <div className="font-medium text-white">
                                      {req.spec}
                                    </div>
                                    <div className="text-sm text-gray-400">
                                      {req.value}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 pt-8 border-t border-gray-800">
                        <a href={DOWNLOAD_LINK} target="_blank" rel="noopener noreferrer">
                        <button className="group relative overflow-hidden w-full bg-gradient-to-r from-accent to-orange-500 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300">
                          <span className="relative z-10 flex items-center justify-center">
                            <svg
                              className="w-6 h-6 mr-3"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                              />
                            </svg>
                            Unduh {option.title} ({option.size})
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>
                        </a>

                        <div className="mt-4 text-center">
                          <a
                            href="#"
                            className="text-gray-400 hover:text-accent text-sm inline-flex items-center"
                          >
                            <svg
                              className="w-4 h-4 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                              />
                            </svg>
                            Verifikasi checksum SHA256
                          </a>
                        </div>
                      </div>
                    </div>
                  )
              )}
            </div>
          </div>

          {/* Additional info */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-secondary/30 border border-gray-800 rounded-xl p-6 text-center hover:border-accent/30 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-white mb-2">
                Aman & Terpercaya
              </h4>
              <p className="text-gray-400 text-sm">
                ISO original tanpa modifikasi berbahaya
              </p>
            </div>

            <div className="bg-secondary/30 border border-gray-800 rounded-xl p-6 text-center hover:border-accent/30 transition-all duration-300">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-white mb-2">Open Source</h4>
              <p className="text-gray-400 text-sm">
                Source code tersedia untuk inspeksi
              </p>
            </div>

            <div className="bg-secondary/30 border border-gray-800 rounded-xl p-6 text-center hover:border-accent/30 transition-all duration-300">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-6 h-6 text-purple-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-white mb-2">
                Support Komunitas
              </h4>
              <p className="text-gray-400 text-sm">
                Dukungan melalui forum dan GitHub
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
