export default function Footer9({ businessData }) {
  return (
    <footer className="bg-gradient-to-t from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-3">
            <div className="flex items-center mb-6">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                style={{ backgroundColor: businessData.themeColor }}
              >
                <span className="text-white text-2xl">🧺</span>
              </div>
              <h3 className="text-3xl font-bold" style={{ color: businessData.themeColor }}>
                {businessData.businessName}
              </h3>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Your neighborhood laundry experts, dedicated to providing exceptional service with attention to detail. We
              treat your clothes like our own.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h5 className="font-semibold mb-3" style={{ color: businessData.themeColor }}>
                  Our Promise
                </h5>
                <ul className="text-gray-400 text-sm space-y-2">
                  <li>✓ Quality Guaranteed</li>
                  <li>✓ Eco-Friendly Process</li>
                  <li>✓ Fast Turnaround</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-3" style={{ color: businessData.themeColor }}>
                  Why Choose Us
                </h5>
                <ul className="text-gray-400 text-sm space-y-2">
                  <li>✓ Expert Care</li>
                  <li>✓ Convenient Pickup</li>
                  <li>✓ Affordable Prices</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold mb-6" style={{ color: businessData.themeColor }}>
              Services
            </h4>
            <ul className="space-y-3">
              {businessData.services.slice(0, 5).map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold mb-6" style={{ color: businessData.themeColor }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm">
                  About
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold mb-6" style={{ color: businessData.themeColor }}>
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <span style={{ color: businessData.themeColor }} className="mr-3 mt-1 text-sm">
                  📍
                </span>
                <span className="text-gray-400 text-sm leading-relaxed">{businessData.address}</span>
              </div>
              <div className="flex items-center">
                <span style={{ color: businessData.themeColor }} className="mr-3 text-sm">
                  📞
                </span>
                <span className="text-gray-400 text-sm">{businessData.phone}</span>
              </div>
              <div className="flex items-center">
                <span style={{ color: businessData.themeColor }} className="mr-3 text-sm">
                  ✉️
                </span>
                <span className="text-gray-400 text-sm">{businessData.email}</span>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
                style={{ backgroundColor: businessData.themeColor }}
              >
                <span className="text-white text-sm">📘</span>
              </div>
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
                style={{ backgroundColor: businessData.themeColor }}
              >
                <span className="text-white text-sm">🐦</span>
              </div>
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
                style={{ backgroundColor: businessData.themeColor }}
              >
                <span className="text-white text-sm">📷</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2024 {businessData.businessName}. All rights reserved. Made with care.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
