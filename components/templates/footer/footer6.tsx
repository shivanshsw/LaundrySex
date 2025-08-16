export default function Footer6({ businessData }) {
  return (
    <footer className="bg-gradient-to-r from-rose-900 via-pink-900 to-purple-900 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-rose-300 to-purple-300 bg-clip-text text-transparent">
            {businessData.businessName}
          </h3>
          <p className="text-rose-100 text-xl max-w-2xl mx-auto">
            Where quality meets convenience. Experience the future of laundry care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🏢</span>
            </div>
            <h4 className="text-xl font-semibold mb-4 text-rose-300">Visit Us</h4>
            <p className="text-rose-100">{businessData.address}</p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">📞</span>
            </div>
            <h4 className="text-xl font-semibold mb-4 text-pink-300">Call Us</h4>
            <p className="text-pink-100">{businessData.phone}</p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">✉️</span>
            </div>
            <h4 className="text-xl font-semibold mb-4 text-purple-300">Email Us</h4>
            <p className="text-purple-100">{businessData.email}</p>
          </div>
        </div>

        <div className="flex justify-center space-x-6 mb-8">
          <div className="w-14 h-14 bg-rose-600 rounded-full flex items-center justify-center hover:bg-rose-500 transition-colors cursor-pointer">
            <span className="text-2xl">📘</span>
          </div>
          <div className="w-14 h-14 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors cursor-pointer">
            <span className="text-2xl">🐦</span>
          </div>
          <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-500 transition-colors cursor-pointer">
            <span className="text-2xl">📷</span>
          </div>
        </div>

        <div className="border-t border-rose-700 pt-8 text-center">
          <p className="text-rose-200">© 2024 {businessData.businessName}. Crafted with ❤️ for your laundry needs.</p>
        </div>
      </div>
    </footer>
  )
}
