export default function About5({ businessData }) {
  const timeline = [
    { year: "2010", title: "Humble Beginnings", description: "Started with a single washing machine and a dream" },
    { year: "2015", title: "Community Growth", description: "Expanded to serve 500+ local families" },
    { year: "2018", title: "Going Green", description: "Introduced eco-friendly cleaning solutions" },
    { year: "2020", title: "Digital Innovation", description: "Launched mobile app and contactless service" },
    { year: "2024", title: "Industry Leader", description: "Now serving 10,000+ satisfied customers" },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our
            <span className="block text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">
              Journey
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From a small neighborhood laundromat to the region's most trusted laundry service - here's how we grew
            alongside our community.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-indigo-400 to-purple-400 rounded-full"></div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div key={index} className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-indigo-100">
                    <div className="text-3xl font-bold text-indigo-600 mb-2">{item.year}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full border-4 border-white shadow-lg"></div>
                </div>

                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">What's Next?</h3>
          <p className="text-indigo-100 text-lg mb-6">
            We're constantly innovating to serve you better. Join us as we continue to revolutionize laundry care.
          </p>
          <button className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors duration-300">
            Be Part of Our Story
          </button>
        </div>
      </div>
    </section>
  )
}
