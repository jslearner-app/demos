import { useState } from 'react'
import { Phone, MapPin, Star, Clock, ShoppingBag, Menu, ArrowRight, Flame, Plus, Minus, X, Check, ExternalLink, Utensils } from 'lucide-react'

const WHATSAPP = 'https://wa.me/32471581422?text=Salut%20Baraka%2C%20je%20souhaite%20commander'
const TEL = 'tel:0471581422'
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Bd+Maurice+Lemonnier+32,+1000+Bruxelles,+Belgium'

const categories = ['Tous', 'Burgers', 'Fritures', 'Poulet', 'Boissons']
const menu = [
  { id: 1, cat: 'Burgers', name: 'Baraka Burger Halal', price: 8.50, emoji: '🍔', desc: 'Steak halal, fromage, sauce maison' },
  { id: 2, cat: 'Burgers', name: 'Crispy Chicken Burger', price: 7.50, emoji: '🍗', desc: 'Poulet croustillant, laitue, mayo' },
  { id: 3, cat: 'Fritures', name: 'Frites Maison', price: 3.00, emoji: '🍟', desc: 'Frites belges croustillantes' },
  { id: 4, cat: 'Fritures', name: 'Frites Truffées', price: 4.50, emoji: '🍟', desc: 'Frites, huile de truffe, parmesan' },
  { id: 5, cat: 'Poulet', name: 'Ailes de Poulet Halal', price: 6.00, emoji: '🍗', desc: '6 ailes épicées halal' },
  { id: 6, cat: 'Poulet', name: 'Tenders Halal', price: 5.50, emoji: '🍗', desc: '4 tenders croustillants' },
  { id: 7, cat: 'Boissons', name: 'Coca-Cola 33cl', price: 2.00, emoji: '🥤', desc: 'Bien frais' },
  { id: 8, cat: 'Boissons', name: 'Eau minérale 50cl', price: 1.50, emoji: '💧', desc: 'Pétillante ou plate' },
]

const reviews = [
  { name: 'Amine B.', place: 'Bruxelles', rating: 5, text: 'Le meilleur snack halal du centre. Frites parfaites et accueil chaleureux !' },
  { name: 'Sarah L.', place: 'Saint-Gilles', rating: 5, text: 'Commande rapide via WhatsApp, burger énorme et vraiment halal. Je recommande.' },
  { name: 'Youssef M.', place: 'Bruxelles', rating: 4, text: 'Bon rapport qualité-prix. Le poulet est bien assaisonné et livré chaud.' },
]

