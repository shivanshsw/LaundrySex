export default function About2({ businessData }) {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">About {businessData.companyName}</h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                {businessData.description ||
                  `${businessData.companyName} has been serving the community with exceptional laundry services for years.`}
              </p>
              <p>
                We pride ourselves on attention to detail, quick turnaround times, and customer satisfaction. Our modern
                facility uses eco-friendly processes to ensure your clothes are cleaned safely and effectively.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
                  <div className="text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">24/7</div>
                  <div className="text-gray-600">Service Available</div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl h-96 flex items-center justify-center text-8xl">
              🏪
            </div>
            <div
              className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full flex items-center justify-center text-white text-2xl shadow-xl"
              style={{ backgroundColor: businessData.themeColor }}
            >
              ✨
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
