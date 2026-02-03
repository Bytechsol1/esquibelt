import React, { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'Menu', id: 'menu' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'AI Waiter', id: 'ai-waiter' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <nav className="bg-brand-dark text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('hero')}>
            <span className="text-2xl font-serif font-bold text-brand-light tracking-wider">
              Esquibel Taco
            </span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
             {/* Quick Info Header */}
            <div className="flex flex-col text-xs text-gray-300 items-end mr-4 border-r border-gray-600 pr-6">
               <div className="flex items-center gap-1">
                 <Phone size={12} /> (907) 522-3385
               </div>
               <div className="flex items-center gap-1">
                 <MapPin size={12} /> Anchorage, AK
               </div>
            </div>

            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className="hover:text-brand-orange transition-colors font-medium"
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => handleNavClick('menu')}
              className="bg-brand-orange text-white px-5 py-2 rounded-full font-bold hover:bg-red-600 transition shadow-md"
            >
              Order Now
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-dark pb-4 px-4">
          <div className="flex flex-col space-y-3">
             {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className="text-left py-2 border-b border-gray-700 text-gray-200 hover:text-brand-orange"
              >
                {link.name}
              </button>
            ))}
             <button 
              onClick={() => handleNavClick('menu')}
              className="bg-brand-orange text-white py-3 rounded-lg font-bold text-center mt-2"
            >
              Order Online
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;