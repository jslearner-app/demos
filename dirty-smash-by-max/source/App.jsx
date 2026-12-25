import { useState } from "react";
import {
  Menu as MenuIcon,
  Plus,
  Minus,
  ShoppingBag,
  X,
  Check,
  Phone,
  MapPin,
  Star,
  Clock,
  Sparkles,
  Flame,
  ArrowRight,
} from "lucide-react";

/* Sample menu data for DIRTY SMASH BY MAX */
const MENU_ITEMS = [
  { id: 1, name: "Classic Dirty Smash", category: "Burgers", emoji: "🍔", price: 11.50, desc: "Double smash patty, melted cheddar, pickles, secret dirty sauce, toasted brioche." },
  { id: 2, name: "Double Truffle Melt", category: "Burgers", emoji: "🧀", price: 15.50, desc: "Aged beef, truffle cream, wild mushrooms, Swiss cheese, crispy onions." },
  { id: 3, name: "Spicy Brussels Bacon Smash", category: "Burgers", emoji: "🔥", price: 13.50, desc: "Smash patties, smoked bacon, jalapeños, fiery habanero glaze, pepper jack." },
  { id: 4, name: "Crispy Chicken Smash", category: "Burgers", emoji: "🍗", price: 12.50, desc: "Panko fried chicken thigh, slaw, honey mustard drizzle, pickles." },
  { id: 5, name: "Truffle Fries", category: "Fries", emoji: "🍟", price: 6.50, desc: "Hand-cut Belgian fries tossed in truffle oil and freshly grated parmesan." },
  { id: 6, name: "Loaded Cheese & Bacon Fries", category: "Fries", emoji: "🥓", price: 7.50, desc: "Crispy fries smothered in molten cheddar sauce and crispy bacon bits." },
  { id: 7, name: "Artisanal Milkshake", category: "Drinks", emoji: "🥤", price: 5.50, desc: "Choice of Belgian Chocolate, Salted Caramel, or Fresh Strawberry." },
  { id: 8, name: "Craft Soda", category: "Drinks", emoji: "🍺", price: 3.50, desc: "Local organic craft lemonade or artisanal cola." },
];

const REVIEWS = [
  { name: "Alexandre V.", text: "Hands down the absolute best smash burgers in Brussels. The crust on the patties is incredible and truffle fries are to die for!", rating: 5 },
  { name: "Sarah M.", text: "Super quick service, amazing flavor profiles, and right in the heart of Brussels (Rue de la Fourche). Will be back every week!", rating: 5 },
  { name: "Thomas K.", text: "The Double Truffle Melt is a masterpiece. Crispy edges, juicy center. 10/10 smash burger joint!", rating: 5 },
];

