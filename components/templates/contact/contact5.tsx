export default function Contact5({ businessData }) {
  const contactMethods = [
    {
      icon: "📞",
      title: "Call Us",
      info: businessData.phone,
      description: "Speak directly with our team",
      action: "Call Now",
    },
    {
      icon: "📧",
      title: "Email Us",
      info: businessData.email,
      description: "Send us a detailed message",
      action: "Send Email",
    },
    {
      icon: "📍",
      title: "Visit Us",
      info: businessData.address,
      description: "Drop by our location",
      action: "Get Directions",
    },
    {
      icon: "💬",
      title: "Live Chat",
      info: "Available 24/7",
      description: "Instant support online",
      action: "Start Chat",
    },
  ]

  const hours = [
    { day: "Monday - Friday", time: "7:00 AM - 8:00 PM" },
    { day: "Saturday", time: "8:00 AM - 6:00 PM" },
    { day: "Sunday", time: "9:00 AM - 5:00 PM" },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in
            <span className="block text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text">
              Touch
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're here to help with all your laundry needs. Reach out to us through any of these convenient methods.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center group border border-emerald-100"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{method.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{method.title}</h3>
              <p className="text-emerald-600 font-semibold mb-2">{method.info}</p>
              <p className="text-gray-600 text-sm mb-4">{method.description}</p>
              <button className="w-full py-2 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors duration-300">
                {method.action}
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-emerald-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500">
                <option>Select Service Type</option>
                <option>Wash & Fold</option>
                <option>Dry Cleaning</option>
                <option>Pickup & Delivery</option>
                <option>Other</option>
              </select>
              <textarea
                rows={4}
                placeholder="Your Message"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              ></textarea>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          <div>
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-emerald-100 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Business Hours</h3>
              <div className="space-y-4">
                {hours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="font-semibold text-gray-900">{schedule.day}</span>
                    <span className="text-emerald-600 font-semibold">{schedule.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Emergency Service</h3>
              <p className="text-emerald-100 mb-4">
                Need urgent laundry service? We offer 24/7 emergency pickup for special situations.
              </p>
              <button className="px-6 py-3 bg-white text-emerald-600 font-bold rounded-lg hover:bg-emerald-50 transition-colors duration-300">
                Call Emergency Line
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
