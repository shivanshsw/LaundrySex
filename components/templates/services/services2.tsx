import { Card, CardContent } from "@/components/ui/card"

export default function Services2({ businessData }) {
  const serviceIcons = ["🌟", "💎", "⚡", "🎯", "🏆"]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            What We Offer
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the difference with our comprehensive laundry solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {businessData.services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-l-4 hover:border-l-8"
              style={{ borderLeftColor: businessData.themeColor }}
            >
              <CardContent className="p-8 flex items-center gap-6">
                <div
                  className="w-16 h-16 rounded-lg flex items-center justify-center text-2xl text-white shadow-md flex-shrink-0"
                  style={{ backgroundColor: businessData.themeColor }}
                >
                  {serviceIcons[index % serviceIcons.length]}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3 text-gray-900">{service}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Expert {service.toLowerCase()} with state-of-the-art equipment and eco-friendly processes.
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
