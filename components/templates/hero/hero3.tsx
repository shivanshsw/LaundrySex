import { Button } from "@/components/ui/button"

export default function Hero3({ businessData }) {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-10"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-sm mb-6">
            ✨ Premium Laundry Services
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-white leading-tight">{businessData.companyName}</h1>
          {businessData.tagline && (
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl">{businessData.tagline}</p>
          )}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-lg px-8 py-6 h-auto bg-white text-gray-900 hover:bg-gray-100 shadow-xl">
              Get Started Today
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 h-auto border-white/30 text-white hover:bg-white/10 bg-transparent"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
