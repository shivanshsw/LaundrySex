import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Contact1({ businessData }) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Get In Touch</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to experience the best laundry service? Contact us today!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <Card className="shadow-lg border-0">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl"
                    style={{ backgroundColor: businessData.themeColor }}
                  >
                    📞
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">Phone</h3>
                    <p className="text-gray-600">{businessData.phone || "Call us anytime"}</p>
                  </div>
                </div>
                <Button
                  className="w-full shadow-md hover:shadow-lg transition-all duration-200"
                  style={{ backgroundColor: businessData.themeColor }}
                >
                  Call Now
                </Button>
              </CardContent>
            </Card>

            {businessData.whatsapp && (
              <Card className="shadow-lg border-0">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl"
                      style={{ backgroundColor: "#25D366" }}
                    >
                      💬
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">WhatsApp</h3>
                      <p className="text-gray-600">Quick and easy messaging</p>
                    </div>
                  </div>
                  <Button className="w-full bg-green-500 hover:bg-green-600 shadow-md hover:shadow-lg transition-all duration-200">
                    Message on WhatsApp
                  </Button>
                </CardContent>
              </Card>
            )}

            {businessData.email && (
              <Card className="shadow-lg border-0">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl"
                      style={{ backgroundColor: businessData.themeColor }}
                    >
                      ✉️
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-600">{businessData.email}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full border-2 hover:bg-gray-50 bg-transparent">
                    Send Email
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          <div>
            <Card className="shadow-lg border-0 h-full">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-gray-900">Visit Our Location</h3>
                {businessData.address && (
                  <div className="mb-6">
                    <div className="flex items-start gap-3 mb-4">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm mt-1"
                        style={{ backgroundColor: businessData.themeColor }}
                      >
                        📍
                      </div>
                      <p className="text-gray-600 leading-relaxed">{businessData.address}</p>
                    </div>
                  </div>
                )}
                <div
                  className="w-full h-64 rounded-xl shadow-inner flex items-center justify-center text-6xl text-white"
                  style={{ backgroundColor: businessData.themeColor + "20" }}
                >
                  <span style={{ color: businessData.themeColor }}>🗺️</span>
                </div>
                <Button
                  className="w-full mt-6 shadow-md hover:shadow-lg transition-all duration-200"
                  style={{ backgroundColor: businessData.themeColor }}
                >
                  Get Directions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
