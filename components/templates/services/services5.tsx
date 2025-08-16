export default function Services5({ businessData }) {
  const services = [
    {
      title: "Premium Wash & Fold",
      description: "Professional washing, drying, and folding with premium detergents",
      price: "$2.50/lb",
      icon: "🧺",
      features: ["Eco-friendly detergents", "Fabric softener included", "24-hour turnaround"],
    },
    {
      title: "Dry Cleaning Deluxe",
      description: "Expert dry cleaning for delicate fabrics and formal wear",
      price: "$8.99/item",
      icon: "👔",
      features: ["Stain treatment", "Professional pressing", "Garment protection"],
    },
    {
      title: "Express Service",
      description: "Same-day service for urgent laundry needs",
      price: "$4.99/lb",
      icon: "⚡",
      features: ["4-hour turnaround", "Priority handling", "Rush delivery"],
    },
    {
      title: "Specialty Care",
      description: "Custom care for wedding dresses, leather, and vintage items",
      price: "Custom",
      icon: "✨",
      features: ["Hand cleaning", "Restoration services", "Preservation options"],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block p-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl mb-6">
            <div className="bg-purple-900 rounded-xl px-6 py-3">
              <span className="text-transparent bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text font-semibold">
                Our Premium Services
              </span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Tailored Solutions for
            <span className="block text-transparent bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text">
              Every Need
            </span>
          </h2>
          <p className="text-lg text-purple-200 max-w-3xl mx-auto">
            From everyday essentials to specialty care, {businessData.businessName} offers comprehensive laundry
            solutions designed to exceed your expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:bg-white/15 hover:border-white/30 transition-all duration-300 h-full">
                <div className="text-center mb-6">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-purple-200 text-sm mb-4">{service.description}</p>
                  <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text">
                    {service.price}
                  </div>
                </div>

                <div className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-purple-200 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-300">
                  Select Service
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-4">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-white text-sm font-bold">24</span>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-white text-sm font-bold">7</span>
              </div>
            </div>
            <div className="text-white">
              <div className="font-semibold">Available 24/7</div>
              <div className="text-purple-200 text-sm">Emergency service available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
