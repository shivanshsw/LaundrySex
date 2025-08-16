export default function Services7({ businessData }) {
  const services = [
    { name: "Wash & Fold", icon: "🧺", description: "Complete washing and folding service", price: "From $2.99/lb" },
    {
      name: "Dry Cleaning",
      icon: "👗",
      description: "Professional dry cleaning for all garments",
      price: "From $9.99",
    },
    { name: "Alterations", icon: "✂️", description: "Expert tailoring and alterations", price: "From $15.99" },
    { name: "Shoe Cleaning", icon: "👟", description: "Specialized shoe cleaning and care", price: "From $12.99" },
    {
      name: "Leather Care",
      icon: "🧥",
      description: "Premium leather cleaning and conditioning",
      price: "From $25.99",
    },
    { name: "Wedding Dress", icon: "👰", description: "Specialized wedding dress preservation", price: "From $199.99" },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Professional Laundry
            <span className="block text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text">
              & Cleaning Services
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive cleaning solutions for every fabric and garment type, handled with expert care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 rounded-2xl transform rotate-1 group-hover:rotate-0 transition-transform duration-300"></div>
              <div className="relative bg-white rounded-2xl p-6 shadow-lg group-hover:shadow-xl transition-all duration-300 border border-emerald-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-3xl">{service.icon}</div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{service.name}</h3>
                    <p className="text-emerald-600 font-semibold">{service.price}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors duration-200 text-sm font-medium">
                    Book Now
                  </button>
                  <button className="px-4 py-2 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors duration-200 text-sm font-medium">
                    Info
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Need Multiple Services?</h3>
          <p className="text-emerald-100 mb-6">Bundle services and save up to 20% on your total order.</p>
          <button className="px-8 py-3 bg-white text-emerald-600 font-bold rounded-xl hover:bg-emerald-50 transition-colors duration-300">
            Create Bundle
          </button>
        </div>
      </div>
    </section>
  )
}
