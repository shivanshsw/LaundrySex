import { Button } from "@/components/ui/button"

export default function Hero2({ businessData }) {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-indigo-100 via-white to-cyan-100">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">{businessData.companyName}</h1>
            {businessData.tagline && (
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">{businessData.tagline}</p>
            )}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-lg px-8 py-6 h-auto shadow-xl hover:shadow-2xl transition-all duration-300"
                style={{ backgroundColor: businessData.themeColor }}
              >
                🚀 Book Service
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto border-2 bg-transparent">
                💬 Get Quote
              </Button>
            </div>
          </div>
          <div className="relative">
            <div
              className="w-full h-96 rounded-3xl shadow-2xl flex items-center justify-center text-white text-6xl"
              style={{ backgroundColor: businessData.themeColor }}
            >
              🧺
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
