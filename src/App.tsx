import { useState } from 'react';
import { Menu, X, ArrowRight, Zap, Droplets, Award } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Products from './components/Products';
import Benefits from './components/Benefits';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <Hero />
      <Mission />
      <Products />
      <Benefits />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
