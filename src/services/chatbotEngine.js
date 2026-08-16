import { allMenuItems, crustOptions, toppingOptions, coupons, storeLocations } from '../data/menuData';

export const processChatMessage = (rawInput, context = {}) => {
  const input = rawInput.trim().toLowerCase();
  const { cart = [], activeOrder = null, selectedStore = storeLocations[0] } = context;

  // Response structure template
  const response = {
    id: 'bot_' + Date.now(),
    sender: 'bot',
    text: '',
    chips: [],
    items: [],
    action: null,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  // 1. GREETING & INTRO
  if (isMatch(input, ['hi', 'hello', 'hey', 'dominos', 'start', 'help', 'menu', 'options', 'namaste'])) {
    response.text = `👋 Welcome to **Domino's India AI Support**! I am your virtual pizza assistant. How can I help you satisfy your cravings today?`;
    response.chips = [
      { label: '🍕 Veg Pizzas', intent: 'veg pizzas' },
      { label: '🍗 Non-Veg Pizzas', intent: 'non veg pizzas' },
      { label: '⚡ Under ₹300', intent: 'pizzas under 300' },
      { label: '🛠️ Build Custom Pizza', action: 'OPEN_BUILDER' },
      { label: '🏷️ Best Coupons', intent: 'show coupons' },
      { label: '📍 Nearest Store', intent: 'store locator' },
      { label: '🛵 Track Order', intent: 'track order' }
    ];
    return response;
  }

  // 2. ORDER TRACKING INTENT
  if (isMatch(input, ['track', 'status', 'where is my order', 'delivery status', 'order id', 'dom-'])) {
    if (activeOrder) {
      response.text = `🛵 **Order #${activeOrder.id} Status**: Currently **${activeOrder.status}**!\nEstimated delivery time: **${activeOrder.eta} mins**.`;
      response.action = { type: 'OPEN_TRACKER', orderId: activeOrder.id };
      response.chips = [
        { label: '🔍 View Live Map Tracker', action: 'OPEN_TRACKER' },
        { label: '📞 Contact Delivery Rider', intent: 'contact rider' },
        { label: '🍕 Order More Items', intent: 'show menu' }
      ];
    } else {
      response.text = `🛵 You don't have any active live orders placed right now. You can track past orders using your Order ID (e.g., *DOM-48291*) or place a fresh hot pizza order!`;
      response.chips = [
        { label: '🍕 Browse Menu & Order', intent: 'show menu' },
        { label: '🏷️ View Discounts', intent: 'show coupons' }
      ];
    }
    return response;
  }

  // 3. PRICE CEILING FILTER (e.g. "under 300", "below 200", "cheap pizzas")
  const priceMatch = input.match(/(?:under|below|less than|within|budget|around)\s*(?:₹|rs\.?|inr)?\s*(\d+)/i);
  if (priceMatch || isMatch(input, ['budget', 'cheap', 'lowest price', 'inexpensive'])) {
    const maxPrice = priceMatch ? parseInt(priceMatch[1]) : 300;
    const matches = allMenuItems.filter(i => i.defaultPrice <= maxPrice);

    response.text = `💰 Here are popular Domino's items **under ₹${maxPrice}**:`;
    response.items = matches.slice(0, 4);
    response.chips = [
      { label: '🍕 Show All Veg under ₹' + maxPrice, intent: `veg pizzas under ${maxPrice}` },
      { label: '🍗 Show Non-Veg', intent: 'non veg pizzas' },
      { label: '🏷️ Apply Discount Coupon', intent: 'show coupons' }
    ];
    return response;
  }

  // 4. SPICY / SPECIAL FLAVORS (e.g. "spicy", "tandoori", "achari", "peppy")
  if (isMatch(input, ['spicy', 'hot', 'tandoori', 'achari', 'peppy', 'chilli', 'mexican'])) {
    const matches = allMenuItems.filter(i => 
      i.spicyLevel === 'Spicy' || 
      i.spicyLevel === 'High' || 
      i.name.toLowerCase().includes('peppy') || 
      i.name.toLowerCase().includes('tandoori') || 
      i.name.toLowerCase().includes('achari') || 
      i.name.toLowerCase().includes('mexican')
    );
    response.text = `🔥 Feeling adventurous? Here are our top **Spicy & Flavor-packed Pizzas**:`;
    response.items = matches.slice(0, 4);
    response.chips = [
      { label: '🧀 Add Cheese Burst Upgrade', intent: 'cheese burst' },
      { label: '🥤 Pair with Pepsi', intent: 'drinks' },
      { label: '🍕 View All Veg', intent: 'veg pizzas' }
    ];
    return response;
  }

  // 5. VEG PIZZAS SEARCH
  if (isMatch(input, ['veg', 'vegetarian', 'paneer', 'cheese n corn', 'farmhouse', 'margherita'])) {
    const matches = allMenuItems.filter(i => i.category === 'veg');
    response.text = `🥦 Check out our delicious 100% **Veg Pizzas**:`;
    response.items = matches.slice(0, 4);
    response.chips = [
      { label: '🧀 Cheese Burst Pizzas', intent: 'cheese burst pizzas' },
      { label: '🌽 Veg Extravaganza', intent: 'veg extravaganza' },
      { label: '💰 Veg under ₹250', intent: 'veg pizzas under 250' },
      { label: '🛠️ Build Custom Pizza', action: 'OPEN_BUILDER' }
    ];
    return response;
  }

  // 6. NON-VEG PIZZAS SEARCH
  if (isMatch(input, ['non-veg', 'nonveg', 'chicken', 'meat', 'pepperoni', 'sausage', 'barbecue'])) {
    const matches = allMenuItems.filter(i => i.category === 'nonveg');
    response.text = `🍗 Loaded with premium meats! Here are Domino's **Non-Veg Pizzas**:`;
    response.items = matches.slice(0, 4);
    response.chips = [
      { label: '🍗 Chicken Dominator', intent: 'chicken dominator' },
      { label: '🔥 Pepper Barbecue Chicken', intent: 'pepper barbecue' },
      { label: '💰 Non-Veg under ₹350', intent: 'non veg under 350' }
    ];
    return response;
  }

  // 7. PIZZA MANIA (BUDGET OPTIONS)
  if (isMatch(input, ['mania', 'cheap pizza', '49', 'everyday value', 'small pizza'])) {
    const matches = allMenuItems.filter(i => i.category === 'mania');
    response.text = `⚡ **Pizza Mania** starts at just **₹49**! Perfect for quick snacks & budget meals:`;
    response.items = matches.slice(0, 4);
    response.chips = [
      { label: '🍕 All Pizza Mania', intent: 'pizza mania' },
      { label: '🥤 Add Drinks & Sides', intent: 'sides and drinks' }
    ];
    return response;
  }

  // 8. DESSERTS & DRINKS
  if (isMatch(input, ['dessert', 'choco lava', 'cake', 'sweet', 'pepsi', 'drink', 'beverage', 'lava cake'])) {
    const matches = allMenuItems.filter(i => i.category === 'desserts');
    response.text = `🍫 Sweet treats & refreshing beverages to complete your meal:`;
    response.items = matches.slice(0, 4);
    response.chips = [
      { label: '🍫 Choco Lava Cake (₹109)', intent: 'choco lava' },
      { label: '🥤 Pepsi 475ml (₹60)', intent: 'pepsi' },
      { label: '🏷️ Free Dessert Coupon', intent: 'freedessert coupon' }
    ];
    return response;
  }

  // 9. SIDES & PASTAS
  if (isMatch(input, ['side', 'garlic bread', 'pasta', 'breadstick', 'wings', 'fries'])) {
    const matches = allMenuItems.filter(i => i.category === 'sides');
    response.text = `🥖 Freshly baked garlic breads, sides & creamy pastas:`;
    response.items = matches.slice(0, 4);
    response.chips = [
      { label: '🥖 Stuffed Garlic Bread', intent: 'stuffed garlic bread' },
      { label: '🍝 Creamy Tomato Pasta', intent: 'pasta' },
      { label: '🍕 Back to Pizzas', intent: 'veg pizzas' }
    ];
    return response;
  }

  // 10. CUSTOM PIZZA BUILDER INTENT
  if (isMatch(input, ['customize', 'custom', 'make my own', 'create pizza', 'builder', 'toppings', 'crust'])) {
    response.text = `🛠️ You can design your custom pizza step-by-step with your choice of Crust, Size, Cheese level & Gourmet Toppings! Click below to open the visual canvas builder:`;
    response.action = { type: 'OPEN_BUILDER' };
    response.chips = [
      { label: '🎨 Launch Visual Pizza Builder', action: 'OPEN_BUILDER' },
      { label: '🧀 What is Cheese Burst?', intent: 'cheese burst info' }
    ];
    return response;
  }

  // 11. COUPONS & OFFERS
  if (isMatch(input, ['coupon', 'offer', 'discount', 'promo', 'code', 'deal', 'bogo'])) {
    response.text = `🏷️ Here are active **Domino's Promotional Coupons** available today:`;
    response.chips = coupons.map(c => ({
      label: `🎟️ ${c.code} (${c.discount})`,
      action: 'APPLY_COUPON',
      couponCode: c.code
    }));
    return response;
  }

  // 12. STORE LOCATOR & DELIVERY INFO
  if (isMatch(input, ['store', 'location', 'outlet', 'address', 'near me', 'delivery time', '30 min', 'guarantee'])) {
    response.text = `📍 **Store & Delivery Information**:\n- **Selected Store**: ${selectedStore}\n- **Delivery Guarantee**: 30-Minute Hot & Fresh Delivery!\n- **Minimum Order**: No minimum order limit (Free delivery on orders > ₹300).`;
    response.chips = [
      { label: '🍕 Start Ordering Now', intent: 'show menu' },
      { label: '💳 Payment Methods', intent: 'payment methods' }
    ];
    return response;
  }

  // 13. FAQS / SUPPORT
  if (isMatch(input, ['payment', 'upi', 'cash', 'card', 'refund', 'cancel', 'contact', 'customer care'])) {
    response.text = `💳 **Domino's Help Desk**:\n- **Payments Accepted**: UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, NetBanking, and Cash on Delivery (COD).\n- **Refunds**: Processed automatically within 24 hours for cancelled orders.\n- **Support Line**: 1800-208-1234 (Toll-Free).`;
    response.chips = [
      { label: '🧑‍💼 Chat with Human Executive', intent: 'human agent' },
      { label: '🍕 Back to Menu', intent: 'show menu' }
    ];
    return response;
  }

  // 14. SPECIFIC ITEM EXACT SEARCH MATCH
  const exactMatch = allMenuItems.filter(i => i.name.toLowerCase().includes(input) || input.includes(i.name.toLowerCase()));
  if (exactMatch.length > 0) {
    response.text = `🍕 Here is what I found for **"${rawInput}"**:`;
    response.items = exactMatch.slice(0, 4);
    response.chips = [
      { label: '🛠️ Customize this Pizza', action: 'OPEN_BUILDER' },
      { label: '🥤 Add Drink & Sides', intent: 'desserts & drinks' }
    ];
    return response;
  }

  // DEFAULT FALLBACK RESPONSE
  response.text = `🤔 I'm sorry, I didn't quite catch that. Would you like me to show our top Veg & Non-Veg pizzas, locate nearby stores, or help you track an order?`;
  response.chips = [
    { label: '🍕 Explore Full Menu', intent: 'show menu' },
    { label: '🥦 Veg Pizzas', intent: 'veg pizzas' },
    { label: '🍗 Non-Veg Pizzas', intent: 'non veg pizzas' },
    { label: '🏷️ Discount Coupons', intent: 'show coupons' },
    { label: '🛠️ Custom Pizza Builder', action: 'OPEN_BUILDER' }
  ];

  return response;
};

const isMatch = (input, keywords) => {
  return keywords.some(kw => input.includes(kw));
};
