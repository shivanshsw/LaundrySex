export default function Footer7({ businessData }) {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-bold mb-6" style={{ color: businessData.themeColor }}>
              {businessData.businessName}
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Professional laundry services with a commitment to quality, convenience, and customer satisfaction. Your
              clothes deserve the best care.
            </p>
            <div className="flex space-x-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
                style={{ backgroundColor: businessData.themeColor }}
              >
                <span className="text-white">📘</span>
              </div>
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
                style={{ backgroundColor: businessData.themeColor }}
              >
                <span className="text-white">🐦</span>
              </div>
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
                style={{ backgroundColor: businessData.themeColor }}
              >
                <span className="text-white">📷</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6" style={{ color: businessData.themeColor }}>
              Services
            </h4>
            <ul className="space-y-3">
              {businessData.services.slice(0, 4).map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6" style={{ color: businessData.themeColor }}>
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6" style={{ color: businessData.themeColor }}>
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <span style={{ color: businessData.themeColor }} className="mr-3 mt-1">
                  📍
                </span>
                <span className="text-gray-300 text-sm">{businessData.address}</span>
              </div>
              <div className="flex items-center">
                <span style={{ color: businessData.themeColor }} className="mr-3">
                  📞
                </span>
                <span className="text-gray-300 text-sm">{businessData.phone}</span>
              </div>
              <div className="flex items-center">
                <span style={{ color: businessData.themeColor }} className="mr-3">
                  ✉️
                </span>
                <span className="text-gray-300 text-sm">{businessData.email}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">© 2024 {businessData.businessName}. All rights reserved.</p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
