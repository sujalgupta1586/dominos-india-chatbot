import React, { useState, useEffect, useRef } from 'react';
import { processChatMessage } from '../services/chatbotEngine';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  X, 
  RotateCcw, 
  Plus, 
  Sparkles, 
  Bike, 
  Wrench, 
  Check, 
  Tag, 
  ChevronRight,
  Maximize2,
  Minimize2
} from 'lucide-react';

export const ChatbotWidget = ({ 
  isOpen, 
  onClose, 
  onAddToCart, 
  onOpenCustomBuilder, 
  onOpenTracker, 
  activeOrder,
  onApplyCoupon 
}) => {
  const [messages, setMessages] = useState([
    {
      id: 'welcome_1',
      sender: 'bot',
      text: `👋 **Namaste! I'm your Domino's AI Pizza Assistant.**\nHow can I help you today? You can search for pizzas, ask for recommendations, customize your order, or track live delivery!`,
      chips: [
        { label: '🥦 Veg Pizzas', intent: 'veg pizzas' },
        { label: '🍗 Non-Veg Pizzas', intent: 'non veg pizzas' },
        { label: '⚡ Under ₹300', intent: 'pizzas under 300' },
        { label: '🛠️ Custom Pizza Builder', action: 'OPEN_BUILDER' },
        { label: '🏷️ View Coupons', intent: 'show coupons' },
        { label: '🛵 Track Order', intent: 'track order' }
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Speech Recognition Setup
  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice recognition is not supported in this browser. Try Google Chrome.');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      sendMessage(transcript);
    };

    recognition.start();
  };

  // Text-To-Speech Reader
  const speakText = (text) => {
    if (!ttsEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel(); // Stop any ongoing speech
    const cleanText = text.replace(/[*_#`~]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-IN';
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = (textToSend = input) => {
    if (!textToSend.trim()) return;

    const userMsg = {
      id: 'usr_' + Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate natural AI thinking delay
    setTimeout(() => {
      const botResponse = processChatMessage(textToSend, { activeOrder });
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
      speakText(botResponse.text);

      // Trigger automatic popups if action returned
      if (botResponse.action) {
        if (botResponse.action.type === 'OPEN_BUILDER') {
          onOpenCustomBuilder();
        } else if (botResponse.action.type === 'OPEN_TRACKER') {
          onOpenTracker();
        }
      }
    }, 600);
  };

  const handleChipClick = (chip) => {
    if (chip.action === 'OPEN_BUILDER') {
      onOpenCustomBuilder();
    } else if (chip.action === 'OPEN_TRACKER') {
      onOpenTracker();
    } else if (chip.action === 'APPLY_COUPON') {
      onApplyCoupon(chip.couponCode);
      setMessages(prev => [...prev, {
        id: 'bot_coupon_' + Date.now(),
        sender: 'bot',
        text: `✅ Promo Code **${chip.couponCode}** applied to your cart!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } else if (chip.intent) {
      sendMessage(chip.intent);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome_reset',
        sender: 'bot',
        text: `🔄 Chat history reset. How can I assist you with your Domino's order?`,
        chips: [
          { label: '🥦 Veg Pizzas', intent: 'veg pizzas' },
          { label: '🍗 Non-Veg Pizzas', intent: 'non veg pizzas' },
          { label: '⚡ Under ₹300', intent: 'pizzas under 300' }
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed z-50 transition-all duration-300 flex flex-col bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-300 ${
        isExpanded 
          ? 'top-4 left-4 right-4 bottom-4 w-auto h-auto' 
          : 'bottom-4 right-4 w-[92vw] sm:w-[420px] h-[580px] max-h-[85vh]'
      }`}
    >
      {/* Chat Header */}
      <div className="bg-dominos-blue text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-dominos-red flex items-center justify-center font-bold text-white shadow">
              <Bot className="w-5 h-5" />
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-dominos-blue rounded-full"></span>
          </div>
          <div>
            <h3 className="font-extrabold text-sm flex items-center gap-1.5 leading-tight">
              Domino's AI Support <Sparkles className="w-3.5 h-3.5 text-dominos-yellow" />
            </h3>
            <span className="text-[10px] text-blue-200 font-medium">Online • 30-Min Fast Assistent</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {/* TTS Audio Readout Toggle */}
          <button
            onClick={() => setTtsEnabled(!ttsEnabled)}
            className={`p-1.5 rounded-lg transition ${ttsEnabled ? 'bg-blue-800 text-dominos-yellow' : 'text-blue-200 hover:bg-blue-800'}`}
            title={ttsEnabled ? 'Mute Voice Readout' : 'Enable Voice Readout'}
          >
            {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Reset Chat */}
          <button
            onClick={clearChat}
            className="p-1.5 text-blue-200 hover:bg-blue-800 rounded-lg transition"
            title="Reset Chat Conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Expand / Minimize */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 text-blue-200 hover:bg-blue-800 rounded-lg transition hidden sm:block"
            title={isExpanded ? 'Restore Normal Size' : 'Expand Fullscreen'}
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Close Chatbot Widget */}
          <button
            onClick={onClose}
            className="p-1.5 text-blue-200 hover:bg-dominos-red rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} animate-fade-in`}
          >
            {/* Bubble */}
            <div 
              className={`max-w-[85%] rounded-2xl p-3.5 shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-dominos-blue text-white rounded-br-xs font-medium text-xs sm:text-sm'
                  : 'bg-white text-slate-800 rounded-bl-xs border border-slate-200 text-xs sm:text-sm'
              }`}
            >
              {/* Formatted Text */}
              <div className="space-y-1.5 whitespace-pre-wrap leading-relaxed">
                {msg.text.split('\n').map((line, idx) => (
                  <p key={idx}>{renderFormattedText(line)}</p>
                ))}
              </div>

              {/* Embedded Product Cards inside Chat */}
              {msg.items && msg.items.length > 0 && (
                <div className="mt-3 grid grid-cols-1 gap-2.5 pt-2 border-t border-slate-100">
                  {msg.items.map((item) => (
                    <div 
                      key={item.id}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between gap-3 hover:border-blue-300 transition"
                    >
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-12 h-12 rounded-lg object-cover shrink-0" 
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-extrabold text-xs text-slate-900 truncate">{item.name}</h4>
                        <p className="text-[11px] text-slate-500 truncate">{item.description}</p>
                        <span className="font-bold text-xs text-dominos-blue">₹{item.defaultPrice}</span>
                      </div>
                      <button
                        onClick={() => onAddToCart({ ...item, finalPrice: item.defaultPrice, size: 'Medium', crust: item.defaultCrust })}
                        className="btn-dominos-primary text-[11px] px-2.5 py-1.5 rounded-lg shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Action Suggestion Chips */}
            {msg.chips && msg.chips.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                {msg.chips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleChipClick(chip)}
                    className="chat-chip"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            )}

            <span className="text-[9px] text-slate-400 mt-1 px-1">{msg.timestamp}</span>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center gap-2 bg-white border border-slate-200 p-3 rounded-2xl rounded-bl-xs w-24">
            <span className="w-2 h-2 bg-dominos-blue rounded-full animate-bounce"></span>
            <span className="w-2 h-2 bg-dominos-blue rounded-full animate-bounce delay-100"></span>
            <span className="w-2 h-2 bg-dominos-blue rounded-full animate-bounce delay-200"></span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
        {/* Voice Input Mic */}
        <button
          onClick={handleVoiceInput}
          className={`p-2.5 rounded-xl transition ${
            isListening 
              ? 'bg-dominos-red text-white animate-pulse' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
          title="Speak to Domino's AI Assistant"
        >
          {isListening ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
        </button>

        {/* Text Input */}
        <input
          type="text"
          placeholder={isListening ? "Listening... Speak now!" : "Ask for pizzas, deals, or order tracking..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          className="flex-1 bg-slate-100 text-slate-900 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl border-none outline-none focus:ring-2 focus:ring-dominos-blue transition"
        />

        {/* Send Button */}
        <button
          onClick={() => sendMessage()}
          disabled={!input.trim()}
          className="btn-dominos-primary p-2.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// Helper for rendering bold/code text inside chat bubbles
const renderFormattedText = (text) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-extrabold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};
