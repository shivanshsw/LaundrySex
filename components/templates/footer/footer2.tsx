export default function Footer2({ businessData }) {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">{businessData.companyName}</h3>
            <p className="text-gray-400 mb-6 max-w-md">
              {businessData.description ||
                "Your trusted partner for all laundry needs. Quality service, competitive prices, and customer satisfaction guaranteed."}
            </p>
            <div className="flex gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white cursor-pointer hover:opacity-80"
                style={{ backgroundColor: businessData.themeColor }}
              >
                f
              </div>
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white cursor-pointer hover:opacity-80"
                style={{ backgroundColor: businessData.themeColor }}
              >
                t
              </div>
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white cursor-pointer hover:opacity-80"
                style={{ backgroundColor: businessData.themeColor }}
              >
                i
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              {businessData.services.map((service, index) => (
                <li key={index} className="hover:text-white cursor-pointer">
                  {service}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>{businessData.phone || "(555) 123-4567"}</li>
              <li>{businessData.email || "info@laundry.com"}</li>
              <li>{businessData.address || "123 Main Street"}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 {businessData.companyName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
