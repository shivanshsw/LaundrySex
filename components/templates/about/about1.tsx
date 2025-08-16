export default function About1({ businessData }) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">About {businessData.companyName}</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div
                className="w-full h-64 rounded-2xl shadow-xl flex items-center justify-center text-white text-8xl mb-8"
                style={{ backgroundColor: businessData.themeColor }}
              >
                🏪
              </div>
            </div>
            <div className="text-left">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                At {businessData.companyName}, we're committed to providing exceptional laundry services that exceed
                your expectations. With years of experience and state-of-the-art equipment, we ensure your clothes
                receive the care they deserve.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                {businessData.tagline && `"${businessData.tagline}" - `}
                This is more than just our slogan; it's our promise to you. Every garment is treated with precision,
                care, and attention to detail.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: businessData.themeColor }}></div>
                  <span className="text-gray-700">Professional Service</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: businessData.themeColor }}></div>
                  <span className="text-gray-700">Eco-Friendly Process</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: businessData.themeColor }}></div>
                  <span className="text-gray-700">Quick Turnaround</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
