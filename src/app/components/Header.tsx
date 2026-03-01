import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-white">AFRICA <span className="text-yellow-500">GYM</span></span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-white hover:text-yellow-500 transition">Home</a>
            <a href="#services" className="text-white hover:text-yellow-500 transition">Services</a>
            <a href="#trainers" className="text-white hover:text-yellow-500 transition">Trainers</a>
            <a href="#pricing" className="text-white hover:text-yellow-500 transition">Pricing</a>
            <a href="#testimonials" className="text-white hover:text-yellow-500 transition">Testimonials</a>
          </nav>

          <div className="hidden md:block">
            <button className="bg-yellow-500 text-black px-6 py-2 rounded-full hover:bg-yellow-600 transition font-bold">
              Join Now
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-4">
            <a href="#home" className="block text-white hover:text-yellow-500 transition">Home</a>
            <a href="#services" className="block text-white hover:text-yellow-500 transition">Services</a>
            <a href="#trainers" className="block text-white hover:text-yellow-500 transition">Trainers</a>
            <a href="#pricing" className="block text-white hover:text-yellow-500 transition">Pricing</a>
            <a href="#testimonials" className="block text-white hover:text-yellow-500 transition">Testimonials</a>
            <button className="w-full bg-yellow-500 text-black px-6 py-2 rounded-full hover:bg-yellow-600 transition font-bold">
              Join Now
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}