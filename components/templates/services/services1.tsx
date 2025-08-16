import { Card, CardContent } from "@/components/ui/card"

export default function Services1({ businessData }) {
  const serviceIcons = ["🧺", "👔", "🚚", "👕", "✨"]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional laundry services designed to keep your clothes looking their best
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {businessData.services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg"
            >
              <CardContent className="p-8 text-center">
                <div
                  className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl text-white shadow-lg"
                  style={{ backgroundColor: businessData.themeColor }}
                >
                  {serviceIcons[index % serviceIcons.length]}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">{service}</h3>
                <p className="text-gray-600">
                  Professional {service.toLowerCase()} service with attention to detail and care for your garments.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
