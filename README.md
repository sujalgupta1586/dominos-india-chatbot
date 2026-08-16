# 🍕 Domino's India – Smart AI Chatbot & Online Ordering Platform

> **Academic Project** | Full-Stack AI-Powered Pizza Ordering Web Application inspired by [Domino's India](https://www.dominos.co.in/)

![Domino's India AI Chatbot](https://img.shields.io/badge/Domino's-India-E31837?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0xMiAyTDIgMTJsMTAgMTAgMTAtMTBMMTIgMnoiLz48L3N2Zz4=)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite)
![AI Chatbot](https://img.shields.io/badge/AI-Chatbot-00875A?style=for-the-badge)
![Voice Recognition](https://img.shields.io/badge/Voice-Recognition-F49800?style=for-the-badge)

---

## 📸 Preview

| Feature | Screenshot |
|---|---|
| **Homepage with AI Chatbot** | Domino's branded homepage with floating AI assistant, promo banners, category tabs & dietary filters |
| **Chatbot Query Results** | Natural language search returning embedded pizza cards with Add to Cart |
| **Cart with Coupon Applied** | DOM50 coupon discount, free delivery, GST breakdown & Grand Total |
| **Live Order Tracker** | 4-stage delivery tracking with simulated rider & 30-min countdown |

---

## ✨ Features

### 🤖 Intelligent Hybrid AI Chatbot
- **Natural Language Understanding** – Ask anything like:
  - *"Show me spicy veg pizzas under ₹400"*
  - *"What desserts do you have?"*
  - *"Apply DOM50 coupon"*
  - *"Track my order"*
- **Interactive Pizza Cards** inside chat with one-click **Add to Cart**
- **Quick Reply Chips** for fast navigation
- **Voice Input** via Web Speech API (Chrome)
- **Text-to-Speech** audio readout toggle
- **Chat Reset** & **Fullscreen Expand** modes

### 🛠️ Custom Pizza Visual Builder
- Step-by-step pizza crafting wizard:
  1. 🍕 **Size** – Regular / Medium / Large
  2. 🫓 **Crust** – New Hand Tossed / Cheese Burst (+₹99–₹179) / 100% Wheat Thin / Fresh Pan
  3. 🧀 **Extra Cheese Layer** (+₹75)
  4. 🌶️ **Gourmet Toppings** – 8 Veg & 5 Non-Veg options with individual pricing
- Live visual canvas illustration updating in real time
- Dynamic total price computation

### 🛒 Cart & Smart Coupon Engine
- Item quantity controls (+ / −)
- Size & crust details shown per item
- **4 Active Promo Codes**:

| Code | Offer | Min. Order |
|---|---|---|
| `DOM50` | 50% OFF (up to ₹100) | ₹300 |
| `CHEESEBURST` | Free Cheese Burst Crust Upgrade | ₹400 |
| `EVERYDAY200` | Flat ₹200 OFF | ₹600 |
| `FREEDESSERT` | Free Choco Lava Cake | ₹350 |

- Free delivery on orders above ₹300
- 5% GST calculation
- **Confetti celebration** 🎊 upon order placement!

### 🛵 Real-Time Live Delivery Tracker
- 4 animated stages:
  1. ✅ Order Confirmed & Sent to Kitchen
  2. 🔥 **Baking in Oven at 240°C**
  3. 📦 Quality Inspection & Heat-Sealing
  4. 🏍️ Out for Delivery (Rider details & Call button)
- Live countdown timer (30-min guarantee)
- Animated progress bar

### 🍕 Menu Explorer (69 Items)
- **6 Categories** – Veg Pizzas (17), Non-Veg Pizzas (12), Pizza Mania (12, from ₹49), Sides & Pastas (18), Desserts & Drinks (10)
- **Dietary Filters** – All / 100% Veg / Non-Veg
- **Max Price Slider** (₹50 – ₹900)
- **Live Search** across name, description & toppings
- Size & crust selectors per card with real-time price updates

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18 ([Download](https://nodejs.org/))
- **npm** ≥ 9

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/sujalgupta1586/dominos-india-chatbot.git
cd dominos-india-chatbot

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open **http://localhost:3000** in your browser (Google Chrome recommended for Voice Recognition).

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🧠 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 18 + Vite 6 |
| **Styling** | Vanilla CSS + Tailwind CSS (CDN) |
| **Fonts** | Google Fonts – Outfit & Inter |
| **Icons** | Lucide React |
| **Confetti Animation** | canvas-confetti |
| **Voice Input** | Web Speech Recognition API (built-in browser) |
| **Text-to-Speech** | Web Speech Synthesis API (built-in browser) |
| **Chatbot Engine** | Custom hybrid NLP intent matcher (client-side) |
| **Data Source** | Dominos India Full Menu Catalog (69 items, Excel → JSON) |

---

## 📁 Project Structure

```
dominos-india-chatbot/
├── index.html                    # App entry + Tailwind CDN + Google Fonts
├── vite.config.js                # Vite configuration
├── package.json                  # Dependencies & scripts
│
├── src/
│   ├── main.jsx                  # React root mount
│   ├── App.jsx                   # Main controller (state, routing, modals)
│   ├── index.css                 # Design tokens, animations, custom components
│   │
│   ├── data/
│   │   └── menuData.js           # 69 menu items, crusts, toppings, coupons
│   │
│   ├── services/
│   │   └── chatbotEngine.js      # Hybrid NLP chatbot intent engine
│   │
│   └── components/
│       ├── Header.jsx            # Nav, store selector, search, cart badge
│       ├── MenuSection.jsx       # Category tabs, filters, pizza card grid
│       ├── ChatbotWidget.jsx     # Floating AI chat window + voice + chips
│       ├── CustomPizzaBuilder.jsx# Visual pizza crafting wizard
│       ├── CartDrawer.jsx        # Cart, coupon engine, checkout
│       ├── OrderTrackerModal.jsx # 4-stage live delivery tracker
│       └── CouponsSection.jsx   # Active promo cards
```

---

## 💬 Chatbot Query Examples

Try these queries in the AI chatbot:

```
"Show me veg pizzas under 300"
"Spicy non veg pizza"
"What desserts do you have?"
"Show coupons"
"I want to customize a pizza"
"Track my order"
"Garlic bread options"
"Apply DOM50"
"Best pizza for 2 people"
"Margherita pizza price"
```

---

## 📦 Data

The menu catalog was parsed from **Dominos India Full Menu Catalog** (Excel) containing:

- **17 Veg Pizzas** (₹109 – ₹839)
- **12 Non-Veg Pizzas** (₹189 – ₹899)
- **12 Pizza Mania items** (₹49 – ₹199)
- **18 Sides & Pastas** (₹30 – ₹219)
- **10 Desserts & Drinks** (₹20 – ₹129)
- **Customization & Pricing Rules** (crust upgrades, toppings)

---

## 🎓 Academic Project

This is an academic project developed to demonstrate:
- **AI/NLP Chatbot design** (intent classification, entity extraction, guided conversations)
- **Modern React architecture** (component composition, hooks, state management)
- **UX/UI Design** (Domino's India brand system, micro-animations, voice interface)
- **E-commerce flows** (cart management, discount engines, order simulation)

---

## 📄 License

This project is built for **academic purposes only**. All Domino's branding, trademarks, and menu data belong to **Domino's Pizza LLC** and **Jubilant FoodWorks Ltd.**

---

<div align="center">
  Made with ❤️ for Academic Submission | Domino's India AI Chatbot Project
</div>
