export default function Footer10({ businessData }) {
  return (
    <footer className="bg-white border-t-4" style={{ borderTopColor: businessData.themeColor }}>
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="flex justify-center items-center mb-6">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mr-4 shadow-lg"
              style={{ backgroundColor: businessData.themeColor }}
            >
              <span className="text-white text-3xl">🧺</span>
            </div>
            <h3 className="text-4xl font-bold text-gray-900">{businessData.businessName}</h3>
          </div>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Thank you for choosing us for your laundry needs. We're here to serve you with excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="text-center">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
              style={{ backgroundColor: `${businessData.themeColor}20` }}
            >
              <span className="text-3xl" style={{ color: businessData.themeColor }}>
                📍
              </span>
            </div>
            <h4 className="text-xl font-semibold mb-4 text-gray-900">Visit Our Store</h4>
            <p className="text-gray-600 leading-relaxed">{businessData.address}</p>
            <p className="text-sm text-gray-500 mt-2">Open 7 days a week</p>
          </div>

          <div className="text-center">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
              style={{ backgroundColor: `${businessData.themeColor}20` }}
            >
              <span className="text-3xl" style={{ color: businessData.themeColor }}>
                📞
              </span>
            </div>
            <h4 className="text-xl font-semibold mb-4 text-gray-900">Call Us Today</h4>
            <p className="text-gray-600 text-lg font-medium">{businessData.phone}</p>
            <p className="text-sm text-gray-500 mt-2">Available 24/7 for emergencies</p>
          </div>

          <div className="text-center">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
              style={{ backgroundColor: `${businessData.themeColor}20` }}
            >
              <span className="text-3xl" style={{ color: businessData.themeColor }}>
                ✉️
              </span>
            </div>
            <h4 className="text-xl font-semibold mb-4 text-gray-900">Email Support</h4>
            <p className="text-gray-600">{businessData.email}</p>
            <p className="text-sm text-gray-500 mt-2">We respond within 24 hours</p>
          </div>
        </div>

        <div className="flex justify-center space-x-6 mb-8">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center hover:shadow-lg transition-all cursor-pointer"
            style={{ backgroundColor: businessData.themeColor }}
          >
            <span className="text-white text-xl">📘</span>
          </div>
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center hover:shadow-lg transition-all cursor-pointer"
            style={{ backgroundColor: businessData.themeColor }}
          >
            <span className="text-white text-xl">🐦</span>
          </div>
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center hover:shadow-lg transition-all cursor-pointer"
            style={{ backgroundColor: businessData.themeColor }}
          >
            <span className="text-white text-xl">📷</span>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-gray-500">
            © 2024 {businessData.businessName}. Proudly serving our community with quality laundry services.
          </p>
        </div>
      </div>
    </footer>
  )
}
