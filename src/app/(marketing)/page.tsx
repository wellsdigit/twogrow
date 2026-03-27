export default function MarketingPage() {
  return (
    <section className="space-y-6 py-12">
      <p className="text-sm uppercase tracking-wide text-gray-500">Marketing</p>
      <h1 className="text-4xl font-semibold text-gray-900">
        Welcome to WeLove
      </h1>
      <p className="max-w-2xl text-lg text-gray-600">
        A starter space for storytelling and product launches. Swap this section
        with your hero, feature highlights, and testimonials.
      </p>
      <div className="grid gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-medium text-gray-900">Why this scaffold</h2>
        <ul className="list-disc space-y-2 pl-5 text-gray-700">
          <li>Route groups keep marketing, auth, and app surfaces isolated.</li>
          <li>
            Shared primitives live in components/ui; domain pieces in services
            and lib.
          </li>
          <li>Styles use tokens and themes to stay consistent.</li>
        </ul>
      </div>
    </section>
  );
}
