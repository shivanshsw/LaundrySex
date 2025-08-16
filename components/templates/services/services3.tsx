export default function Services3({ businessData }) {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Our Services</h2>
          <div className="w-24 h-1 mx-auto rounded-full" style={{ backgroundColor: businessData.themeColor }}></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {businessData.services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-gray-200"
            >
              <div className="text-center">
                <div
                  className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center text-2xl text-white"
                  style={{ backgroundColor: businessData.themeColor }}
                >
                  {index === 0 ? "👕" : index === 1 ? "🧽" : index === 2 ? "👗" : "🧺"}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900 group-hover:text-gray-700">{service}</h3>
                <p className="text-gray-600 leading-relaxed">
                  Professional {service.toLowerCase()} service with attention to detail and care.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
