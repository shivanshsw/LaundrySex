export default function Pricing6({ businessData }) {
  const services = [
    { service: "Wash & Fold", basic: "$2.49/lb", premium: "$3.99/lb", express: "$5.99/lb" },
    { service: "Dry Cleaning", basic: "$8.99", premium: "$12.99", express: "$18.99" },
    { service: "Shirts", basic: "$2.99", premium: "$4.99", express: "$7.99" },
    { service: "Comforters", basic: "$19.99", premium: "$29.99", express: "$39.99" },
    { service: "Alterations", basic: "$15.99", premium: "$25.99", express: "$35.99" },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Transparent
            <span className="block text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text">
              Pricing Table
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Compare our service levels and find the perfect option for your needs and budget.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-green-200">
          <div className="grid grid-cols-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
            <div className="p-6 font-bold text-lg">Service</div>
            <div className="p-6 text-center font-bold text-lg border-l border-green-500">Basic</div>
            <div className="p-6 text-center font-bold text-lg border-l border-green-500 bg-green-700">Premium</div>
            <div className="p-6 text-center font-bold text-lg border-l border-green-500">Express</div>
          </div>

          {services.map((item, index) => (
            <div
              key={index}
              className={`grid grid-cols-4 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-green-50 transition-colors duration-200`}
            >
              <div className="p-6 font-semibold text-gray-900 border-b border-gray-200">{item.service}</div>
              <div className="p-6 text-center text-gray-700 border-b border-l border-gray-200">{item.basic}</div>
              <div className="p-6 text-center font-semibold text-green-600 border-b border-l border-gray-200 bg-green-50">
                {item.premium}
              </div>
              <div className="p-6 text-center text-gray-700 border-b border-l border-gray-200">{item.express}</div>
            </div>
          ))}

          <div className="grid grid-cols-4 bg-gray-100">
            <div className="p-6"></div>
            <div className="p-4 text-center border-l border-gray-200">
              <button className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors duration-300">
                Choose Basic
              </button>
            </div>
            <div className="p-4 text-center border-l border-gray-200 bg-green-50">
              <button className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg">
                Choose Premium
              </button>
            </div>
            <div className="p-4 text-center border-l border-gray-200">
              <button className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors duration-300">
                Choose Express
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Hidden Fees</h3>
            <p className="text-gray-600">What you see is what you pay. No surprises at pickup.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Flexible Scheduling</h3>
            <p className="text-gray-600">Book services that fit your schedule and timeline.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Guarantee</h3>
            <p className="text-gray-600">100% satisfaction guaranteed or we'll make it right.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
