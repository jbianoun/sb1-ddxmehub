import { ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Thrive Elite',
    tagline: 'Maximum Performance',
    price: '$28',
    image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'from-blue-600 to-blue-400',
    description: 'Enhanced electrolyte formula with BCAAs for intense training'
  },
  {
    id: 2,
    name: 'Thrive Endurance',
    tagline: 'Long Distance',
    price: '$26',
    image: 'https://images.pexels.com/photos/6670223/pexels-photo-6670223.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'from-cyan-500 to-cyan-300',
    description: 'Carb-electrolyte blend designed for endurance athletes'
  },
  {
    id: 3,
    name: 'Thrive Recovery',
    tagline: 'Post-Workout Repair',
    price: '$27',
    image: 'https://images.pexels.com/photos/5632400/pexels-photo-5632400.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'from-orange-500 to-orange-300',
    description: 'Protein-enhanced formula for faster muscle recovery'
  }
];

export default function Products() {
  return (
    <section id="shop" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Products</span>
          </h2>
          <p className="text-xl text-slate-600">Choose the formula that matches your performance goals</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-400 transition-all duration-300 hover:shadow-xl"
            >
              <div className={`h-64 bg-gradient-to-br ${product.color} relative overflow-hidden flex items-center justify-center`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm font-semibold text-blue-600 mb-1">{product.tagline}</p>
                  <h3 className="text-2xl font-bold text-slate-900">{product.name}</h3>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {product.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-2xl font-bold text-slate-900">{product.price}</span>
                  <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-2 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-110">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
