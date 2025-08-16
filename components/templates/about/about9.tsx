export default function About9({ businessData }) {
  const milestones = [
    { metric: "15+", label: "Years in Business", description: "Serving the community since 2009" },
    { metric: "50K+", label: "Happy Customers", description: "Trusted by families and businesses" },
    { metric: "1M+", label: "Garments Cleaned", description: "Expert care for every fabric type" },
    { metric: "99%", label: "Satisfaction Rate", description: "Consistently exceeding expectations" },
  ]

  const features = [
    {
      title: "State-of-the-Art Equipment",
      description: "Latest technology for superior cleaning results",
      icon: "⚙️",
    },
    {
      title: "Eco-Friendly Solutions",
      description: "Biodegradable detergents and sustainable practices",
      icon: "🌱",
    },
    {
      title: "Expert Staff Training",
      description: "Continuous education on fabric care and techniques",
      icon: "👨‍🎓",
    },
    {
      title: "Quality Assurance",
      description: "Multi-point inspection process for every order",
      icon: "✅",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 to-yellow-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-200 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Award-Winning Service
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Trusted by the
            <span className="block text-transparent bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text">
              Community
            </span>
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto">
            {businessData.businessName} has been the cornerstone of professional laundry care in our community. Our
            commitment to excellence and customer satisfaction has made us the preferred choice for discerning
            customers.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {milestones.map((milestone, index) => (
            <div key={index} className="text-center">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-amber-200">
                <div className="text-4xl font-bold text-amber-600 mb-2">{milestone.metric}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{milestone.label}</h3>
                <p className="text-gray-600 text-sm">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">What Makes Us Different</h3>
            <p className="text-gray-600 text-lg mb-8">
              We don't just clean clothes – we provide a comprehensive care experience that protects your investment and
              saves you time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="text-2xl">{feature.icon}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-yellow-400/20 rounded-3xl blur-xl"></div>
            <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-amber-200">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Customer Testimonial</h4>
              <blockquote className="text-gray-600 text-lg italic mb-6">
                "I've been using {businessData.businessName} for over 5 years, and they never disappoint. The quality is
                exceptional, and their customer service is outstanding. I wouldn't trust my clothes to anyone else!"
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-amber-600 font-bold">JD</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Jennifer Davis</div>
                  <div className="text-gray-600 text-sm">Loyal Customer</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-600 to-yellow-600 rounded-3xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Experience the Difference Today</h3>
          <p className="text-amber-100 text-lg mb-6">
            Join our family of satisfied customers and discover why we're the community's trusted laundry partner.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-amber-600 font-bold rounded-xl hover:bg-amber-50 transition-colors duration-300">
              Schedule Service
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-colors duration-300">
              Call {businessData.phone}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
