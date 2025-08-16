export default function Services9({ businessData }) {
  const services = [
    {
      category: "Everyday Essentials",
      items: [
        { name: "Wash & Fold", price: "$2.99/lb", description: "Complete washing and folding" },
        { name: "Hang Dry", price: "$3.49/lb", description: "Gentle air drying service" },
        { name: "Ironing", price: "$4.99/lb", description: "Professional pressing" },
      ],
    },
    {
      category: "Specialty Services",
      items: [
        { name: "Dry Cleaning", price: "$9.99+", description: "Expert dry cleaning" },
        { name: "Leather Care", price: "$29.99+", description: "Premium leather treatment" },
        { name: "Wedding Dress", price: "$199.99", description: "Bridal gown preservation" },
      ],
    },
    {
      category: "Convenience Options",
      items: [
        { name: "Pickup & Delivery", price: "Free $35+", description: "Door-to-door service" },
        { name: "Same Day Rush", price: "+50%", description: "4-hour turnaround" },
        { name: "Subscription", price: "Save 15%", description: "Weekly/monthly plans" },
      ],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Complete Laundry
            <span className="block text-transparent bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text">
              Solutions
            </span>
          </h2>
          <p className="text-xl text-indigo-200 max-w-3xl mx-auto">
            From everyday washing to specialized care, we handle every fabric with expertise and attention to detail.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((category, index) => (
            <div key={index} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 group-hover:border-cyan-400/50 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">{category.category}</h3>
                <div className="space-y-4">
                  {category.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white/5 rounded-2xl p-4 hover:bg-white/10 transition-colors duration-200"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-white">{item.name}</h4>
                        <span className="text-cyan-400 font-bold">{item.price}</span>
                      </div>
                      <p className="text-indigo-200 text-sm">{item.description}</p>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 py-3 bg-gradient-to-r from-cyan-500 to-pink-500 text-white font-bold rounded-xl hover:from-cyan-600 hover:to-pink-600 transition-all duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-pink-500 text-white font-bold rounded-xl hover:from-cyan-600 hover:to-pink-600 transition-all duration-300 shadow-lg">
              Get Started Today
            </button>
            <button className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-bold rounded-xl hover:bg-cyan-400 hover:text-indigo-900 transition-all duration-300">
              Call {businessData.phone}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
