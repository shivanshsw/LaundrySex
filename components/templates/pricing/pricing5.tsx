export default function Pricing5({ businessData }) {
  const plans = [
    {
      name: "Basic Clean",
      price: "$19.99",
      period: "/month",
      description: "Perfect for individuals and small households",
      features: [
        "Up to 15 lbs per month",
        "Standard wash & fold",
        "48-hour turnaround",
        "Basic stain treatment",
        "Email notifications",
      ],
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
      popular: false,
    },
    {
      name: "Family Plus",
      price: "$39.99",
      period: "/month",
      description: "Ideal for busy families with regular laundry needs",
      features: [
        "Up to 40 lbs per month",
        "Premium wash & fold",
        "24-hour turnaround",
        "Advanced stain removal",
        "Free pickup & delivery",
        "SMS & email alerts",
        "Eco-friendly options",
      ],
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/10 to-pink-500/10",
      popular: true,
    },
    {
      name: "Premium Care",
      price: "$69.99",
      period: "/month",
      description: "Comprehensive care for discerning customers",
      features: [
        "Unlimited laundry",
        "Luxury wash & fold",
        "Same-day service",
        "Professional dry cleaning",
        "Garment repairs included",
        "Priority customer support",
        "Custom care instructions",
        "Wardrobe consultation",
      ],
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-500/10 to-red-500/10",
      popular: false,
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block p-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl mb-6">
            <div className="bg-slate-900 rounded-xl px-6 py-3">
              <span className="text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text font-semibold">
                Flexible Pricing Plans
              </span>
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Choose Your
            <span className="block text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text">
              Perfect Plan
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {businessData.businessName} offers flexible pricing options designed to fit your lifestyle and budget.
            Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className="group relative">
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${plan.bgGradient} rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300`}
              ></div>
              <div
                className={`relative bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 border ${
                  plan.popular ? "border-purple-500/50" : "border-gray-700"
                } hover:border-gray-600 transition-all duration-300 h-full`}
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 mb-6">{plan.description}</p>
                  <div className="flex items-baseline justify-center mb-6">
                    <span
                      className={`text-5xl font-bold text-transparent bg-gradient-to-r ${plan.gradient} bg-clip-text`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-gray-400 ml-2">{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 bg-gradient-to-br ${plan.gradient} rounded-full flex items-center justify-center`}
                      >
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`w-full px-6 py-4 bg-gradient-to-r ${plan.gradient} text-white font-bold rounded-xl hover:scale-105 transform transition-all duration-300 shadow-lg ${
                    plan.popular ? "shadow-purple-500/25" : ""
                  }`}
                >
                  {plan.popular ? "Get Started" : "Choose Plan"}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-block bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <p className="text-gray-300 mb-4">Need a custom solution?</p>
            <button className="px-8 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-semibold rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-300">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
