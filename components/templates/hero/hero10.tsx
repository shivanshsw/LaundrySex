export default function Hero10({ businessData }) {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-teal-700 flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-40 h-40 bg-green-400/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 right-16 w-48 h-48 bg-emerald-400/20 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-teal-300/15 rounded-full blur-lg"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-green-400/20 to-teal-400/20 rounded-3xl blur-2xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-teal-400 rounded-3xl mx-auto mb-6 flex items-center justify-center transform rotate-12">
                    <svg className="w-10 h-10 text-white -rotate-12" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Smart Laundry Solutions</h3>
                  <p className="text-green-200">Advanced technology meets traditional care</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-400 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Eco-Friendly Process</h4>
                      <p className="text-green-200 text-sm">100% biodegradable detergents</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Express Service</h4>
                      <p className="text-emerald-200 text-sm">Same-day delivery available</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-green-400 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Quality Guarantee</h4>
                      <p className="text-teal-200 text-sm">100% satisfaction promise</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-200 font-medium">Sustainable & Reliable</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              <span className="block">Green</span>
              <span className="text-transparent bg-gradient-to-r from-green-300 to-teal-300 bg-clip-text">Laundry</span>
              <span className="block text-4xl md:text-5xl">Revolution</span>
            </h1>

            <p className="text-lg text-green-100 mb-8 leading-relaxed">
              Join {businessData.businessName} in creating a cleaner, greener future. Our innovative eco-friendly
              laundry solutions deliver exceptional results while protecting our planet for future generations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold rounded-xl hover:from-green-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-300 shadow-xl">
                Go Green Today
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300">
                Learn More
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-300 mb-1">90%</div>
                <div className="text-green-200 text-sm">Less Water Used</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-300 mb-1">0%</div>
                <div className="text-emerald-200 text-sm">Harmful Chemicals</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-300 mb-1">100%</div>
                <div className="text-teal-200 text-sm">Eco-Friendly</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
