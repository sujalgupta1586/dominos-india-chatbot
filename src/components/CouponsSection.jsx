import React from 'react';
import { coupons } from '../data/menuData';
import { Tag, Sparkles, Check } from 'lucide-react';

export const CouponsSection = ({ onApplyCoupon }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-dominos-blue to-blue-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        {/* Background Decorative Circles */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute right-1/3 -top-10 w-40 h-40 bg-dominos-red/20 rounded-full blur-xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
          <div>
            <span className="bg-dominos-red text-white text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider inline-flex items-center gap-1 mb-2">
              <Sparkles className="w-3.5 h-3.5" /> DOMINO'S INDIA PROMOS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Exclusive Pizza Savings & Combo Offers
            </h2>
            <p className="text-blue-200 text-xs sm:text-sm mt-1 max-w-xl">
              Apply these coupon codes directly to your cart or ask the AI Chatbot to auto-apply them for max discounts!
            </p>
          </div>
        </div>

        {/* Coupons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coupons.map((coupon, idx) => (
            <div 
              key={idx}
              className="bg-white text-slate-900 rounded-2xl p-4 shadow-md border border-white/20 flex flex-col justify-between group hover:scale-[1.02] transition-transform"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="bg-amber-100 text-amber-900 font-extrabold text-[10px] px-2 py-0.5 rounded-full">
                    {coupon.tag}
                  </span>
                  <Tag className="w-4 h-4 text-dominos-red" />
                </div>

                <h3 className="font-black text-xl text-dominos-blue tracking-tight">{coupon.code}</h3>
                <span className="font-extrabold text-sm text-slate-900 block mb-1">{coupon.discount}</span>
                <p className="text-xs text-slate-500 line-clamp-2 mb-3">{coupon.desc}</p>
              </div>

              <button
                onClick={() => onApplyCoupon(coupon)}
                className="w-full btn-dominos-primary text-xs py-2 rounded-xl"
              >
                Apply Coupon
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
