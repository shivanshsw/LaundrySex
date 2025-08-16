export default function Pricing4({ businessData }) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Our Rates</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Competitive pricing for all your laundry needs</p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-8 md:p-12">
            <div className="grid gap-6">
              {businessData.pricing.map((price, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl"
                      style={{ backgroundColor: businessData.themeColor }}
                    >
                      {index === 0 ? "1" : index === 1 ? "2" : "3"}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{price}</h3>
                      <p className="text-gray-600">Professional service included</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">${(index + 1) * 15}</div>
                    <div className="text-sm text-gray-500">per load</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
