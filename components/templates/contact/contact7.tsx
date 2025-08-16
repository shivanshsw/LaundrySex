export default function Contact7({ businessData }) {
  const faqs = [
    {
      question: "What are your pickup and delivery hours?",
      answer: "We offer pickup and delivery Monday-Friday 7AM-8PM, Saturday 8AM-6PM, and Sunday 9AM-5PM.",
    },
    {
      question: "How much does wash and fold service cost?",
      answer: "Our wash and fold service starts at $2.99 per pound with a minimum order of 10 pounds.",
    },
    {
      question: "Do you offer same-day service?",
      answer: "Yes! We offer same-day service for orders dropped off before 10AM for an additional fee.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, credit cards, debit cards, and mobile payments including Apple Pay and Google Pay.",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-red-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-200 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                clipRule="evenodd"
              />
            </svg>
            Questions & Answers
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked
            <span className="block text-transparent bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text">
              Questions
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find quick answers to common questions, or reach out to us directly for personalized assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Common Questions</h3>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-orange-100">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h4>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <button className="px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold rounded-xl hover:from-orange-700 hover:to-red-700 transition-all duration-300">
                View All FAQs
              </button>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-orange-100 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Still Have Questions?</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
                  <option>Select Question Category</option>
                  <option>Pricing & Services</option>
                  <option>Pickup & Delivery</option>
                  <option>Special Care Items</option>
                  <option>Account & Billing</option>
                  <option>Other</option>
                </select>
                <textarea
                  rows={4}
                  placeholder="What would you like to know?"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                ></textarea>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all duration-300"
                >
                  Ask Question
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-6 text-white text-center">
                <div className="text-3xl mb-2">📞</div>
                <h4 className="font-bold mb-2">Call Us</h4>
                <p className="text-orange-100 text-sm mb-3">Speak with our team directly</p>
                <button className="px-4 py-2 bg-white text-orange-600 font-semibold rounded-lg hover:bg-orange-50 transition-colors duration-300">
                  {businessData.phone}
                </button>
              </div>

              <div className="bg-gradient-to-r from-red-600 to-pink-600 rounded-2xl p-6 text-white text-center">
                <div className="text-3xl mb-2">💬</div>
                <h4 className="font-bold mb-2">Live Chat</h4>
                <p className="text-red-100 text-sm mb-3">Get instant answers online</p>
                <button className="px-4 py-2 bg-white text-red-600 font-semibold rounded-lg hover:bg-red-50 transition-colors duration-300">
                  Start Chat
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-orange-100 text-lg mb-6">
            Schedule your first pickup today and experience the {businessData.businessName} difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-orange-600 font-bold rounded-xl hover:bg-orange-50 transition-colors duration-300">
              Schedule Pickup
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-colors duration-300">
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
