import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 border-b border-gray-700 pb-12">
            
            <div className="space-y-4">
                <h3 className="text-2xl font-serif font-bold text-brand-light">Esquibel Taco</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                    A culinary fusion destination in Anchorage, bringing the best of Mexican spice and Italian comfort to your table.
                </p>
            </div>

            <div className="space-y-4">
                <h4 className="font-bold text-lg">Quick Links</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-brand-orange transition">Home</a></li>
                    <li><a href="#menu" className="hover:text-brand-orange transition">Menu</a></li>
                    <li><a href="#reviews" className="hover:text-brand-orange transition">Reviews</a></li>
                    <li><a href="#contact" className="hover:text-brand-orange transition">Contact</a></li>
                </ul>
            </div>

            <div className="space-y-4">
                <h4 className="font-bold text-lg">Connect With Us</h4>
                <div className="flex space-x-4">
                    <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-orange transition-colors">
                        <Facebook size={20} />
                    </a>
                    <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-orange transition-colors">
                        <Instagram size={20} />
                    </a>
                    <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-orange transition-colors">
                        <Twitter size={20} />
                    </a>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                    Website: http://esquibeltaco.localsearch.com
                </p>
            </div>
        </div>

        <div className="text-center text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} Esquibel Taco. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;