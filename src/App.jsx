import React, { useState } from 'react';
import { Header } from './components/Header';
import { MenuSection } from './components/MenuSection';
import { ChatbotWidget } from './components/ChatbotWidget';
import { CustomPizzaBuilder } from './components/CustomPizzaBuilder';
import { CartDrawer } from './components/CartDrawer';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { CouponsSection } from './components/CouponsSection';
import { storeLocations } from './data/menuData';
import { MessageSquare, ShoppingBag, Sparkles, Bike } from 'lucide-react';

export function App() {
  const [selectedStore, setSelectedStore] = useState(storeLocations[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [isChatOpen, setIsChatOpen] = useState(true); // Open by default for instant wow factor!
  const [isCustomBuilderOpen, setIsCustomBuilderOpen] = useState(false);
  const [itemToCustomize, setItemToCustomize] = useState(null);

  const [activeOrder, setActiveOrder] = useState(null);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);

  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Cart operations
  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existingIdx = prevCart.findIndex(
        i => i.id === product.id && i.size === product.size && i.crust === product.crust
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      setCart(cart.filter(item => item.id !== itemId));
    } else {
      setCart(cart.map(item => item.id === itemId ? { ...item, quantity: newQty } : item));
    }
  };

  const handleRemoveItem = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const handleOpenCustomBuilder = (item = null) => {
    setItemToCustomize(item);
    setIsCustomBuilderOpen(true);
  };

  const handlePlaceOrder = (newOrder) => {
    setActiveOrder(newOrder);
    setCart([]);
    setIsCartOpen(false);
    setIsTrackerOpen(true);
  };

  const handleApplyCouponFromChat = (couponCode) => {
    const couponObj = typeof couponCode === 'object' ? couponCode : { code: couponCode, discount: 'Applied via Chat', maxDiscount: 100, minOrder: 0 };
    setAppliedCoupon(couponObj);
    setIsCartOpen(true);
  };

  const totalCartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-dominos-bg">
      {/* Top Navigation */}
      <Header
        selectedStore={selectedStore}
        setSelectedStore={setSelectedStore}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={totalCartItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onToggleChat={() => setIsChatOpen(!isChatOpen)}
        activeOrder={activeOrder}
        onOpenCoupons={() => {
          const el = document.getElementById('coupons-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {/* Promotional Offers Banner Section */}
        <div id="coupons-section">
          <CouponsSection onApplyCoupon={handleApplyCouponFromChat} />
        </div>

        {/* Dynamic Menu & Category Section */}
        <MenuSection
          searchQuery={searchQuery}
          onAddToCart={handleAddToCart}
          onOpenCustomBuilder={handleOpenCustomBuilder}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />
      </main>

      {/* Floating Chatbot Launch Pill (When Chat is Minimized) */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-dominos-red to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-extrabold text-sm px-5 py-3.5 rounded-full shadow-2xl flex items-center gap-3 animate-pulse-glow transition transform hover:scale-105"
        >
          <MessageSquare className="w-5 h-5 text-white" />
          <span>Ask Domino's AI Assistant</span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
        </button>
      )}

      {/* Interactive Chatbot Widget Component */}
      <ChatbotWidget
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onAddToCart={handleAddToCart}
        onOpenCustomBuilder={() => handleOpenCustomBuilder(null)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        activeOrder={activeOrder}
        onApplyCoupon={handleApplyCouponFromChat}
      />

      {/* Custom Pizza Builder Modal */}
      {isCustomBuilderOpen && (
        <CustomPizzaBuilder
          itemToCustomize={itemToCustomize}
          onClose={() => setIsCustomBuilderOpen(false)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        appliedCoupon={appliedCoupon}
        setAppliedCoupon={setAppliedCoupon}
      />

      {/* Order Tracker Modal */}
      {isTrackerOpen && (
        <OrderTrackerModal
          activeOrder={activeOrder}
          onClose={() => setIsTrackerOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 px-4 border-t border-slate-800 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-dominos-red rounded-md flex items-center justify-center text-white font-extrabold text-xs">D</div>
            <span className="font-bold text-white text-sm">Domino's India AI Chatbot Project</span>
          </div>
          <p>© 2026 Academic Project • Domino's India Menu Catalog (57+ Items) & Hybrid NLP Engine</p>
          <div className="flex items-center gap-4 text-slate-300">
            <span>30-Minute Guarantee</span>
            <span>•</span>
            <span>Voice Command API</span>
            <span>•</span>
            <span>Live Pizza Tracker</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
