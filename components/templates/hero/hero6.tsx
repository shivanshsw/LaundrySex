export default function Hero6({ businessData }) {
  return (
    <section className="relative min-h-screen bg-gradient-to-tr from-rose-900 via-pink-800 to-purple-700 flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,182,193,0.3),transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.4),transparent_50%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-rose-400 rounded-full animate-pulse"></div>
            <span className="text-rose-200 text-sm font-medium">Premium Laundry Services</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Your Clothes
            <span className="block bg-gradient-to-r from-rose-300 to-purple-300 bg-clip-text text-transparent">
              Deserve Better
            </span>
          </h1>

          <p className="text-lg text-rose-100 mb-8 leading-relaxed">
            At {businessData.businessName}, we transform your laundry experience with cutting-edge technology and
            meticulous attention to detail. Every garment tells a story - let us help preserve it.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button className="px-8 py-4 bg-gradient-to-r from-rose-500 to-purple-500 text-white font-semibold rounded-xl hover:from-rose-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-300 shadow-xl">
              Start Your Journey
            </button>
            <button className="px-8 py-4 bg-transparent text-white font-semibold rounded-xl border-2 border-white/30 hover:border-white/50 hover:bg-white/10 transition-all duration-300">
              Learn More
            </button>
          </div>

          <div className="flex items-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-rose-300">5000+</div>
              <div className="text-rose-200 text-sm">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-300">99.9%</div>
              <div className="text-purple-200 text-sm">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-rose-300">24h</div>
              <div className="text-rose-200 text-sm">Turnaround</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-rose-400 to-purple-500 rounded-2xl rotate-12 opacity-80"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl -rotate-12 opacity-60"></div>

            <div className="relative z-10 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-rose-400 to-purple-500 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Professional Care</h3>
              <p className="text-rose-200">State-of-the-art equipment and eco-friendly processes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
