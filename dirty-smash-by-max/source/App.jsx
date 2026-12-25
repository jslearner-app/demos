import { useState } from "react";
import {
  Menu,
  Plus,
  Minus,
  ShoppingBag,
  X,
  Check,
} from "lucide-react";

/* Sample menu data */
const MENU_ITEMS = [
  { id: 1, name: "Burger", emoji: "🍔", price: 5.99 },
  { id: 2, name: "Fries", emoji: "🍟", price: 2.99 },
  { id: 3, name: "Soda", emoji: "🥤", price: 1.49 },
  { id: 4, name: "Pizza", emoji: "🍕", price: 8.99 },
  { id: 5, name: "Ice Cream", emoji: "🍨", price: 3.49 },
];

function App() {
  const [cart, setCart] = useState({}); // {id: qty}
  const [showCart, setShowCart] = useState(false);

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-100 text-gray-900 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-white shadow-md">
        <button onClick={() => setShowCart(!showCart)} className="p-2">
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold">🍴 Quick Bites</h1>
        <button
          onClick={() => setShowCart(!showCart)}
          className="flex items-center gap-1 p-2"
        >
          <ShoppingBag className="w-6 h-6" />
          <span>{Object.values(cart).reduce((a, b) => a + b, 0)}</span>
        </button>
      </header>

      {/* Main Menu */}
      <main className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MENU_ITEMS.map((item) => {
          const qty = cart[item.id] || 0;
          return (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center"
            >
              <div className="text-5xl">{item.emoji}</div>
              <h2 className="mt-2 text-lg font-medium">{item.name}</h2>
              <p className="text-gray-600">${item.price.toFixed(2)}</p>
              <div className="flex items-center gap-2 mt-3">
                <button
                  onClick={() => removeItem(item.id)}
                  disabled={qty === 0}
                  className="p-1 bg-gray-200 rounded-full disabled:opacity-50"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-6 text-center">{qty}</span>
                <button
                  onClick={() => addItem(item.id)}
                  className="p-1 bg-amber-200 rounded-full"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </main>

      {/* Cart Overlay */}
      {showCart && (
        <div className="fixed inset-0 bg-black/30 flex justify-end">
          <div className="w-full max-w-sm h-full bg-white flex flex-col p-4 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Your Cart</h2>
              <button onClick={() => setShowCart(false)} className="p-2">
                <X className="w-5 h-5" />
              </button>
            </div>

            {Object.keys(cart).length === 0 ? (
              <p className="flex-1 text-center text-gray-500 mt-8">
                Your basket is empty.
              </p>
            ) : (
              <ul className="flex-1 overflow-y-auto space-y-3">
                {Object.entries(cart).map(([id, qty]) => {
                  const item = MENU_ITEMS.find((i) => i.id === +id);
                  return (
                    <li key={id} className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{item?.emoji}</span>
                        <span>{item?.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1 bg-gray-200 rounded-full"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span>{qty}</span>
                        <button
                          onClick={() => addItem(item.id)}
                          className="p-1 bg-amber-200 rounded-full"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="border-t pt-4 mt-4">
              <div className="flex justify-between font-medium">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                disabled={total === 0}
                className="mt-4 w-full flex items-center justify-center gap-2 bg-amber-500 text-white py-2 rounded disabled:opacity-50"
              >
                Checkout <Check className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;