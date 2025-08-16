export default function Pricing7({ businessData }) {
  const tiers = [
    {
      name: "Starter",
      price: "$29",
      period: "month",
      description: "Perfect for individuals and small households",
      features: [
        "Up to 20 lbs per month",
        "Standard wash & fold",
        "48-hour turnaround",
        "Basic stain treatment",
        "Email notifications",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Family",
      price: "$59",
      period: "month",
      description: "Ideal for busy families and regular users",
      features: [
        "Up to 50 lbs per month",
        "Premium wash & fold",
        "24-hour turnaround",
        "Advanced stain removal",
        "Free pickup & delivery",
        "SMS notifications",
        "Priority support",
      ],
      cta: "Choose Family",
      popular: true,
    },
    {
      name: "Business",
      price: "$149",
      period: "month",
      description: "Comprehensive solution for businesses",
      features: [
        "Unlimited laundry",
        "Same-day service",
        "Dedicated account manager",
        "Custom pickup schedule",
        "Bulk discounts",
        "Invoice billing",
        "24/7 support",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Subscription
            <span className="block text-transparent bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text">
              Plans
            </span>
          </h2>
          <p className="text-xl text-violet-200 max-w-3xl mx-auto">
            Save money with our monthly subscription plans. Cancel anytime, no commitments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div key={index} className={`relative ${tier.popular ? "scale-105" : ""}`}>
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-pink-500 to-violet-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    BEST VALUE
                  </span>
                </div>
              )}

              <div
                className={`relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border transition-all duration-300 ${
                  tier.popular
                    ? "border-pink-400/50 shadow-2xl shadow-pink-500/25"
                    : "border-white/20 hover:border-violet-400/50"
                }`}
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                  <p className="text-violet-200 text-sm mb-6">{tier.description}</p>
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-white">{tier.price}</span>
                    <span className="text-violet-300">/{tier.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-violet-100">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${
                    tier.popular
                      ? "bg-gradient-to-r from-pink-500 to-violet-500 text-white shadow-lg hover:shadow-xl hover:from-pink-600 hover:to-violet-600"
                      : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">All Plans Include</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-violet-200">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                <span>Eco-friendly cleaning</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-violet-400 rounded-full"></div>
                <span>Satisfaction guarantee</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                <span>Mobile app access</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
