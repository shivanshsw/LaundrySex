export default function Pricing8({ businessData }) {
  const services = [
    {
      category: "Wash Services",
      items: [
        { name: "Regular Wash & Fold", price: "$2.99/lb", time: "24h" },
        { name: "Delicate Wash", price: "$4.99/lb", time: "24h" },
        { name: "Express Wash", price: "$5.99/lb", time: "4h" },
      ],
    },
    {
      category: "Dry Cleaning",
      items: [
        { name: "Shirts & Blouses", price: "$4.99", time: "48h" },
        { name: "Suits & Dresses", price: "$14.99", time: "48h" },
        { name: "Coats & Jackets", price: "$19.99", time: "72h" },
      ],
    },
    {
      category: "Specialty Items",
      items: [
        { name: "Comforters (Queen)", price: "$24.99", time: "48h" },
        { name: "Wedding Dress", price: "$199.99", time: "7 days" },
        { name: "Leather Cleaning", price: "$39.99", time: "5 days" },
      ],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 to-cyan-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                clipRule="evenodd"
              />
            </svg>
            Service Pricing
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Simple & Fair
            <span className="block text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text">
              Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional laundry services with transparent pricing. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">{category.category}</h3>
              <div className="space-y-4">
                {category.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center p-4 bg-teal-50 rounded-xl hover:bg-teal-100 transition-colors duration-200"
                  >
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.name}</h4>
                      <p className="text-sm text-teal-600">Ready in {item.time}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-teal-600">{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all duration-300">
                Book {category.category}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-3xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Volume Discounts Available</h3>
              <p className="text-teal-100 text-lg mb-6">
                Save more when you bring more! Get up to 25% off on bulk orders over 50 lbs.
              </p>
              <ul className="space-y-2 text-teal-100">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-300 rounded-full"></div>
                  <span>10+ lbs: 5% discount</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-300 rounded-full"></div>
                  <span>25+ lbs: 15% discount</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-300 rounded-full"></div>
                  <span>50+ lbs: 25% discount</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <button className="px-8 py-4 bg-white text-teal-600 font-bold rounded-xl hover:bg-teal-50 transition-colors duration-300 shadow-lg">
                Calculate Savings
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
