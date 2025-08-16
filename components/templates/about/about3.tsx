export default function About3({ businessData }) {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Why Choose {businessData.companyName}?</h2>
          <p className="text-xl text-gray-300 mb-12 leading-relaxed">
            {businessData.description ||
              `${businessData.companyName} combines years of experience with modern technology to deliver exceptional laundry services.`}
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl"
                style={{ backgroundColor: businessData.themeColor }}
              >
                ⚡
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Service</h3>
              <p className="text-gray-400">Quick turnaround without compromising quality</p>
            </div>
            <div className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl"
                style={{ backgroundColor: businessData.themeColor }}
              >
                🌿
              </div>
              <h3 className="text-xl font-semibold mb-2">Eco-Friendly</h3>
              <p className="text-gray-400">Environmentally conscious cleaning processes</p>
            </div>
            <div className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl"
                style={{ backgroundColor: businessData.themeColor }}
              >
                ⭐
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-gray-400">100% satisfaction or we'll make it right</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
