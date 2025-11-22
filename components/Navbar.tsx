
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-rift-900/90 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-700 rounded-lg transform rotate-45 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <div className="w-6 h-6 bg-rift-900 transform -rotate-45" />
          </div>
          <span className="text-2xl font-bold text-white tracking-widest ml-2 font-serif">
            RIFT<span className="text-amber-500">BOUND</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-sans text-sm tracking-wide uppercase text-gray-300">
          <a href="#cards" className="hover:text-amber-400 transition-colors font-bold">Thẻ Bài</a>
          <a href="#features" className="hover:text-amber-400 transition-colors font-bold">Tính Năng</a>
          <button className="bg-amber-600 hover:bg-amber-500 text-black font-extrabold py-2 px-6 rounded clip-path-polygon transition-transform active:scale-95 uppercase tracking-wider">
            Chơi Ngay
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-rift-900 border-b border-white/10 p-6 flex flex-col gap-4 text-center font-bold">
          <a href="#cards" className="text-gray-300 hover:text-white" onClick={() => setIsOpen(false)}>Thẻ Bài</a>
          <a href="#features" className="text-gray-300 hover:text-white" onClick={() => setIsOpen(false)}>Tính Năng</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;