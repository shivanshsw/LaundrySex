export default function About7({ businessData }) {
  const values = [
    {
      icon: "🌱",
      title: "Eco-Friendly",
      description: "We use biodegradable detergents and energy-efficient equipment to protect our planet.",
    },
    {
      icon: "⭐",
      title: "Quality First",
      description: "Every garment receives meticulous attention to detail and professional-grade care.",
    },
    {
      icon: "🤝",
      title: "Community Focused",
      description: "We're proud to be locally owned and deeply committed to our neighborhood.",
    },
    {
      icon: "💡",
      title: "Innovation",
      description: "Constantly improving our processes with the latest technology and techniques.",
    },
  ]

  const stats = [
    { number: "50,000+", label: "Garments Cleaned Monthly" },
    { number: "98%", label: "Customer Satisfaction" },
    { number: "15", label: "Years of Experience" },
    { number: "24/7", label: "Customer Support" },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Our
            <span className="block text-transparent bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text">
              Values & Mission
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            At {businessData.businessName}, we believe that exceptional laundry care goes beyond just cleaning clothes.
            It's about building trust, protecting the environment, and serving our community with integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group border border-rose-100"
            >
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">{value.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-rose-600 to-orange-600 rounded-3xl p-12 text-white mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Our Impact by the Numbers</h3>
            <p className="text-rose-100 text-lg">
              These numbers represent our commitment to excellence and the trust our community places in us.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-rose-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Promise to You</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Exceptional Care</h4>
                  <p className="text-gray-600">
                    Every garment is treated with the utmost care and attention to detail.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Environmental Responsibility</h4>
                  <p className="text-gray-600">We use eco-friendly products and sustainable practices.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Community Support</h4>
                  <p className="text-gray-600">We actively support local charities and community initiatives.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-rose-100">
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Ready to Experience the Difference?</h4>
            <p className="text-gray-600 mb-6">
              Join thousands of satisfied customers who trust us with their most precious garments.
            </p>
            <div className="space-y-3">
              <button className="w-full py-3 bg-gradient-to-r from-rose-600 to-orange-600 text-white font-bold rounded-xl hover:from-rose-700 hover:to-orange-700 transition-all duration-300">
                Schedule Your First Pickup
              </button>
              <button className="w-full py-3 border-2 border-rose-600 text-rose-600 font-bold rounded-xl hover:bg-rose-50 transition-colors duration-300">
                Call {businessData.phone}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
