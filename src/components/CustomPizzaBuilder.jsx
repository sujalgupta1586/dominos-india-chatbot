import React, { useState } from 'react';
import { crustOptions, toppingOptions } from '../data/menuData';
import { X, Check, Sparkles, Wrench, Flame, Plus, Minus } from 'lucide-react';

export const CustomPizzaBuilder = ({ itemToCustomize, onClose, onAddToCart }) => {
  const isVeg = !itemToCustomize || itemToCustomize.dietary !== 'Non-Veg';
  
  const [pizzaName, setPizzaName] = useState(itemToCustomize ? itemToCustomize.name : 'My Custom Domino\'s Creation');
  const [size, setSize] = useState(itemToCustomize?.selectedSize || 'Medium');
  const [crust, setCrust] = useState(itemToCustomize?.selectedCrust || 'New Hand Tossed');
  const [extraCheese, setExtraCheese] = useState(false);
  const [selectedToppings, setSelectedToppings] = useState(
    itemToCustomize?.toppings ? itemToCustomize.toppings.map(t => t.trim()) : []
  );

  const availableToppings = isVeg ? toppingOptions.veg : toppingOptions.nonveg;

  const toggleTopping = (toppingName) => {
    if (selectedToppings.includes(toppingName)) {
      setSelectedToppings(selectedToppings.filter(t => t !== toppingName));
    } else {
      setSelectedToppings([...selectedToppings, toppingName]);
    }
  };

  // Compute Base & Additional Price
  const basePrice = itemToCustomize ? (itemToCustomize.prices[size] || itemToCustomize.defaultPrice) : (size === 'Regular' ? 149 : size === 'Medium' ? 299 : 499);
  
  const crustObj = crustOptions.find(c => c.name === crust);
  const crustExtra = (crustObj && crustObj.extraCost[size]) || 0;
  
  const cheeseExtra = extraCheese ? 75 : 0;

  const toppingsExtra = selectedToppings.reduce((acc, tName) => {
    const found = availableToppings.find(t => t.name === tName);
    return acc + (found ? found.price : 45);
  }, 0);

  const totalCalculatedPrice = basePrice + crustExtra + cheeseExtra + toppingsExtra;

  const handleAddCustomPizzaToCart = () => {
    onAddToCart({
      id: 'custom_' + Date.now(),
      name: pizzaName,
      category: isVeg ? 'veg' : 'nonveg',
      dietary: isVeg ? 'Veg' : 'Non-Veg',
      description: `Customized with ${crust} Crust, ${selectedToppings.length} Toppings (${selectedToppings.join(', ')})`,
      size,
      crust,
      finalPrice: totalCalculatedPrice,
      toppings: selectedToppings,
      extraCheese,
      image: itemToCustomize?.image || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 my-8">
        {/* Header */}
        <div className="bg-dominos-blue text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-dominos-red flex items-center justify-center font-bold text-white shadow">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold flex items-center gap-2">
                Domino's Pizza Crafting Studio <Sparkles className="w-4 h-4 text-dominos-yellow" />
              </h2>
              <span className="text-xs text-blue-200 font-medium">Build & customize your dream pizza</span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-blue-800 rounded-xl transition">
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Builder Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Visual Canvas */}
          <div className="bg-gradient-to-b from-slate-100 to-amber-50/50 rounded-2xl p-6 text-center border border-amber-200/50">
            <div className="pizza-canvas mb-4">
              <div className="pizza-crust">
                <div className="pizza-sauce">
                  <div className="pizza-cheese">
                    {/* Render visual topping dots */}
                    {selectedToppings.map((t, idx) => {
                      const topPositions = [
                        { top: '25%', left: '30%', color: '#00875A' },
                        { top: '35%', left: '60%', color: '#D97706' },
                        { top: '65%', left: '25%', color: '#DC2626' },
                        { top: '60%', left: '65%', color: '#1E293B' },
                        { top: '45%', left: '45%', color: '#16A34A' },
                        { top: '75%', left: '45%', color: '#B45309' }
                      ];
                      const pos = topPositions[idx % topPositions.length];
                      return (
                        <div 
                          key={idx}
                          className="topping-dot w-6 h-6 rounded-full flex items-center justify-center font-bold text-[9px] text-white shadow"
                          style={{ top: pos.top, left: pos.left, backgroundColor: pos.color }}
                        >
                          {t[0]}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            <h3 className="font-extrabold text-slate-900 text-lg">{pizzaName}</h3>
            <p className="text-xs text-slate-500 font-medium">
              {size} Size • {crust} Crust • {selectedToppings.length} Extra Toppings
            </p>
          </div>

          {/* 1. Size Selection */}
          <div>
            <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block mb-2">
              1. Choose Size
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: 'Regular', desc: 'Serves 1 (4 Slices)' },
                { name: 'Medium', desc: 'Serves 2 (6 Slices)' },
                { name: 'Large', desc: 'Serves 4 (8 Slices)' }
              ].map(s => (
                <button
                  key={s.name}
                  onClick={() => setSize(s.name)}
                  className={`p-3 rounded-xl border text-left transition ${
                    size === s.name 
                      ? 'border-dominos-blue bg-blue-50/80 ring-2 ring-blue-500/20' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="font-extrabold text-sm text-slate-900 block">{s.name}</span>
                  <span className="text-[11px] text-slate-500">{s.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Crust Selection */}
          <div>
            <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block mb-2">
              2. Choose Base Crust
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {crustOptions.map(c => {
                const extraCost = c.extraCost[size] || 0;
                const isSelected = crust === c.name;
                return (
                  <button
                    key={c.id}
                    onClick={() => setCrust(c.name)}
                    className={`p-3 rounded-xl border text-left transition flex items-start justify-between gap-2 ${
                      isSelected 
                        ? 'border-dominos-blue bg-blue-50/80 ring-2 ring-blue-500/20' 
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <span className="font-extrabold text-sm text-slate-900 block">{c.name}</span>
                      <span className="text-[11px] text-slate-500">{c.desc}</span>
                    </div>
                    {extraCost > 0 ? (
                      <span className="text-xs font-bold text-dominos-red bg-red-50 px-2 py-0.5 rounded border border-red-100 shrink-0">
                        +₹{extraCost}
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded shrink-0">
                        Standard
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Cheese Upgrade */}
          <div className="bg-amber-50/60 rounded-xl p-4 border border-amber-200/60 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm text-amber-950 flex items-center gap-1.5">
                🧀 Extra Molten Mozzarella Cheese Layer
              </h4>
              <p className="text-xs text-amber-800">Double cheese layer baked straight inside (+₹75)</p>
            </div>
            <button
              onClick={() => setExtraCheese(!extraCheese)}
              className={`w-6 h-6 rounded-lg flex items-center justify-center transition border ${
                extraCheese ? 'bg-dominos-blue text-white border-dominos-blue' : 'bg-white border-slate-300'
              }`}
            >
              {extraCheese && <Check className="w-4 h-4" />}
            </button>
          </div>

          {/* 4. Gourmet Toppings */}
          <div>
            <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block mb-2">
              4. Add Gourmet Toppings ({isVeg ? 'Vegetarian' : 'Non-Vegetarian'})
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {availableToppings.map((topping, idx) => {
                const isChecked = selectedToppings.includes(topping.name);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleTopping(topping.name)}
                    className={`p-2.5 rounded-xl border text-left transition flex items-center justify-between text-xs font-bold ${
                      isChecked 
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm' 
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="truncate">{topping.name}</span>
                    <span className="text-[10px] text-slate-400 font-semibold ml-1">+₹{topping.price}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer with Price Summary & Add to Cart */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-500 font-medium block">Total Price:</span>
            <span className="text-2xl font-black text-slate-900">₹{totalCalculatedPrice}</span>
          </div>

          <button
            onClick={handleAddCustomPizzaToCart}
            className="btn-dominos-primary text-sm px-6 py-3 rounded-xl shadow-lg"
          >
            Add Custom Pizza to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
