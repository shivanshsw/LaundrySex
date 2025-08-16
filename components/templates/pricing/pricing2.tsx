import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Pricing2({ businessData }) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Simple Pricing</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the service that fits your needs. All prices include pickup and delivery.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {businessData.pricing.map((price, index) => (
            <Card
              key={index}
              className="mb-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-opacity-50"
              style={{ borderColor: businessData.themeColor + "20" }}
            >
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2 text-gray-900">{price.split(":")[0]}</h3>
                    <p className="text-gray-600">Professional service with quality guarantee</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-3xl font-bold" style={{ color: businessData.themeColor }}>
                      {price.split(":")[1]?.trim() || "Quote"}
                    </div>
                    <Button
                      size="lg"
                      className="shadow-md hover:shadow-lg transition-all duration-200"
                      style={{ backgroundColor: businessData.themeColor }}
                    >
                      Get Started
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
