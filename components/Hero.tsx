import React from 'react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
  onNavigate: (sectionId: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick, onNavigate }) => {
  return (
    <div id="hero" className="relative h-[80vh] flex items-center justify-center bg-gray-900 overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 opacity-40">
        <img
          src="https://picsum.photos/id/431/1920/1080"
          alt="Coffee and textures"
          className="w-full h-full object-cover"
        />
        {/* Fallback pattern if image is slow */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h2 className="text-brand-light font-bold tracking-widest uppercase mb-4 text-sm md:text-base animate-fade-in-up">
          Anchorage's Best Kept Secret
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white font-bold mb-6 drop-shadow-lg leading-tight">
          Where Mexico <br /> Meets Italy
        </h1>
        <p className="text-gray-200 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
          Experience the bold flavors of Esquibel Taco. From authentic street tacos to hearty Italian classics, we bring the world to your plate.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={onCtaClick}
            className="bg-brand-orange hover:bg-red-600 text-white font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-xl text-lg"
          >
            View Our Menu
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-transparent border-2 border-white hover:bg-white hover:text-brand-dark text-white font-bold py-4 px-10 rounded-full transition-all text-lg"
          >
            Find Us
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <ChevronDown size={32} />
      </div>
    </div>
  );
};

export default Hero;