function App() {
  const [cart, setCart] = useState({}); // {id: qty}
  const [showCart, setShowCart] = useState(false);
  const [activeTab, setActiveTab] = useState("All");

  const addItem = (id) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  };

  const removeItem = (id) => {
    setCart((c) => {
      const newQty = (c[id] || 0) - 1;
      if (newQty <= 0) {
        const { [id]: _, ...rest } = c;
        return rest;
      }
      return { ...c, [id]: newQty };
    });
  };

  const total = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = MENU_ITEMS.find((i) => i.id === +id);
    return sum + (item?.price || 0) * qty;
  }, 0);

  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const filteredItems = activeTab === "All" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeTab);

  // Generate WhatsApp order message
  const orderSummaryText = Object.entries(cart)
    .map(([id, qty]) => {
      const item = MENU_ITEMS.find((i) => i.id === +id);
      return `${qty}x ${item?.name} (€${(item?.price * qty).toFixed(2)})`;
    })
    .join("%0A");

  const whatsappUrl = `https://wa.me/32477589333?text=Hello%20Dirty%20Smash!%20I'd%20like%20to%20order:%0A${orderSummaryText}%0A%0ATotal:%20€${total.toFixed(2)}`;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col selection:bg-red-600 selection:text-white">
      
      {/* 1. Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-zinc-900/95 backdrop-blur border-b border-zinc-800 px-4 lg:px-12 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🍔</span>
          <span className="font-black tracking-wider text-lg lg:text-xl bg-gradient-to-r from-amber-400 via-red-500 to-amber-500 bg-clip-text text-transparent">
            DIRTY SMASH <span className="text-xs px-2 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/30 uppercase">Max</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-zinc-300">
          <a href="#menu" className="hover:text-amber-400 transition-colors">Menu</a>
          <a href="#reviews" className="hover:text-amber-400 transition-colors">Reviews</a>
          <a href="#location" className="hover:text-amber-400 transition-colors">Location</a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+32477589333"
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-zinc-800 hover:bg-zinc-700 text-amber-400 rounded-full border border-amber-500/20 transition-all"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Now</span>
          </a>

          <button
            onClick={() => setShowCart(true)}
            className="relative flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold rounded-full shadow-md transition-transform active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-sm">Cart</span>
            {totalCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-zinc-950 font-black text-xs w-5 h-5 rounded-full flex items-center justify-center shadow">
                {totalCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-zinc-900 via-zinc-950 to-zinc-950 px-6 py-16 lg:py-24 text-center border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.15)_0,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wide uppercase mb-6 shadow-inner">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>4.9 ★ (434 Google Reviews)</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-6 leading-none">
            Brussels' Highest-Rated <br />
            <span className="bg-gradient-to-r from-amber-400 via-red-500 to-amber-500 bg-clip-text text-transparent">
              Smash Burgers
            </span>
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg max-w-xl mb-8">
            Crispy lacy edges, juicy 100% smashed beef, melting artisanal cheeses, and secret sauces served fresh in the historic center of Bruxelles.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#menu"
              className="flex items-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black rounded-xl shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:+32477589333"
              className="flex items-center gap-2 px-8 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 font-bold rounded-xl transition-all"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call: 0477 58 93 33</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. Menu Grid */}
      <main id="menu" className="flex-1 px-4 lg:px-12 py-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-zinc-800 pb-6">
          <div>
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-red-500" />
              Freshly Smashed Daily
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white">Our Menu</h2>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            {["All", "Burgers", "Fries", "Drinks"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all ${
                  activeTab === cat
                    ? "bg-amber-500 text-zinc-950 shadow"
                    : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-zinc-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => {
            const qty = cart[item.id] || 0;
            return (
              <div
                key={item.id}
                className="bg-zinc-900/80 border border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-xl hover:border-zinc-700 transition-all group"
              >
                <div>
                  <div className="w-full h-32 rounded-xl bg-zinc-950 flex items-center justify-center text-6xl mb-4 group-hover:scale-105 transition-transform shadow-inner">
                    {item.emoji}
                  </div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-lg text-white leading-snug">{item.name}</h3>
                  </div>
                  <p className="text-zinc-400 text-xs mb-4 line-clamp-2 leading-relaxed">{item.desc}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-800/80 mt-auto">
                  <span className="font-black text-amber-400 text-lg">€{item.price.toFixed(2)}</span>

                  <div className="flex items-center gap-2">
                    {qty > 0 ? (
                      <>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center font-bold text-sm text-white">{qty}</span>
                      </>
                    ) : null}
                    <button
                      onClick={() => addItem(item.id)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-lg text-xs shadow transition-transform active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{qty === 0 ? "Add" : "Add More"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Reviews Section */}
      <section id="reviews" className="bg-zinc-900/50 border-t border-zinc-800 py-16 px-4 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2 block">Customer Love</span>
            <h2 className="text-3xl font-black text-white">What Brussels Says</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((rev, idx) => (
              <div key={idx} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-zinc-300 text-sm leading-relaxed italic mb-6">"{rev.text}"</p>
                </div>
                <div className="font-bold text-xs text-amber-400 tracking-wide uppercase border-t border-zinc-800 pt-4">
                  — {rev.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Location */}
      <footer id="location" className="bg-zinc-950 border-t border-zinc-800 pt-16 pb-12 px-4 lg:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🍔</span>
              <span className="font-black text-lg text-white">DIRTY SMASH BY MAX</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-4">
              Brussels' ultimate destination for gourmet smashed burgers, crispy loaded fries, and unforgettable street food vibes.
            </p>
            <div className="flex items-center gap-3 text-zinc-400 text-sm">
              <Phone className="w-4 h-4 text-amber-400" />
              <a href="tel:+32477589333" className="hover:text-amber-400 transition-colors">+32 477 58 93 33</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-500" />
              Location & Map
            </h3>
            <p className="text-zinc-400 text-sm mb-3 leading-relaxed">
              Rue de la Fourche 13,<br />
              1000 Bruxelles, Belgium
            </p>
            <a
              href="https://maps.google.com/?q=Rue+de+la+Fourche+13,+1000+Bruxelles,+Belgium"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <span>Open in Google Maps</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              Opening Hours
            </h3>
            <p className="text-zinc-400 text-sm mb-2">Monday – Sunday</p>
            <p className="text-white font-mono font-bold text-base mb-4">11:30 – 23:00</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Open Now / Dine-in & Takeaway
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Dirty Smash by Max. All rights reserved.</p>
          <p>Designed with 🔥 in Brussels</p>
        </div>
      </footer>

      {/* 4. Slide-Out Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end transition-opacity">
          <div className="w-full max-w-md h-full bg-zinc-900 border-l border-zinc-800 flex flex-col p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <h2 className="text-xl font-bold text-white">Your Order</h2>
              </div>
              <button 
                onClick={() => setShowCart(false)} 
                className="p-2 text-zinc-400 hover:text-white rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {Object.keys(cart).length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-zinc-500">
                <div className="text-5xl mb-3">🛒</div>
                <p className="text-sm font-medium">Your basket is currently empty.</p>
                <p className="text-xs text-zinc-600 mt-1">Add some delicious smash burgers to get started!</p>
              </div>
            ) : (
              <ul className="flex-1 overflow-y-auto space-y-4 pr-1">
                {Object.entries(cart).map(([id, qty]) => {
                  const item = MENU_ITEMS.find((i) => i.id === +id);
                  return (
                    <li key={id} className="flex items-center justify-between bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/80">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{item?.emoji}</span>
                        <div>
                          <h4 className="font-bold text-sm text-white">{item?.name}</h4>
                          <span className="text-xs text-amber-400 font-semibold">€{(item?.price * qty).toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center font-bold text-sm text-white">{qty}</span>
                        <button
                          onClick={() => addItem(item.id)}
                          className="p-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="border-t border-zinc-800 pt-4 mt-4">
              <div className="flex justify-between items-center mb-4 text-base font-bold text-white">
                <span>Total Amount</span>
                <span className="text-xl text-amber-400 font-black">€{total.toFixed(2)}</span>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                disabled={total === 0}
                className={`w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-sm shadow-lg transition-all ${
                  total === 0 
                    ? "bg-zinc-800 text-zinc-500 pointer-events-none opacity-60" 
                    : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/30"
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Order via WhatsApp</span>
              </a>
              <p className="text-[11px] text-center text-zinc-500 mt-2">
                Sends your order directly to our WhatsApp (+32 477 58 93 33)
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;