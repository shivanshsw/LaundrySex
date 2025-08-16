export default function Pricing9({ businessData }) {
  const packages = [
    {
      name: "Student Special",
      originalPrice: "$4.99",
      salePrice: "$2.99",
      unit: "per lb",
      badge: "50% OFF",
      features: ["Perfect for dorm life", "Basic wash & fold", "48-hour service", "Student ID required"],
      color: "blue",
    },
    {
      name: "Family Bundle",
      originalPrice: "$89.99",
      salePrice: "$59.99",
      unit: "monthly",
      badge: "BEST DEAL",
      features: ["Up to 40 lbs/month", "Free pickup & delivery", "Priority scheduling", "Stain protection"],
      color: "green",
    },
    {
      name: "Executive Care",
      originalPrice: "$199.99",
      salePrice: "$149.99",
      unit: "monthly",
      badge: "PREMIUM",
      features: ["Unlimited dry cleaning", "Same-day service", "White glove treatment", "Concierge support"],
      color: "purple",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium mb-4 animate-pulse">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
                clipRule="evenodd"
              />
            </svg>
            Limited Time Offers
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Special
            <span className="block text-transparent bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text">
              Promotions
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take advantage of our limited-time offers and save big on premium laundry services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div key={index} className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-red-400 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-xl">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span
                    className={`px-4 py-2 rounded-full text-white text-sm font-bold shadow-lg ${
                      pkg.color === "blue"
                        ? "bg-gradient-to-r from-blue-500 to-blue-600"
                        : pkg.color === "green"
                          ? "bg-gradient-to-r from-green-500 to-green-600"
                          : "bg-gradient-to-r from-purple-500 to-purple-600"
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <div className="text-center mb-8 mt-4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{pkg.name}</h3>
                  <div className="mb-4">
                    <span className="text-2xl text-gray-400 line-through">{pkg.originalPrice}</span>
                    <span
                      className={`text-4xl font-bold ml-2 ${
                        pkg.color === "blue"
                          ? "text-blue-600"
                          : pkg.color === "green"
                            ? "text-green-600"
                            : "text-purple-600"
                      }`}
                    >
                      {pkg.salePrice}
                    </span>
                    <span className="text-gray-600"> {pkg.unit}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          pkg.color === "blue"
                            ? "bg-blue-100"
                            : pkg.color === "green"
                              ? "bg-green-100"
                              : "bg-purple-100"
                        }`}
                      >
                        <svg
                          className={`w-3 h-3 ${
                            pkg.color === "blue"
                              ? "text-blue-600"
                              : pkg.color === "green"
                                ? "text-green-600"
                                : "text-purple-600"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 ${
                    pkg.color === "blue"
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                      : pkg.color === "green"
                        ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                        : "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                  } text-white`}
                >
                  Claim Offer Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Hurry! Offers End Soon</h3>
          <p className="text-orange-100 text-lg mb-6">
            These special prices are available for a limited time only. Don't miss out on incredible savings!
          </p>
          <div className="flex justify-center gap-4 text-2xl font-bold">
            <div className="bg-white/20 rounded-lg p-3">
              <div>05</div>
              <div className="text-xs text-orange-200">DAYS</div>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div>14</div>
              <div className="text-xs text-orange-200">HOURS</div>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div>32</div>
              <div className="text-xs text-orange-200">MINS</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
