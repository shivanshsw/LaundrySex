export default function Footer1({ businessData }) {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">{businessData.companyName}</h3>
            {businessData.tagline && <p className="text-gray-400 mb-4 italic">{businessData.tagline}</p>}
            <p className="text-gray-400 leading-relaxed">
              Professional laundry services you can trust. Quality care for your garments with convenient pickup and
              delivery options.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              {businessData.services.slice(0, 4).map((service, index) => (
                <li key={index} className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              {businessData.phone && (
                <p className="text-gray-400 flex items-center gap-2">
                  <span>📞</span> {businessData.phone}
                </p>
              )}
              {businessData.email && (
                <p className="text-gray-400 flex items-center gap-2">
                  <span>✉️</span> {businessData.email}
                </p>
              )}
              {businessData.address && (
                <p className="text-gray-400 flex items-start gap-2">
                  <span className="mt-1">📍</span>
                  <span>{businessData.address}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 {businessData.companyName}. All rights reserved. |
            <span className="ml-2">Made with ❤️ by Laundry Website Generator</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
