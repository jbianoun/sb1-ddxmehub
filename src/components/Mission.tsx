export default function Mission() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 flex items-center justify-center order-last md:order-first">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-3xl blur-3xl"></div>
            <img
              src="https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
              alt="Athletes training"
              className="relative w-full h-96 object-cover rounded-2xl shadow-xl"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Our <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Mission</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              To empower athletes to reach their peak potential through science-backed hydration. We believe optimal performance starts with proper hydration, which is why we've engineered every formula with precision and care.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Scientifically Formulated</h3>
                  <p className="text-slate-600">Developed with sports nutritionists and elite athletes</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Premium Ingredients</h3>
                  <p className="text-slate-600">No artificial sweeteners, colors, or preservatives</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Performance Proven</h3>
                  <p className="text-slate-600">Trusted by professional athletes and teams worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
