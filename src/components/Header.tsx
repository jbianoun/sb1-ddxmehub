import { Menu, X, ShoppingCart, LogIn } from 'lucide-react';
import { Dispatch, SetStateAction } from 'react';

interface HeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: Dispatch<SetStateAction<boolean>>;
}

export default function Header({ mobileMenuOpen, setMobileMenuOpen }: HeaderProps) {
  return (
    <header className="fixed w-full top-0 z-50 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Thrive
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#shop" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">Shop</a>
            <a href="#about" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">About</a>
            <a href="#contact" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <ShoppingCart className="w-5 h-5 text-slate-700" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
              <LogIn className="w-4 h-4" />
              <span className="font-medium">Login</span>
            </button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-slate-700" />
            ) : (
              <Menu className="w-6 h-6 text-slate-700" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-slate-100">
            <nav className="flex flex-col gap-3 pt-4">
              <a href="#shop" className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">Shop</a>
              <a href="#about" className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">About</a>
              <a href="#contact" className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">Contact</a>
              <button className="w-full mx-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Login
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
