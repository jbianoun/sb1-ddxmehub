import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                Fuel Your <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Performance</span>
              </h1>
              <p className="text-xl text-slate-300">
                Engineered hydration for athletes who demand peak performance. Electrolytes, vitamins, and zero compromise.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105">
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-400/10 transition-colors">
                Learn More
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4">
              <div>
                <p className="text-2xl font-bold text-cyan-400">100%</p>
                <p className="text-sm text-slate-400">Natural Ingredients</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyan-400">10+</p>
                <p className="text-sm text-slate-400">Flavor Varieties</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-cyan-400">500k+</p>
                <p className="text-sm text-slate-400">Active Athletes</p>
              </div>
            </div>
          </div>

          <div className="relative h-96 md:h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-3xl blur-3xl"></div>
            <div className="relative w-48 h-96 bg-gradient-to-br from-cyan-300 to-blue-500 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2">💧</div>
                <p className="text-white font-bold text-lg">Thrive</p>
                <p className="text-cyan-100 text-sm">Elite Hydration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
