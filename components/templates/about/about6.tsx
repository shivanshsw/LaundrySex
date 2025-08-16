export default function About6({ businessData }) {
  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      bio: "Started the company with a vision to make laundry care accessible and eco-friendly for everyone.",
      image: "/professional-woman-ceo.png",
    },
    {
      name: "Mike Chen",
      role: "Operations Manager",
      bio: "Ensures every garment receives the perfect care with 15+ years of textile expertise.",
      image: "/professional-operations-manager.png",
    },
    {
      name: "Lisa Rodriguez",
      role: "Customer Success",
      bio: "Dedicated to making sure every customer has an exceptional experience with our services.",
      image: "/professional-woman-customer-service.png",
    },
    {
      name: "David Park",
      role: "Quality Control",
      bio: "Maintains our high standards and develops new cleaning techniques for specialty fabrics.",
      image: "/professional-man-quality-control.png",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
            </svg>
            Meet Our Team
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            The People Behind
            <span className="block text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text">
              Your Clean Clothes
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the dedicated professionals who work tirelessly to ensure your garments receive the best possible care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-emerald-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Join Our Growing Team</h3>
              <p className="text-gray-600 text-lg mb-6">
                We're always looking for passionate individuals who share our commitment to excellence and customer
                service.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Competitive salaries and benefits</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Professional development opportunities</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>Positive work environment</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <button className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-lg">
                View Open Positions
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
