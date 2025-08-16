export default function Footer8({ businessData }) {
  return (
    <footer className="bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h3 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
            {businessData.businessName}
          </h3>
          <p className="text-blue-100 text-2xl max-w-3xl mx-auto leading-relaxed">
            Transforming the way you think about laundry care. Premium service, unmatched quality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <span className="text-4xl">🏢</span>
            </div>
            <h4 className="text-xl font-semibold mb-3 text-blue-300">Location</h4>
            <p className="text-blue-100">{businessData.address}</p>
          </div>

          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <span className="text-4xl">📞</span>
            </div>
            <h4 className="text-xl font-semibold mb-3 text-purple-300">Phone</h4>
            <p className="text-purple-100">{businessData.phone}</p>
          </div>

          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <span className="text-4xl">✉️</span>
            </div>
            <h4 className="text-xl font-semibold mb-3 text-pink-300">Email</h4>
            <p className="text-pink-100">{businessData.email}</p>
          </div>

          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <span className="text-4xl">⏰</span>
            </div>
            <h4 className="text-xl font-semibold mb-3 text-red-300">Hours</h4>
            <p className="text-red-100">
              Mon-Sat: 7AM-9PM
              <br />
              Sun: 8AM-8PM
            </p>
          </div>
        </div>

        <div className="flex justify-center space-x-6 mb-12">
          <div className="w-16 h-16 bg-blue-600/30 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-blue-500/40 transition-all cursor-pointer border border-blue-400/30">
            <span className="text-2xl">📘</span>
          </div>
          <div className="w-16 h-16 bg-purple-600/30 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-purple-500/40 transition-all cursor-pointer border border-purple-400/30">
            <span className="text-2xl">🐦</span>
          </div>
          <div className="w-16 h-16 bg-pink-600/30 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-pink-500/40 transition-all cursor-pointer border border-pink-400/30">
            <span className="text-2xl">📷</span>
          </div>
        </div>

        <div className="border-t border-blue-700/50 pt-8 text-center">
          <p className="text-blue-200 text-lg">
            © 2024 {businessData.businessName}. Crafted with precision and care. ✨
          </p>
        </div>
      </div>
    </footer>
  )
}
