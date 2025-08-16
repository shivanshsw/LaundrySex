export default function Services6({ businessData }) {
  const services = [
    {
      title: "Wash & Fold",
      description: "Complete washing, drying, and folding service",
      price: "$2.25/lb",
      icon: "🌊",
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      title: "Dry Cleaning",
      description: "Professional dry cleaning for delicate items",
      price: "$7.99/item",
      icon: "✨",
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/20 to-pink-500/20",
    },
    {
      title: "Ironing & Pressing",
      description: "Crisp, professional ironing and pressing",
      price: "$3.50/item",
      icon: "👔",
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-500/20 to-red-500/20",
    },
    {
      title: "Stain Removal",
      description: "Expert stain treatment and removal",
      price: "$5.99/item",
      icon: "🎯",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-500/20 to-emerald-500/20",
    },
    {
      title: "Pickup & Delivery",
      description: "Convenient door-to-door service",
      price: "$4.99 flat",
      icon: "🚚",
      gradient: "from-indigo-500 to-blue-500",
      bgGradient: "from-indigo-500/20 to-blue-500/20",
    },
    {
      title: "Alterations",
      description: "Professional tailoring and alterations",
      price: "From $15",
      icon: "✂️",
      gradient: "from-pink-500 to-rose-500",
      bgGradient: "from-pink-500/20 to-rose-500/20",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="block">Complete</span>
            <span className="text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text">
              Laundry Solutions
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {businessData.businessName} provides comprehensive laundry services with state-of-the-art equipment and
            eco-friendly processes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group relative">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-50`}
              ></div>
              <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-700 hover:border-gray-600 transition-all duration-300 h-full">
                <div className="text-center mb-6">
                  <div className={`inline-block p-4 bg-gradient-to-br ${service.gradient} rounded-2xl mb-4`}>
                    <span className="text-3xl">{service.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-300 mb-4">{service.description}</p>
                  <div
                    className={`text-3xl font-bold text-transparent bg-gradient-to-r ${service.gradient} bg-clip-text`}
                  >
                    {service.price}
                  </div>
                </div>

                <button
                  className={`w-full px-6 py-3 bg-gradient-to-r ${service.gradient} text-white font-semibold rounded-xl hover:scale-105 transform transition-all duration-300 shadow-lg`}
                >
                  Choose Service
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-4">Why Choose {businessData.businessName}?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">⚡</div>
                <div className="text-white font-semibold">Fast Service</div>
                <div className="text-gray-400 text-sm">Same-day available</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🌱</div>
                <div className="text-white font-semibold">Eco-Friendly</div>
                <div className="text-gray-400 text-sm">Green processes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💯</div>
                <div className="text-white font-semibold">Guaranteed</div>
                <div className="text-gray-400 text-sm">100% satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
