import { Link } from 'react-router-dom'

export function CTA() {
  return (
    <section className="py-16 md:py-24 bg-primary-500">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Ready to get started?
        </h2>
        <p className="mt-4 text-primary-100 text-lg max-w-xl mx-auto">
          Join thousands of satisfied customers. Request your free quote today—no commitment required.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold bg-white text-primary-600 hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-500 transition"
        >
          Get your free quote
        </Link>
      </div>
    </section>
  )
}
