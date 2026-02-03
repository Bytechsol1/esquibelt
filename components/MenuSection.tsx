import React, { useState } from 'react';
import { MenuItem } from '../types';

const MOCK_MENU: MenuItem[] = [
  // Mexican
  {
    id: 'm1',
    name: 'Carne Asada Tacos',
    description: 'Marinated skirt steak, onions, cilantro, and fresh lime on corn tortillas.',
    price: '$14.95',
    category: 'Mexican',
    imageUrl: 'https://picsum.photos/id/292/400/300'
  },
  {
    id: 'm2',
    name: 'Esquibel Enchiladas',
    description: 'Three cheese enchiladas topped with our signature red sauce and sour cream.',
    price: '$16.50',
    category: 'Mexican',
    imageUrl: 'https://picsum.photos/id/493/400/300'
  },
  {
    id: 'm3',
    name: 'Baja Fish Tacos',
    description: 'Beer-battered cod, cabbage slaw, chipotle aioli, and mango salsa.',
    price: '$15.95',
    category: 'Mexican',
    imageUrl: 'https://picsum.photos/id/42/400/300'
  },
  // Italian
  {
    id: 'i1',
    name: 'Classic Lasagna',
    description: 'Layers of pasta, rich meat sauce, ricotta, mozzarella, and parmesan cheese.',
    price: '$18.95',
    category: 'Italian',
    imageUrl: 'https://picsum.photos/id/674/400/300'
  },
  {
    id: 'i2',
    name: 'Fettuccine Alfredo',
    description: 'Creamy parmesan sauce over fresh fettuccine pasta. Add chicken +$4.',
    price: '$16.00',
    category: 'Italian',
    imageUrl: 'https://picsum.photos/id/225/400/300'
  },
  {
    id: 'i3',
    name: 'Margherita Pizza',
    description: 'Fresh basil, fresh mozzarella, and tomato sauce on a thin crust.',
    price: '$15.00',
    category: 'Italian',
    imageUrl: 'https://picsum.photos/id/312/400/300'
  },
  // Fusion
  {
    id: 'f1',
    name: 'The "Esquibel" Pizza',
    description: 'Taco meat, cheddar, lettuce, tomato, and crushed tortilla chips on a pizza crust.',
    price: '$19.00',
    category: 'Fusion',
    imageUrl: 'https://picsum.photos/id/835/400/300'
  },
  {
    id: 'f2',
    name: 'Chorizo Carbonara',
    description: 'Spicy chorizo sausage tossed in a traditional egg and parmesan sauce.',
    price: '$18.50',
    category: 'Fusion',
    imageUrl: 'https://picsum.photos/id/102/400/300'
  }
];

const MenuSection: React.FC<{ items?: MenuItem[] }> = ({ items }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Mexican' | 'Italian' | 'Fusion'>('All');
  const [notification, setNotification] = useState<string | null>(null);

  // Use provided items or fallback to MOCK_MENU (Dummy/Demi menu)
  const menuItems = items && items.length > 0 ? items : MOCK_MENU;

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const handleOrder = (itemName: string) => {
    setNotification(`Added ${itemName} to order!`);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <section id="menu" className="py-20 bg-stone-50 relative">
      {notification && (
        <div className="fixed top-24 right-4 bg-brand-green text-white px-6 py-3 rounded-lg shadow-xl z-50 animate-fade-in-up flex items-center gap-2">
            <span className="font-bold">✓</span> {notification}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-brand-dark mb-4">Our Menu</h2>
          <div className="w-24 h-1 bg-brand-orange mx-auto rounded"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore our diverse selection of authentic Mexican dishes, classic Italian favorites, and unique fusion creations.
          </p>
        </div>

        {/* Categories */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {['All', 'Mexican', 'Italian', 'Fusion'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-brand-dark text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-brand-dark">
                  {item.price}
                </div>
              </div>
              <div className="p-6">
                 <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                    <span className="text-xs font-bold text-brand-orange uppercase tracking-wide bg-orange-100 px-2 py-1 rounded">
                        {item.category}
                    </span>
                 </div>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <button 
                    onClick={() => handleOrder(item.name)}
                    className="w-full py-2 border-2 border-brand-dark text-brand-dark font-bold rounded hover:bg-brand-dark hover:text-white transition-colors"
                >
                  Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;