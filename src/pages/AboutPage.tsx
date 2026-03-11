export function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">About Summit Home Services</h1>
        <p className="text-lg text-gray-600 mb-6">
          We’ve been serving our community for over a decade, helping homeowners with reliable,
          professional service they can trust.
        </p>
        <p className="text-gray-600 mb-6">
          Our team is licensed, insured, and committed to clear communication and fair pricing.
          We show up on time, do the job right, and leave your property clean.
        </p>
        <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">Our values</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>Honesty and transparency in every quote</li>
          <li>Quality workmanship and attention to detail</li>
          <li>Respect for your home and your time</li>
        </ul>
      </div>
    </div>
  )
}
