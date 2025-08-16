export default function Services4({ businessData }) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            What We Offer
          </h2>
          <p className="text-xl text-gray-600">Comprehensive laundry solutions tailored to your needs</p>
        </div>
        <div className="space-y-8">
          {businessData.services.map((service, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className="flex-1">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl h-64 flex items-center justify-center text-6xl">
                  {index === 0 ? "👕" : index === 1 ? "🧽" : index === 2 ? "👗" : "🧺"}
                </div>
              </div>
              <div className="flex-1 text-center lg:text-left">
                <h3 className="text-3xl font-bold mb-4 text-gray-900">{service}</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Experience premium {service.toLowerCase()} service with our state-of-the-art equipment and
                  eco-friendly processes.
                </p>
                <div
                  className="inline-block w-12 h-1 rounded-full"
                  style={{ backgroundColor: businessData.themeColor }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
