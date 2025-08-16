export default function Footer3({ businessData }) {
  return (
    <footer
      className="py-16 text-white relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${businessData.themeColor} 0%, ${businessData.themeColor}dd 100%)`,
      }}
    >
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-4">{businessData.companyName}</h3>
          <p className="text-xl mb-8 opacity-90">{businessData.tagline || "Quality laundry services you can trust"}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📞</span>
              <span>{businessData.phone || "(555) 123-4567"}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📍</span>
              <span>{businessData.address || "123 Main Street"}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✉️</span>
              <span>{businessData.email || "info@laundry.com"}</span>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8">
            <p className="opacity-75">&copy; 2024 {businessData.companyName}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
