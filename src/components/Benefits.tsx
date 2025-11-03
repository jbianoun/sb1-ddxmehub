import { Zap, Droplets, Award, Heart } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: 'Instant Energy',
    description: 'Fast-absorbing carbs and electrolytes for immediate performance boost'
  },
  {
    icon: Droplets,
    title: 'Optimal Hydration',
    description: 'Perfect electrolyte balance for superior fluid absorption'
  },
  {
    icon: Award,
    title: 'Competition Ready',
    description: 'Trusted by professional athletes and sports teams'
  },
  {
    icon: Heart,
    title: 'Health First',
    description: 'Zero artificial additives, 100% clean ingredients'
  }
];

export default function Benefits() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Athletes Choose <span className="bg-gradient-to-r from-cyan-400 to-blue-300 bg-clip-text text-transparent">Thrive</span>
          </h2>
          <p className="text-xl text-slate-300">Superior formulation, superior results</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group p-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl hover:border-cyan-400/50 transition-all duration-300 hover:bg-white/15"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Join 500,000+ Active Athletes</h3>
          <p className="text-lg text-cyan-100 mb-6">
            Experience the difference elite hydration makes in your performance
          </p>
          <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-slate-100 transition-colors transform hover:scale-105">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
}
