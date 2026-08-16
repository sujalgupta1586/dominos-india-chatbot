import React from 'react';
import { ShoppingBag, MapPin, Search, Tag, Bike, Sparkles, MessageSquare } from 'lucide-react';
import { storeLocations } from '../data/menuData';

export const Header = ({ 
  selectedStore, 
  setSelectedStore, 
  searchQuery, 
  setSearchQuery, 
  cartCount, 
  onOpenCart, 
  onOpenTracker, 
  onToggleChat, 
  activeOrder,
  onOpenCoupons
}) => {
  return (
    <header className="sticky top-0 z-40 bg-dominos-blue text-white shadow-lg">
      {/* Top Domino's Guarantee Banner */}
      <div className="bg-dominos-blue-dark py-1.5 px-4 text-xs font-semibold flex items-center justify-between text-slate-200">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-dominos-red text-white text-[10px] uppercase font-bold px-1.5 py-0.5 rounded">30 MINS</span>
            <span>Hot & Fresh Pizza Delivery Guarantee or FREE!</span>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button onClick={onOpenCoupons} className="hover:text-dominos-yellow flex items-center gap-1 transition">
              <Tag className="w-3.5 h-3.5 text-dominos-yellow" /> Active Offers & Coupons
            </button>
            <span>|</span>
            <span>Customer Support: 1800-208-1234</span>
          </div>
        </div>
      </div>

      {/* Main Header Nav */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Domino's Brand Logo */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-10 h-10 bg-dominos-red rounded-lg flex items-center justify-center shadow-md transform group-hover:rotate-6 transition-transform">
              <span className="font-extrabold text-2xl tracking-tighter text-white">D</span>
            </div>
            <div>
              <h1 className="font-extrabold text-xl tracking-tight leading-none text-white flex items-center gap-1">
                Domino's <span className="text-dominos-red">Pizza</span>
              </h1>
              <span className="text-[11px] text-blue-200 font-medium tracking-wide">INDIA • SMART AI CHATBOT</span>
            </div>
          </div>

          {/* Store Location Selector Dropdown */}
          <div className="hidden lg:flex items-center gap-1.5 bg-blue-900/40 hover:bg-blue-900/60 px-3 py-1.5 rounded-lg border border-blue-400/30 text-xs transition">
            <MapPin className="w-4 h-4 text-dominos-red shrink-0" />
            <div className="flex flex-col">
              <span className="text-[10px] text-blue-200 leading-tight">Delivery Outlet</span>
              <select 
                value={selectedStore} 
                onChange={(e) => setSelectedStore(e.target.value)}
                className="bg-transparent text-white font-semibold text-xs border-none outline-none cursor-pointer pr-2"
              >
                {storeLocations.map((loc, idx) => (
                  <option key={idx} value={loc} className="text-slate-900">{loc}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="flex-1 max-w-md hidden sm:block relative">
          <input
            type="text"
            placeholder="Search pizza, pasta, choco lava cake..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white text-slate-900 text-sm font-medium pl-10 pr-4 py-2 rounded-full border-none outline-none shadow-inner focus:ring-2 focus:ring-dominos-red transition"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Active Order Tracker Pill */}
          {activeOrder && (
            <button
              onClick={onOpenTracker}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1.5 animate-pulse-glow transition shadow-md"
            >
              <Bike className="w-4 h-4" />
              <span className="hidden md:inline">Track Order</span>
              <span className="bg-emerald-900/50 px-1.5 py-0.5 rounded text-[10px]">#{activeOrder.id}</span>
            </button>
          )}

          {/* AI Chatbot Toggle Button */}
          <button
            onClick={onToggleChat}
            className="bg-gradient-to-r from-dominos-red to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg flex items-center gap-2 shadow-md transition transform hover:scale-105"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">Domino's AI Chat</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          </button>

          {/* Cart Button with Count Badge */}
          <button
            onClick={onOpenCart}
            className="bg-dominos-yellow hover:bg-amber-600 text-slate-950 font-bold text-xs px-4 py-2 rounded-lg flex items-center gap-2 shadow-md transition transform hover:scale-105 relative"
          >
            <ShoppingBag className="w-4 h-4 text-slate-950" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="bg-dominos-red text-white text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center ml-1 shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
