import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  Tag, 
  ArrowRight, 
  ShoppingBag, 
  CheckCircle,
  Bike
} from 'lucide-react';
import { coupons } from '../data/menuData';

export const CartDrawer = ({ 
  isOpen, 
  onClose, 
  cart, 
  onUpdateQuantity, 
  onRemoveItem, 
  onPlaceOrder,
  appliedCoupon,
  setAppliedCoupon 
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  // Calculate Cart Subtotal
  const subtotal = cart.reduce((acc, item) => acc + (item.finalPrice * item.quantity), 0);

  // Calculate Coupon Discount
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.code === 'DOM50') {
      discount = Math.min(subtotal * 0.5, appliedCoupon.maxDiscount);
    } else if (appliedCoupon.code === 'CHEESEBURST') {
      discount = Math.min(139, subtotal);
    } else if (appliedCoupon.code === 'EVERYDAY200') {
      discount = subtotal >= 600 ? 200 : 0;
    } else if (appliedCoupon.code === 'FREEDESSERT') {
      discount = 109;
    }
  }

  const deliveryFee = subtotal >= 300 || subtotal === 0 ? 0 : 35;
  const gstTax = Math.round((subtotal - discount) * 0.05);
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee + gstTax);

  const handleApplyCoupon = (codeToApply = couponInput) => {
    setCouponError('');
    const codeUpper = codeToApply.trim().toUpperCase();
    const found = coupons.find(c => c.code === codeUpper);

    if (!found) {
      setCouponError('Invalid coupon code. Try DOM50, CHEESEBURST, or EVERYDAY200.');
      return;
    }

    if (subtotal < found.minOrder) {
      setCouponError(`Minimum order value of ₹${found.minOrder} required for ${found.code}.`);
      return;
    }

    setAppliedCoupon(found);
    setCouponInput('');
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    // Trigger celebratory confetti burst!
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    const newOrder = {
      id: 'DOM-' + Math.floor(10000 + Math.random() * 90000),
      items: [...cart],
      totalAmount: grandTotal,
      status: 'Order Placed & Confirmed',
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      eta: 28
    };

    onPlaceOrder(newOrder);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end animate-fade-in">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-right border-l border-slate-200">
        {/* Header */}
        <div className="bg-dominos-blue text-white px-5 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-dominos-yellow" />
            <h2 className="font-extrabold text-base tracking-tight">Your Domino's Pizza Basket</h2>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-blue-800 rounded-lg transition text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
          {cart.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 mb-1">Your cart is currently empty</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto mb-6">
                Explore our hot cheesy pizzas, garlic breads, choco lava cakes, and add them to your basket!
              </p>
              <button onClick={onClose} className="btn-dominos-primary text-xs">
                Explore Menu
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm flex gap-3 items-center justify-between"
              >
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0" 
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className={`diet-badge ${item.dietary === 'Veg' ? 'veg' : 'nonveg'}`} />
                    <h4 className="font-extrabold text-sm text-slate-900 truncate">{item.name}</h4>
                  </div>

                  <p className="text-[11px] text-slate-500 truncate">
                    {item.size ? `${item.size} • ` : ''}{item.crust || 'Standard'}
                  </p>

                  <span className="font-black text-xs text-dominos-blue">
                    ₹{item.finalPrice * item.quantity}
                  </span>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl shrink-0">
                  <button 
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="p-1 text-slate-600 hover:bg-white rounded transition"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>

                  <span className="font-extrabold text-xs text-slate-900 w-4 text-center">
                    {item.quantity}
                  </span>

                  <button 
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="p-1 text-slate-600 hover:bg-white rounded transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Bill Breakdown */}
        {cart.length > 0 && (
          <div className="bg-white p-5 border-t border-slate-200 space-y-4">
            {/* Coupon Applicator */}
            <div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter Coupon (e.g. DOM50)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 bg-slate-100 text-slate-900 text-xs font-bold px-3 py-2 rounded-xl outline-none border border-slate-200 uppercase"
                />
                <button
                  onClick={() => handleApplyCoupon()}
                  className="btn-dominos-secondary text-xs py-2 px-4 rounded-xl"
                >
                  Apply
                </button>
              </div>

              {couponError && (
                <p className="text-[11px] font-bold text-dominos-red mt-1">{couponError}</p>
              )}

              {appliedCoupon && (
                <div className="mt-2 bg-emerald-50 border border-emerald-200 text-emerald-800 p-2 rounded-xl text-xs font-bold flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    Coupon <strong>{appliedCoupon.code}</strong> Applied (-₹{Math.round(discount)})
                  </span>
                  <button 
                    onClick={() => setAppliedCoupon(null)}
                    className="text-emerald-900 underline text-[10px]"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">₹{subtotal}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Coupon Discount</span>
                  <span>-₹{Math.round(discount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="font-semibold text-slate-900">
                  {deliveryFee === 0 ? <strong className="text-emerald-600 uppercase">FREE</strong> : `₹${deliveryFee}`}
                </span>
              </div>

              <div className="flex justify-between">
                <span>GST & Food Taxes (5%)</span>
                <span className="font-semibold text-slate-900">₹{gstTax}</span>
              </div>

              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>Grand Total</span>
                <span className="text-dominos-blue">₹{grandTotal}</span>
              </div>
            </div>

            {/* Checkout Trigger */}
            <button
              onClick={handleCheckout}
              className="w-full btn-dominos-primary py-3 rounded-xl text-sm font-bold shadow-xl flex items-center justify-center gap-2"
            >
              <span>Place Domino's Order • ₹{grandTotal}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
