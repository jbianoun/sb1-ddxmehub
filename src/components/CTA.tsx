export default function CTA() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-xl bg-blue-50 border border-blue-100">
            <p className="text-4xl font-bold text-blue-600 mb-2">Free Shipping</p>
            <p className="text-slate-600">On orders over $50</p>
          </div>
          <div className="text-center p-6 rounded-xl bg-cyan-50 border border-cyan-100">
            <p className="text-4xl font-bold text-cyan-600 mb-2">30-Day</p>
            <p className="text-slate-600">Money-back guarantee</p>
          </div>
          <div className="text-center p-6 rounded-xl bg-blue-50 border border-blue-100">
            <p className="text-4xl font-bold text-blue-600 mb-2">24/7</p>
            <p className="text-slate-600">Customer support</p>
          </div>
        </div>

        <div className="mt-16 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Ready to <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">elevate your performance?</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Join thousands of athletes who trust Thrive for their hydration needs. Available nationwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105">
              Get Special Offer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
