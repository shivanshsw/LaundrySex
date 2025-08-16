import { Button } from "@/components/ui/button"

export default function Contact2({ businessData }) {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Get In Touch</h2>
            <p className="text-xl text-gray-600">Ready to experience premium laundry service?</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                  style={{ backgroundColor: businessData.themeColor }}
                >
                  📍
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">Visit Us</h3>
                  <p className="text-gray-600">{businessData.address || "123 Main Street, Your City, State 12345"}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                  style={{ backgroundColor: businessData.themeColor }}
                >
                  📞
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">Call Us</h3>
                  <p className="text-gray-600">{businessData.phone || "(555) 123-4567"}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0"
                  style={{ backgroundColor: businessData.themeColor }}
                >
                  ✉️
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">Email Us</h3>
                  <p className="text-gray-600">{businessData.email || "info@laundryservice.com"}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Send Message</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-opacity-50"
                  style={{ focusRingColor: businessData.themeColor }}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-opacity-50"
                  style={{ focusRingColor: businessData.themeColor }}
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-opacity-50"
                  style={{ focusRingColor: businessData.themeColor }}
                ></textarea>
                <Button className="w-full py-4 text-lg" style={{ backgroundColor: businessData.themeColor }}>
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
