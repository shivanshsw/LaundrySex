import { Button } from "@/components/ui/button"

export default function Hero1({ businessData }) {
  return (
    <section
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${businessData.themeColor}20 0%, ${businessData.themeColor}10 50%, transparent 100%)`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
          {businessData.companyName}
        </h1>
        {businessData.tagline && (
          <p className="text-2xl md:text-3xl text-gray-600 mb-8 font-light italic">{businessData.tagline}</p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="text-xl px-8 py-6 h-auto shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
            style={{ backgroundColor: businessData.themeColor }}
          >
            📞 Call Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-xl px-8 py-6 h-auto border-2 hover:bg-gray-50 bg-transparent"
          >
            📍 Visit Us
          </Button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  )
}
