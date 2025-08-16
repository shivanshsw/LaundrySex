export default function Footer5({ businessData }) {
  return (
    <footer className="bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              {businessData.businessName}
            </h3>
            <p className="text-emerald-100 text-lg leading-relaxed mb-6">
              Your trusted partner for premium laundry services. We combine cutting-edge technology with eco-friendly
              practices to deliver exceptional results every time.
            </p>
            <div className="flex space-x-4">
              <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors cursor-pointer">
                <span className="text-xl">📘</span>
              </div>
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center hover:bg-teal-500 transition-colors cursor-pointer">
                <span className="text-xl">🐦</span>
              </div>
              <div className="w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors cursor-pointer">
                <span className="text-xl">📷</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-6 text-emerald-300">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-emerald-100 hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-emerald-100 hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#about" className="text-emerald-100 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-emerald-100 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-6 text-emerald-300">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-emerald-300 mr-3">📍</span>
                <span className="text-emerald-100">{businessData.address}</span>
              </div>
              <div className="flex items-center">
                <span className="text-emerald-300 mr-3">📞</span>
                <span className="text-emerald-100">{businessData.phone}</span>
              </div>
              <div className="flex items-center">
                <span className="text-emerald-300 mr-3">✉️</span>
                <span className="text-emerald-100">{businessData.email}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-700 pt-8 text-center">
          <p className="text-emerald-200">
            © 2024 {businessData.businessName}. All rights reserved. | Powered by Excellence
          </p>
        </div>
      </div>
    </footer>
  )
}
