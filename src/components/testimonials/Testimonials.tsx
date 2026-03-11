const testimonials = [
  {
    quote: 'Fast, professional, and the price was exactly what they quoted. No surprises. Will definitely use again.',
    name: 'Maria Chen',
    role: 'Homeowner, Oak Park',
  },
  {
    quote: 'They showed up on time and finished ahead of schedule. Best experience I’ve had with a home service company.',
    name: 'James Rivera',
    role: 'Property Manager',
  },
  {
    quote: 'Clear communication from start to finish. The team was respectful of our home and left everything spotless.',
    name: 'Sarah & Tom Mitchell',
    role: 'Residential clients',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white scroll-mt-20" aria-label="Testimonials">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">What our customers say</h2>
        <p className="text-center text-gray-600 mb-12 max-w-xl mx-auto">
          Real feedback from real customers in your area.
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <blockquote
              key={i}
              className="bg-gray-50 rounded-xl p-6 border border-gray-100"
            >
              <p className="text-gray-700 italic">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4">
                <cite className="not-italic font-semibold text-gray-900">{t.name}</cite>
                <span className="text-gray-500 text-sm block">{t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
