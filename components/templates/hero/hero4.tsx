import { Button } from "@/components/ui/button"

export default function Hero4({ businessData }) {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 30% 20%, ${businessData.themeColor}15 0%, transparent 50%), radial-gradient(circle at 70% 80%, ${businessData.themeColor}10 0%, transparent 50%)`,
        }}
      ></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600 mb-6">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Available 24/7
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">{businessData.companyName}</h1>
            {businessData.tagline && (
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">{businessData.tagline}</p>
            )}
            <div className="space-y-4">
              <Button
                size="lg"
                className="w-full sm:w-auto text-lg px-8 py-6 h-auto"
                style={{ backgroundColor: businessData.themeColor }}
              >
                Book Service Now
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center">
              <div className="text-6xl">🧺</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
