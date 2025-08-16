export default function Services10({ businessData }) {
  const services = [
    {
      name: "Wash & Fold",
      price: "$2.99",
      icon: "🧺",
      features: ["Eco-friendly detergent", "Fabric softener", "24h turnaround"],
    },
    {
      name: "Dry Cleaning",
      price: "$9.99",
      icon: "👔",
      features: ["Professional solvents", "Stain treatment", "48h service"],
    },
    {
      name: "Express Clean",
      price: "$5.99",
      icon: "⚡",
      features: ["4-hour service", "Priority handling", "Same day pickup"],
    },
    {
      name: "Delicate Care",
      price: "$7.99",
      icon: "🌸",
      features: ["Hand washing", "Air drying", "Special attention"],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-200 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
            Premium Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Laundry Services
            <span className="block text-transparent bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text">
              Tailored for You
            </span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Choose from our range of professional laundry services, each designed to meet your specific needs and
            lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-lg group-hover:shadow-2xl transition-all duration-300 border border-amber-100 group-hover:border-amber-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-4xl">{service.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.name}</h3>
                    <p className="text-amber-600 font-bold text-lg">Starting at {service.price}/lb</p>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700">
                      <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3">
                  <button className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all duration-300">
                    Book Service
                  </button>
                  <button className="px-6 py-3 border-2 border-amber-500 text-amber-600 font-bold rounded-xl hover:bg-amber-50 transition-colors duration-300">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Experience the Difference?</h3>
          <p className="text-amber-100 text-lg mb-6">
            Join thousands of satisfied customers who trust {businessData.businessName} with their laundry needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-amber-600 font-bold rounded-xl hover:bg-amber-50 transition-colors duration-300">
              Schedule Pickup
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-colors duration-300">
              Call {businessData.phone}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
