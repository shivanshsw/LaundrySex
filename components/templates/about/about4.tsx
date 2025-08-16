export default function About4({ businessData }) {
  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                Our Story
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              About{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {businessData.companyName}
              </span>
            </h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                {businessData.description ||
                  "We are a family-owned laundry business dedicated to providing exceptional cleaning services to our community."}
              </p>
              <p>
                With years of experience and state-of-the-art equipment, we ensure your clothes receive the care they
                deserve while you focus on what matters most.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="text-indigo-600 font-bold text-xl">5+</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Years Experience</p>
                  <p className="text-sm text-gray-600">Trusted service</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 font-bold text-xl">24/7</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Available</p>
                  <p className="text-sm text-gray-600">Always here for you</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-3xl transform rotate-3"></div>
            <img
              src="/modern-laundry-interior.png"
              alt="Our laundry facility"
              className="relative rounded-3xl shadow-2xl w-full h-96 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