function App() {
  const [tab, setTab] = useState('Tous')
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [orderSent, setOrderSent] = useState(false)

  // Add item to cart or increase quantity
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }

  // Decrease quantity or remove
  const updateQty = (id, delta) => {
    setCart((prev) => {
      return prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    })
  }

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0)
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0)

  // Generate WhatsApp order link with current cart
  const handleWhatsAppCheckout = () => {
    const itemsList = cart.map((i) => `${i.qty}x ${i.name} (${(i.price * i.qty).toFixed(2)}€)`).join('%0A')
    const totalText = `%0A*Total: ${totalPrice.toFixed(2)}€*`
    const url = `https://wa.me/32471581422?text=Bonjour%20Baraka,%20je%20souhaite%20commander:%0A${itemsList}${totalText}`
    window.open(url, '_blank')
    setOrderSent(true)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-orange-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-45 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Flame className="h-8 w-8 text-orange-600 animate-pulse" />
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-orange-950">Baraka Snack &amp; Friture</span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-red-100 text-red-600 rounded-full">Halal</span>
            </div>

            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              {['Accueil', 'Menu', 'Avis', 'Contact'].map((s) => (
                <a key={s} href={`#${s.toLowerCase()}`} className="hover:text-orange-600 transition">{s}</a>
              ))}
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 bg-orange-100 text-orange-700 rounded-xl font-bold hover:bg-orange-200 transition flex items-center gap-2"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="hidden sm:inline text-sm">Panier</span>
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-extrabold shadow-md animate-bounce">
                    {totalItems}
                  </span>
                )}
              </button>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="hidden sm:flex px-4 py-2 bg-green-500 text-white rounded-xl font-bold text-sm hover:bg-green-600 transition items-center gap-2 shadow-sm">
                <Phone className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="pt-28 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-orange-950 via-red-950 to-orange-900 text-white shadow-2xl">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="relative p-8 md:p-16 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur text-xs font-bold uppercase tracking-wider mb-6 border border-white/20 shadow-inner">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span className="text-yellow-300 font-extrabold">4.4</span> 
                <span className="text-white/80">(868 avis Google)</span>
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-6">
                Le meilleur<span className="text-orange-400"> snack halal</span><br />
                à Bruxelles 🍔🍟🥤
              </h1>
              <p className="text-base sm:text-xl text-orange-100/90 mb-8 max-w-xl mx-auto md:mx-0 font-medium">
                Bd Maurice Lemonnier 32, 1000 Bruxelles — Burgers gourmands, frites croustillantes et poulet halal frais, préparé minute.
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5 justify-center md:justify-start">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="px-6 py-4 bg-green-500 text-white rounded-2xl font-bold text-base flex items-center justify-center gap-2 hover:bg-green-600 transition shadow-lg shadow-green-900/40">
                  <Phone className="h-5 w-5" /> Commander WhatsApp
                </a>
                <a href={TEL} className="px-6 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition backdrop-blur">
                  <Phone className="h-5 w-5" /> 0471 58 14 22
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900">Notre menu halal</h2>
              <p className="text-slate-500 text-sm mt-1">Cliquez sur « Ajouter » pour composer votre commande</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-200 rounded-xl text-orange-800 text-sm font-bold">
              <Utensils className="h-4 w-4" /> 100% Halal Certifié
            </div>
          </div>

          {/* Categories Filter */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setTab(c)}
                className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition whitespace-nowrap shadow-xs ${
                  tab === c
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25 scale-105'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Items Grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {menu
              .filter((i) => tab === 'Tous' || i.cat === tab)
              .map((item) => {
                const inCartItem = cart.find((i) => i.id === item.id)
                return (
                  <div key={item.id} className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs hover:shadow-xl hover:border-orange-200 transition flex flex-col justify-between group">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-4xl p-3 bg-slate-50 rounded-2xl group-hover:scale-110 transition duration-300 inline-block">{item.emoji}</span>
                        <span className="font-extrabold text-orange-600 text-lg px-3 py-1 bg-orange-50 rounded-xl">{item.price.toFixed(2)} €</span>
                      </div>
                      <h3 className="font-extrabold text-lg text-slate-900 mb-1">{item.name}</h3>
                      <p className="text-sm text-slate-500 mb-6 line-clamp-2">{item.desc}</p>
                    </div>

                    <div className="pt-2">
                      {inCartItem ? (
                        <div className="flex items-center justify-between bg-orange-50 border border-orange-200 rounded-2xl p-1">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-orange-600 font-bold shadow-xs hover:bg-orange-600 hover:text-white transition"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="font-extrabold text-orange-900 text-sm px-3">{inCartItem.qty} dans le panier</span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white font-bold shadow-xs hover:bg-orange-700 transition"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(item)}
                          className="w-full py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-orange-600 transition shadow-md flex items-center justify-center gap-2 group-hover:shadow-orange-600/20"
                        >
                          Ajouter <Plus className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="avis" className="py-16 px-4 bg-slate-100/70 border-y border-slate-200/60">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-12">Ce que nos clients disent</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div key={i} className="bg-white p-7 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`h-4 w-4 ${s <= r.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                    ))}
                  </div>
                  <p className="text-slate-700 italic mb-6 leading-relaxed">"{r.text}"</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-700 font-extrabold text-sm shadow-inner">{r.name.charAt(0)}</div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{r.name}</div>
                    <div className="text-xs text-slate-500">{r.place}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-14 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-orange-500" />
              <span className="font-extrabold text-lg">Baraka Snack &amp; Friture Halal</span>
            </div>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">Bd Maurice Lemonnier 32, 1000 Bruxelles, Belgique</p>
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-600 text-white rounded-xl font-bold text-sm hover:bg-orange-700 transition shadow-lg shadow-orange-600/20">
              <MapPin className="h-4 w-4" /> Itinéraire Google Maps
            </a>
          </div>
          <div>
            <h3 className="font-extrabold text-lg mb-4 text-orange-400">Contact rapide</h3>
            <p className="text-slate-300 text-sm mb-3">
              <a href={TEL} className="hover:text-orange-400 transition flex items-center gap-2 font-medium">
                <Phone className="h-4 w-4 text-orange-500" /> 0471 58 14 22
              </a>
            </p>
            <p className="text-slate-300 text-sm mb-3">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition flex items-center gap-2 font-medium">
                <Phone className="h-4 w-4 text-green-500" /> WhatsApp Direct
              </a>
            </p>
          </div>
          <div>
            <h3 className="font-extrabold text-lg mb-4 text-orange-400">Heures d'ouverture</h3>
            <div className="text-slate-300 text-sm space-y-2 font-medium">
              <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-orange-500 shrink-0" /> Lun–Jeu: 11h00 – 23h00</p>
              <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-orange-500 shrink-0" /> Ven–Sam: 11h00 – 00h00</p>
              <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-orange-500 shrink-0" /> Dim: 12h00 – 22h00</p>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
          Baraka Snack &amp; Friture Halal • Tous droits réservés • Bruxelles, Belgique
        </div>
      </footer>

      {/* Slide-over Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
              {/* Cart Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-orange-100 rounded-2xl text-orange-600">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-xl text-slate-900">Votre Panier</h2>
                    <p className="text-xs text-slate-500">{totalItems} article{totalItems > 1 ? 's' : ''}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20">
                    <span className="text-6xl mb-4 block">🛒</span>
                    <h3 className="font-extrabold text-lg text-slate-800 mb-1">Votre panier est vide</h3>
                    <p className="text-sm text-slate-500 mb-6">Ajoutez de délicieux articles du menu pour commander !</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-3 bg-orange-600 text-white rounded-2xl font-bold text-sm shadow-md hover:bg-orange-700 transition"
                    >
                      Voir le menu
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{item.emoji}</span>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                          <span className="text-xs font-bold text-orange-600">{(item.price * item.qty).toFixed(2)} €</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-1 shadow-xs">
                        <button 
                          onClick={() => updateQty(item.id, -1)}
                          className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center text-slate-700 hover:bg-red-100 hover:text-red-600 transition"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center font-extrabold text-sm">{item.qty}</span>
                        <button 
                          onClick={() => updateQty(item.id, 1)}
                          className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center text-slate-700 hover:bg-orange-100 hover:text-orange-600 transition"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-100 bg-slate-50">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-slate-600">Total à payer</span>
                    <span className="font-extrabold text-2xl text-orange-600">{totalPrice.toFixed(2)} €</span>
                  </div>
                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full py-4 bg-green-500 text-white rounded-2xl font-bold text-base hover:bg-green-600 transition shadow-lg shadow-green-500/30 flex items-center justify-center gap-2"
                  >
                    <Phone className="h-5 w-5" /> Commander via WhatsApp
                  </button>
                  <p className="text-[11px] text-center text-slate-400 mt-3">
                    Vous serez redirigé vers WhatsApp pour finaliser votre commande directement avec le restaurant.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App;