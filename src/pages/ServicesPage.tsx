const services = [
  {
    title: 'General maintenance',
    description: 'Routine upkeep and small repairs to keep your home in great shape.',
  },
  {
    title: 'Installation & repairs',
    description: 'Professional installation and repair services for your home systems.',
  },
  {
    title: 'Seasonal projects',
    description: 'Outdoor and seasonal work tailored to your needs and schedule.',
  },
]

export function ServicesPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">Our services</h1>
        <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-16">
          We offer a range of home services. Get a free quote for your project.
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-xl p-6 border border-gray-100"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{s.title}</h2>
              <p className="text-gray-600">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
