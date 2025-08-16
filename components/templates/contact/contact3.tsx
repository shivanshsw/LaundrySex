import { Button } from "@/components/ui/button"

export default function Contact3({ businessData }) {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-12">Contact us today and experience the difference quality makes</p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl"
                style={{ backgroundColor: businessData.themeColor }}
              >
                📞
              </div>
              <h3 className="text-xl font-semibold mb-2">Call Now</h3>
              <p className="text-gray-400 mb-4">{businessData.phone || "(555) 123-4567"}</p>
            </div>
            <div className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl"
                style={{ backgroundColor: businessData.themeColor }}
              >
                📍
              </div>
              <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-400 mb-4">{businessData.address || "123 Main Street"}</p>
            </div>
            <div className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl"
                style={{ backgroundColor: businessData.themeColor }}
              >
                ✉️
              </div>
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <p className="text-gray-400 mb-4">{businessData.email || "info@laundry.com"}</p>
            </div>
          </div>
          <Button size="lg" className="text-xl px-12 py-6 h-auto" style={{ backgroundColor: businessData.themeColor }}>
            Book Service Now
          </Button>
        </div>
      </div>
    </section>
  )
}
