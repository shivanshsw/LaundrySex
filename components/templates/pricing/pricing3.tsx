export default function Pricing3({ businessData }) {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple Pricing</h2>
          <p className="text-xl text-gray-300">Transparent rates with no hidden fees</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {businessData.pricing.map((price, index) => (
            <div
              key={index}
              className={`relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 ${
                index === 1 ? "lg:scale-105 border-white/40" : ""
              }`}
            >
              {index === 1 && (
                <div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full text-sm font-semibold text-white"
                  style={{ backgroundColor: businessData.themeColor }}
                >
                  Most Popular
                </div>
              )}
              <div className="text-center">
                <div className="text-4xl mb-4">{index === 0 ? "💧" : index === 1 ? "⭐" : "👑"}</div>
                <h3 className="text-2xl font-bold mb-6">{price}</h3>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Professional cleaning</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Quick turnaround</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Quality guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
