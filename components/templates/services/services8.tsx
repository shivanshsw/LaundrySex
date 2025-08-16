export default function Services8({ businessData }) {
  const services = [
    { name: "Standard Wash", price: "$2.49", unit: "per lb", time: "24h", popular: false },
    { name: "Premium Care", price: "$3.99", unit: "per lb", time: "24h", popular: true },
    { name: "Express Service", price: "$5.99", unit: "per lb", time: "4h", popular: false },
    { name: "Dry Cleaning", price: "$8.99", unit: "per item", time: "48h", popular: false },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
            Services & Pricing
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Simple, Transparent
            <span className="block text-rose-600">Pricing</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            No hidden fees, no surprises. Just honest pricing for quality laundry services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 transition-all duration-300 ${
                service.popular
                  ? "bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-2xl scale-105"
                  : "bg-gray-50 hover:bg-gray-100 text-gray-900 shadow-lg hover:shadow-xl"
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center">
                <h3 className={`text-xl font-bold mb-2 ${service.popular ? "text-white" : "text-gray-900"}`}>
                  {service.name}
                </h3>
                <div className="mb-4">
                  <span className={`text-3xl font-bold ${service.popular ? "text-white" : "text-rose-600"}`}>
                    {service.price}
                  </span>
                  <span className={`text-sm ${service.popular ? "text-rose-100" : "text-gray-600"}`}>
                    {service.unit}
                  </span>
                </div>
                <div className={`text-sm mb-6 ${service.popular ? "text-rose-100" : "text-gray-600"}`}>
                  Ready in {service.time}
                </div>
                <button
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    service.popular
                      ? "bg-white text-rose-600 hover:bg-rose-50"
                      : "bg-rose-600 text-white hover:bg-rose-700"
                  }`}
                >
                  Choose Plan
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Custom Business Solutions</h3>
            <p className="text-gray-600 mb-6">
              Need regular service for your business? We offer custom packages with volume discounts.
            </p>
            <button className="px-8 py-3 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 transition-colors duration-300">
              Get Business Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
