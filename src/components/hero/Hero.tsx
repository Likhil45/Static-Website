import { Link } from 'react-router-dom'

export function Hero() {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 text-center max-w-4xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight">
          Trusted home services. One free quote.
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Get your free, no-obligation quote in under a minute. We respond within 24 hours.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact" className="btn-primary text-lg px-8 py-4 inline-flex justify-center">
            Get your free quote
          </Link>
          <Link to="/#testimonials" className="btn-secondary text-lg px-8 py-4 inline-flex justify-center">
            See what others say
          </Link>
        </div>
      </div>
    </section>
  )
}
