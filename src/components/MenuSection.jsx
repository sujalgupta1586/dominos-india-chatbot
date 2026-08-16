import React, { useState, useMemo } from 'react';
import { 
  allMenuItems, 
  crustOptions 
} from '../data/menuData';
import { 
  Sparkles, 
  Flame, 
  SlidersHorizontal, 
  Plus, 
  Check, 
  Wrench, 
  Info,
  ChevronDown
} from 'lucide-react';

export const MenuSection = ({ 
  searchQuery, 
  onAddToCart, 
  onOpenCustomBuilder, 
  onSelectCategory, 
  activeCategory,
  setActiveCategory 
}) => {
  const [dietaryFilter, setDietaryFilter] = useState('ALL'); // ALL, Veg, Non-Veg
  const [maxPrice, setMaxPrice] = useState(900);
  const [selectedSizes, setSelectedSizes] = useState({}); // itemId -> size ('Regular' | 'Medium' | 'Large')
  const [selectedCrusts, setSelectedCrusts] = useState({}); // itemId -> crust

  // Filter menu items dynamically
  const filteredItems = useMemo(() => {
    return allMenuItems.filter(item => {
      // 1. Category Filter
      if (activeCategory === 'veg' && item.category !== 'veg') return false;
      if (activeCategory === 'nonveg' && item.category !== 'nonveg') return false;
      if (activeCategory === 'mania' && item.category !== 'mania') return false;
      if (activeCategory === 'sides' && item.category !== 'sides') return false;
      if (activeCategory === 'desserts' && item.category !== 'desserts') return false;

      // 2. Dietary Filter
      if (dietaryFilter === 'VEG' && item.dietary !== 'Veg') return false;
      if (dietaryFilter === 'NON_VEG' && item.dietary !== 'Non-Veg') return false;

      // 3. Price Filter
      if (item.defaultPrice > maxPrice) return false;

      // 4. Text Search
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesToppings = item.toppings && item.toppings.some(t => t.toLowerCase().includes(query));
        if (!matchesName && !matchesDesc && !matchesToppings) return false;
      }

      return true;
    });
  }, [activeCategory, dietaryFilter, maxPrice, searchQuery]);

  const handleSizeChange = (itemId, size) => {
    setSelectedSizes(prev => ({ ...prev, [itemId]: size }));
  };

  const handleCrustChange = (itemId, crust) => {
    setSelectedCrusts(prev => ({ ...prev, [itemId]: crust }));
  };

  const getItemPrice = (item) => {
    const size = selectedSizes[item.id] || (item.prices.Medium ? 'Medium' : Object.keys(item.prices)[0]);
    const basePrice = item.prices[size] || item.defaultPrice;
    
    // Add Crust upgrade fee if Cheese Burst or Wheat Thin selected
    const crustName = selectedCrusts[item.id] || item.defaultCrust;
    const crustObj = crustOptions.find(c => c.name === crustName);
    const extraCrustCost = (crustObj && crustObj.extraCost[size]) || 0;

    return basePrice + extraCrustCost;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none mb-6">
        {[
          { id: 'all', name: 'All Menu Items', icon: Sparkles },
          { id: 'veg', name: 'Veg Pizzas', icon: Sparkles, color: 'text-emerald-600' },
          { id: 'nonveg', name: 'Non-Veg Pizzas', icon: Flame, color: 'text-rose-600' },
          { id: 'mania', name: 'Pizza Mania (₹49+)', icon: Flame, color: 'text-amber-500' },
          { id: 'sides', name: 'Sides & Pastas', icon: Sparkles },
          { id: 'desserts', name: 'Desserts & Drinks', icon: Sparkles }
        ].map(cat => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition flex items-center gap-2 shadow-sm ${
                isActive 
                  ? 'bg-dominos-blue text-white shadow-md ring-2 ring-blue-400/50 scale-105' 
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${cat.color || ''}`} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-8 flex flex-wrap items-center justify-between gap-4">
        {/* Dietary Filters */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Dietary:
          </span>
          {['ALL', 'VEG', 'NON_VEG'].map(type => (
            <button
              key={type}
              onClick={() => setDietaryFilter(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                dietaryFilter === type 
                  ? type === 'VEG' 
                    ? 'bg-emerald-600 text-white' 
                    : type === 'NON_VEG' 
                      ? 'bg-rose-600 text-white' 
                      : 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {type === 'ALL' ? 'All Items' : type === 'VEG' ? '🥦 100% Veg' : '🍗 Non-Veg'}
            </button>
          ))}
        </div>

        {/* Max Price Slider */}
        <div className="flex items-center gap-3 min-w-[200px]">
          <span className="text-xs font-bold text-slate-500">Max Price:</span>
          <input
            type="range"
            min="50"
            max="900"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-28 accent-dominos-red cursor-pointer"
          />
          <span className="text-xs font-extrabold text-dominos-blue bg-blue-50 px-2 py-1 rounded border border-blue-100">
            ₹{maxPrice}
          </span>
        </div>

        {/* Builder Quick Shortcut */}
        <button
          onClick={() => onOpenCustomBuilder(null)}
          className="bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition ml-auto"
        >
          <Wrench className="w-3.5 h-3.5 text-amber-600" />
          <span>Custom Pizza Builder</span>
        </button>
      </div>

      {/* Item Grid Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <span>Showing {filteredItems.length} Domino's Specialties</span>
        </h2>
        {searchQuery && (
          <span className="text-xs text-slate-500 font-medium">
            Search results for "{searchQuery}"
          </span>
        )}
      </div>

      {/* Menu Item Cards */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-1">No matching items found</h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto mb-4">
            Try adjusting your search criteria or price slider to explore more Domino's pizzas and sides.
          </p>
          <button 
            onClick={() => { setDietaryFilter('ALL'); setMaxPrice(900); setActiveCategory('all'); }}
            className="btn-dominos-secondary text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map(item => {
            const currentSize = selectedSizes[item.id] || (item.prices.Medium ? 'Medium' : Object.keys(item.prices)[0]);
            const currentCrust = selectedCrusts[item.id] || item.defaultCrust;
            const finalPrice = getItemPrice(item);
            const isPizza = item.category === 'veg' || item.category === 'nonveg';

            return (
              <div 
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group relative"
              >
                {/* Product Image & Badges */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className={`diet-badge ${item.dietary === 'Veg' ? 'veg' : 'nonveg'}`} />
                    <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                      {item.dietary}
                    </span>
                  </div>

                  {item.spicyLevel && item.spicyLevel !== 'Mild' && item.spicyLevel !== 'Sweet' && (
                    <span className="absolute top-3 right-3 bg-amber-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                      <Flame className="w-3 h-3 fill-current" /> {item.spicyLevel}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-extrabold text-base text-slate-900 leading-snug group-hover:text-dominos-blue transition">
                        {item.name}
                      </h3>
                      <span className="font-black text-base text-slate-900">
                        ₹{finalPrice}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                      {item.description}
                    </p>

                    {/* Size Selector for Pizzas */}
                    {isPizza && (
                      <div className="mb-3">
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">SELECT SIZE:</label>
                        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-lg">
                          {['Regular', 'Medium', 'Large'].map(size => (
                            <button
                              key={size}
                              onClick={() => handleSizeChange(item.id, size)}
                              className={`py-1 text-[11px] font-bold rounded transition ${
                                currentSize === size 
                                  ? 'bg-dominos-blue text-white shadow' 
                                  : 'text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              {size[0]} (₹{item.prices[size]})
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Crust Selector for Medium/Large Pizzas */}
                    {isPizza && currentSize !== 'Regular' && (
                      <div className="mb-3">
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">CRUST OPTION:</label>
                        <select
                          value={currentCrust}
                          onChange={(e) => handleCrustChange(item.id, e.target.value)}
                          className="w-full bg-slate-50 text-slate-800 text-xs font-semibold p-1.5 rounded-lg border border-slate-200 outline-none"
                        >
                          {crustOptions.map(c => (
                            <option key={c.id} value={c.name}>
                              {c.name} {c.extraCost[currentSize] > 0 ? `(+₹${c.extraCost[currentSize]})` : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                    {isPizza && (
                      <button
                        onClick={() => onOpenCustomBuilder({ ...item, selectedSize: currentSize, selectedCrust: currentCrust })}
                        className="p-2 text-dominos-blue hover:bg-blue-50 border border-blue-200 rounded-lg transition"
                        title="Customize Crust & Toppings"
                      >
                        <Wrench className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      onClick={() => onAddToCart({
                        ...item,
                        size: currentSize,
                        crust: currentCrust,
                        finalPrice
                      })}
                      className="flex-1 btn-dominos-primary text-xs py-2 rounded-xl shadow-md"
                    >
                      <Plus className="w-4 h-4" /> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
