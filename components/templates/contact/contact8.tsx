export default function Contact8({ businessData }) {
  const locations = [
    {
      name: "Main Location",
      address: businessData.address,
      phone: businessData.phone,
      hours: "Mon-Fri: 7AM-8PM, Sat: 8AM-6PM, Sun: 9AM-5PM",
      services: ["Full Service", "Self-Service", "Pickup & Delivery"],
    },
    {
      name: "Express Center",
      address: "456 Quick St, Downtown",
      phone: "(555) 123-4568",
      hours: "Mon-Sat: 6AM-10PM, Sun: 8AM-8PM",
      services: ["Express Service", "Drop-off Only"],
    },
    {
      name: "Pickup Hub",
      address: "789 Convenient Ave, Suburbs",
      phone: "(555) 123-4569",
      hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM",
      services: ["Pickup & Delivery", "Locker Service"],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our
            <span className="block text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
              Locations
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Visit any of our convenient locations or schedule pickup and delivery service to your door.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {locations.map((location, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{location.name}</h3>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Address</h4>
                    <p className="text-gray-600 text-sm">{location.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <p className="text-gray-600 text-sm">{location.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Hours</h4>
                    <p className="text-gray-600 text-sm">{location.hours}</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">Services Available</h4>
                <div className="flex flex-wrap gap-2">
                  {location.services.map((service, idx) => (
                    <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300">
                  Get Directions
                </button>
                <button className="px-4 py-2 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-300">
                  Call
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Can't Visit Us?</h3>
              <p className="text-gray-600 text-lg mb-6">
                No problem! We offer convenient pickup and delivery service throughout the metro area. Schedule online
                or call us to arrange service.
              </p>
              <ul className="space-y-2 text-gray-600 mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Free pickup and delivery on orders over $35</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Flexible scheduling to fit your routine</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Real-time tracking and notifications</span>
                </li>
              </ul>
              <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300">
                Schedule Pickup
              </button>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Service Areas</h4>
              <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
                <div>Downtown</div>
                <div>Midtown</div>
                <div>Suburbs North</div>
                <div>Suburbs South</div>
                <div>East District</div>
                <div>West End</div>
                <div>University Area</div>
                <div>Business District</div>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                Don't see your area? Call us - we may still be able to serve you!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
