import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Flame, 
  PackageCheck, 
  Bike, 
  Clock, 
  PhoneCall, 
  MapPin,
  Sparkles
} from 'lucide-react';

export const OrderTrackerModal = ({ activeOrder, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [progressPercent, setProgressPercent] = useState(25);
  const [etaTimer, setEtaTimer] = useState(24);

  useEffect(() => {
    if (!activeOrder) return;

    // Simulate 4-Stage Live Delivery Progression
    const timer1 = setTimeout(() => { setCurrentStep(2); setProgressPercent(50); setEtaTimer(18); }, 5000);
    const timer2 = setTimeout(() => { setCurrentStep(3); setProgressPercent(75); setEtaTimer(10); }, 12000);
    const timer3 = setTimeout(() => { setCurrentStep(4); setProgressPercent(95); setEtaTimer(4); }, 20000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [activeOrder]);

  if (!activeOrder) return null;

  const steps = [
    { id: 1, title: 'Order Confirmed', desc: 'Received & sent to kitchen', icon: CheckCircle2 },
    { id: 2, title: 'Baking in Oven', desc: 'Pizzas baking at 240°C', icon: Flame },
    { id: 3, title: 'Quality Check', desc: 'Inspected & heat-sealed', icon: PackageCheck },
    { id: 4, title: 'Out for Delivery', desc: 'Rider on the way', icon: Bike }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="bg-dominos-blue text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center font-bold text-white shadow animate-pulse">
              <Bike className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold flex items-center gap-2">
                Domino's Live Pizza Tracker <Sparkles className="w-4 h-4 text-dominos-yellow" />
              </h2>
              <span className="text-xs text-blue-200 font-medium">Order #{activeOrder.id} • Placed at {activeOrder.placedAt}</span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-blue-800 rounded-xl transition">
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* ETA Display Card */}
          <div className="bg-gradient-to-r from-dominos-blue to-blue-900 text-white rounded-2xl p-5 shadow-lg flex items-center justify-between">
            <div>
              <span className="text-xs text-blue-200 font-bold uppercase tracking-wider block mb-1">Estimated Delivery</span>
              <div className="text-3xl font-black tracking-tight text-dominos-yellow flex items-baseline gap-1">
                {etaTimer} <span className="text-sm font-semibold text-white">MINUTES</span>
              </div>
              <p className="text-xs text-blue-200 mt-1">30-Minute Guarantee Active</p>
            </div>
            <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center">
              <Clock className="w-7 h-7 text-dominos-yellow animate-bounce-subtle" />
            </div>
          </div>

          {/* Animated Progress Bar */}
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-500 mb-2">
              <span>PROGRESS</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200">
              <div 
                className="bg-gradient-to-r from-dominos-red to-rose-500 h-full rounded-full transition-all duration-700 shadow-md"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* 4-Stage Timeline Steps */}
          <div className="grid grid-cols-1 gap-3">
            {steps.map((step) => {
              const Icon = step.icon;
              const isDone = currentStep >= step.id;
              const isCurrent = currentStep === step.id;

              return (
                <div 
                  key={step.id}
                  className={`p-3.5 rounded-2xl border transition flex items-center gap-4 ${
                    isCurrent 
                      ? 'bg-blue-50/80 border-dominos-blue ring-2 ring-blue-500/20' 
                      : isDone 
                        ? 'bg-emerald-50/60 border-emerald-200' 
                        : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isDone ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1">
                    <h4 className="font-extrabold text-sm text-slate-900">{step.title}</h4>
                    <p className="text-xs text-slate-500">{step.desc}</p>
                  </div>

                  {isDone && (
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                      {isCurrent ? 'In Progress' : 'Completed'}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Delivery Driver Info Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-slate-900 text-white font-black flex items-center justify-center text-sm">
                R
              </div>
              <div>
                <h4 className="font-bold text-xs text-slate-900">Ramesh Kumar</h4>
                <p className="text-[11px] text-slate-500">Domino's Delivery Executive (300+ 5★ Deliveries)</p>
              </div>
            </div>
            <button className="btn-dominos-secondary text-xs py-2 px-3 rounded-xl flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-dominos-blue" /> Call Rider
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 text-center">
          <button onClick={onClose} className="btn-dominos-primary text-xs py-2.5 px-6 rounded-xl">
            Close Tracker
          </button>
        </div>
      </div>
    </div>
  );
};
