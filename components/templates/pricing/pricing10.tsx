export default function Pricing10({ businessData }) {
  const calculator = {
    services: [
      { name: "Wash & Fold", basePrice: 2.99, unit: "lb" },
      { name: "Dry Cleaning", basePrice: 8.99, unit: "item" },
      { name: "Shirts", basePrice: 3.99, unit: "item" },
      { name: "Comforters", basePrice: 24.99, unit: "item" },
    ],
    addons: [
      { name: "Express Service (4h)", price: 5.0 },
      { name: "Pickup & Delivery", price: 7.99 },
      { name: "Stain Protection", price: 3.99 },
      { name: "Eco-Friendly Detergent", price: 2.99 },
    ],
  }

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Pricing
            <span className="block text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
              Calculator
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get an instant quote for your laundry needs. Customize your order and see exactly what you'll pay.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Calculator Form */}
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Build Your Order</h3>

            <div className="space-y-6">
              <div>
                <label className="block text-gray-300 font-semibold mb-3">Select Services</label>
                <div className="space-y-3">
                  {calculator.services.map((service, index) => (
                    <div key={index} className="flex items-center justify-between bg-white/5 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="w-5 h-5 text-blue-500 rounded" />
                        <span className="text-white font-medium">{service.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          type="number"
                          placeholder="0"
                          className="w-16 px-2 py-1 bg-white/10 text-white rounded-lg border border-white/20 text-center"
                        />
                        <span className="text-gray-400">{service.unit}</span>
                        <span className="text-blue-400 font-bold">${service.basePrice}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-3">Add-On Services</label>
                <div className="space-y-3">
                  {calculator.addons.map((addon, index) => (
                    <div key={index} className="flex items-center justify-between bg-white/5 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="w-5 h-5 text-purple-500 rounded" />
                        <span className="text-white">{addon.name}</span>
                      </div>
                      <span className="text-purple-400 font-bold">+${addon.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300">
                Calculate Total
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Order Summary</h3>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="text-gray-300">Subtotal</span>
                <span className="text-white font-semibold">$0.00</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="text-gray-300">Add-ons</span>
                <span className="text-white font-semibold">$0.00</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/10">
                <span className="text-gray-300">Tax (8.5%)</span>
                <span className="text-white font-semibold">$0.00</span>
              </div>
              <div className="flex justify-between items-center py-4 text-xl">
                <span className="text-white font-bold">Total</span>
                <span className="text-blue-400 font-bold">$0.00</span>
              </div>
            </div>

            <div className="space-y-4">
              <button className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300">
                Schedule Pickup
              </button>
              <button className="w-full py-3 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/5 transition-colors duration-300">
                Save Quote
              </button>
            </div>

            <div className="mt-8 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
              <h4 className="text-blue-400 font-semibold mb-2">💡 Money-Saving Tip</h4>
              <p className="text-gray-300 text-sm">
                Orders over $35 qualify for free pickup and delivery. Add more items to save on service fees!
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-8 border border-blue-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">Questions About Pricing?</h3>
            <p className="text-gray-300 mb-6">
              Our friendly team is here to help you find the perfect service package for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors duration-300">
                Call {businessData.phone}
              </button>
              <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-colors duration-300">
                Live Chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
