export default function About10({ businessData }) {
  const process = [
    {
      step: "01",
      title: "Collection",
      description: "We carefully collect your garments with detailed inspection and cataloging.",
      icon: "📦",
    },
    {
      step: "02",
      title: "Sorting",
      description: "Items are sorted by fabric type, color, and cleaning requirements.",
      icon: "🔍",
    },
    {
      step: "03",
      title: "Treatment",
      description: "Each garment receives specialized treatment based on its specific needs.",
      icon: "🧴",
    },
    {
      step: "04",
      title: "Quality Check",
      description: "Thorough inspection ensures every item meets our high standards.",
      icon: "✨",
    },
    {
      step: "05",
      title: "Delivery",
      description: "Clean, pressed, and perfectly packaged garments ready for pickup.",
      icon: "🚚",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Professional
            <span className="block text-transparent bg-gradient-to-r from-slate-600 to-gray-600 bg-clip-text">
              Process
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Behind every perfectly cleaned garment is a meticulous process refined over years of experience. Here's how
            we ensure exceptional results every time.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-slate-300 to-gray-300 transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 text-center group">
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-r from-slate-600 to-gray-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                      {item.step}
                    </div>
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Why Our Process Matters</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-slate-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Consistent Results</h4>
                  <p className="text-gray-600 text-sm">
                    Our systematic approach ensures every garment receives the same level of care.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-slate-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Fabric Protection</h4>
                  <p className="text-gray-600 text-sm">
                    Specialized treatments preserve fabric integrity and extend garment life.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-slate-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Quality Assurance</h4>
                  <p className="text-gray-600 text-sm">
                    Multiple checkpoints ensure nothing leaves our facility without meeting standards.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Experience Professional Care</h3>
            <p className="text-gray-600 text-lg mb-8">
              When you choose {businessData.businessName}, you're choosing a proven process that has satisfied thousands
              of customers. Every step is designed to protect your investment and exceed your expectations.
            </p>
            <div className="space-y-4">
              <button className="w-full py-4 bg-gradient-to-r from-slate-600 to-gray-600 text-white font-bold rounded-xl hover:from-slate-700 hover:to-gray-700 transition-all duration-300 shadow-lg">
                Schedule Your Service
              </button>
              <button className="w-full py-3 border-2 border-slate-600 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors duration-300">
                Learn More About Our Process
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
