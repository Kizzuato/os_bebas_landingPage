export default function Team() {
  const teamMembers = [
    {
      name: "Dzakiyya Puteri Aulia",
      nim: "152024127",
      role: "UI/UX & Testing"
    },
    {
      name: "Syahrina Alma Fitriana",
      nim: "152024142",
      role: "System Configuration"
    },
    {
      name: "Faza Nailah",
      nim: "152024163",
      role: "Package Management"
    },
    {
      name: "Zahratu Thohiroh",
      nim: "152024198",
      role: "Documentation & ISO Build"
    }
  ]

  return (
    <section id="team" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Tim Pengembang</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Proyek ini dikembangkan oleh mahasiswa Program Studi Informatika ITENAS Bandung sebagai
          bagian dari pembelajaran sistem operasi dan rekayasa perangkat lunak.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl font-bold text-blue-700">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h3 className="font-bold text-lg">{member.name}</h3>
              <div className="text-blue-600 font-medium">{member.nim}</div>
              <div className="text-gray-600 mt-2">{member.role}</div>
            </div>
          ))}
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <span className="text-2xl font-bold text-blue-700">IT</span>
            </div>
            <div>
              <div className="text-xl font-bold">Program Studi Informatika</div>
              <div className="text-gray-600">Fakultas Teknologi Industri</div>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold mb-2">Institut Teknologi Nasional</h3>
          <p className="text-gray-600 mb-6">Bandung, Jawa Barat</p>
          
          <div className="text-gray-700">
            <p>© {new Date().getFullYear()} ITENAS Custom OS Project</p>
            <p className="text-sm mt-2">Dibuat untuk tujuan pembelajaran dan akademik</p>
          </div>
        </div>
      </div>
    </section>
  )
}