export default function Hero7({ businessData }) {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-900 via-gray-900 to-black flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="mb-8">
          <div className="inline-block p-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl">
            <div className="bg-slate-900 rounded-xl px-6 py-3">
              <span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text font-semibold">
                ✨ Premium Laundry Experience
              </span>
            </div>
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
          <span className="text-white">Clean</span>
          <span className="block text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text">
            Redefined
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
          Welcome to {businessData.businessName} - where innovation meets tradition. Experience the future of laundry
          care with our advanced cleaning technology and personalized service approach.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <button className="group px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-2xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-2xl">
            <span className="flex items-center gap-2">
              Get Started
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </button>
          <button className="px-10 py-5 bg-transparent text-white font-bold rounded-2xl border-2 border-gray-600 hover:border-gray-400 hover:bg-white/5 transition-all duration-300">
            Watch Demo
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { icon: "⚡", title: "Lightning Fast", desc: "Same day service" },
            { icon: "🛡️", title: "100% Safe", desc: "Gentle on fabrics" },
            { icon: "🌱", title: "Eco-Friendly", desc: "Green processes" },
            { icon: "⭐", title: "5-Star Rated", desc: "Customer approved" },
          ].map((feature, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-gray-500 hover:bg-white/10 transition-all duration-300"
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
