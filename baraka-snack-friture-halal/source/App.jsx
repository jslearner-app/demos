import { useState } from 'react'
import { Phone, MapPin, Star, Clock, ShoppingBag, Menu, ArrowRight, Flame } from 'lucide-react'

const WHATSAPP = 'https://wa.me/32471581422?text=Salut%20Baraka%2C%20je%20souhaite%20commander'
const TEL = 'tel:0471581422'
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Bd+Maurice+Lemonnier+32,+1000+Bruxelles,+Belgium'

const categories = ['Tous', 'Burgers', 'Fritures', 'Poulet', 'Boissons']
const menu = [
  { cat: 'Burgers', name: 'Baraka Burger Halal', price: 8.50, emoji: '🍔', desc: 'Steak halal, fromage, sauce maison' },
  { cat: 'Burgers', name: 'Crispy Chicken Burger', price: 7.50, emoji: '🍗', desc: 'Poulet croustillant, laitue, mayo' },
  { cat: 'Fritures', name: 'Frites Maison', price: 3.00, emoji: '🍟', desc: 'Frites belges croustillantes' },
  { cat: 'Fritures', name: 'Frites Truffées', price: 4.50, emoji: '🍟', desc: 'Frites, huile de truffe, parmesan' },
  { cat: 'Poulet', name: 'Ailes de Poulet Halal', price: 6.00, emoji: '🍗', desc: '6 ailes épicées halal' },
  { cat: 'Poulet', name: 'Tenders Halal', price: 5.50, emoji: '🍗', desc: '4 tenders croustillants' },
  { cat: 'Boissons', name: 'Coca-Cola 33cl', price: 2.00, emoji: '🥤', desc: 'Bien frais' },
  { cat: 'Boissons', name: 'Eau minérale 50cl', price: 1.50, emoji: '💧', desc: 'Pétillante ou plate' },
]

const reviews = [
  { name: 'Amine B.', place: 'Bruxelles', rating: 5, text: 'Le meilleur snack halal du centre. Frites parfaites et accueil chaleureux !' },
  { name: 'Sarah L.', place: 'Saint-Gilles', rating: 5, text: 'Commande rapide via WhatsApp, burger énorme et vraiment halal. Je recommande.' },
  { name: 'Youssef M.', place: 'Bruxelles', rating: 4, text: 'Bon rapport qualité-prix. Le poulet est bien assaisonné et livré chaud.' },
]

function App() {
  const [tab, setTab] = useState('Tous')
  const [cart, setCart] = useState(0)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Flame className="h-8 w-8 text-orange-600" />
              <span className="font-extrabold text-xl tracking-tight text-orange-900">Baraka Snack &amp; Friture</span>
              <span className="text-xs font-bold uppercase tracking-widest text-red-600">Halal</span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              {['Accueil', 'Menu', 'Avis', 'Contact'].map((s) => (
                <a key={s} href={`#${s.toLowerCase()}`} className="hover:text-orange-600 transition">{s}</a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <a href={TEL} className="hidden sm:block px-4 py-2 bg-orange-600 text-white rounded-lg font-bold text-sm hover:bg-orange-700 transition shadow-lg shadow-orange-200">Appeler</a>
              <a href={WHATSAPP} className="px-4 py-2 bg-green-500 text-white rounded-lg font-bold text-sm hover:bg-green-600 transition flex items-center gap-2"><Phone className="h-4 w-4" /> WhatsApp</a>
              <button className="md:hidden p-2"><Menu className="h-6 w-6" /></button>
            </div>
          </div>
        </div>
      </nav>

      <section id="accueil" className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-orange-900 via-red-900 to-rose-900 text-white shadow-2xl">
            <div className="relative p-8 md:p-16 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-bold uppercase tracking-wider mb-6 border border-white/30">
                <Star className="h-4 w-4 text-yellow-300" />
                <span className="text-yellow-300">4.4</span> <span className="text-white/70">(868 avis Google)</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
                Le meilleur<span className="text-orange-400"> snack halal</span><br />
                à Bruxelles 🍔🍟🥤
              </h1>
              <p className="text-lg md:text-xl text-orange-100 mb-8 max-w-xl mx-auto md:mx-0">
                Bd Maurice Lemonnier 32, 1000 Bruxelles — Burgers, fritures et poulet halal frais, préparé minute.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <a href={WHATSAPP} className="px-6 py-4 bg-green-500 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-green-600 transition shadow-xl shadow-green-200"><Phone className="h-5 w-5" /> Commander WhatsApp</a>
                <a href={TEL} className="px-6 py-4 bg-white text-orange-900 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-orange-50 transition shadow-xl"><Phone className="h-5 w-5" /> Appeler maintenant</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-extrabold">Notre menu halal</h2>
            <ShoppingBag className="h-8 w-8 text-orange-600" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8">
            {categories.map((c) => (
              <button key={c} onClick={() => setTab(c)} className={`px-5 py-2 rounded-full text-sm font-medium transition ${tab === c ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'}`}>{c}</button>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {menu.filter((i) => tab === 'Tous' || i.cat === tab).map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-2xl">{item.emoji}</span>
                  <span className="font-bold text-orange-600">{item.price.toFixed(2)} €</span>
                </div>
                <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                <p className="text-sm text-slate-500 mb-4">{item.desc}</p>
                <button onClick={() => setCart(cart + 1)} className="w-full py-2 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-orange-600 transition">Ajouter <ArrowRight className="h-4 w-4 ml-1 inline" /></button>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center"><span className="text-slate-400 text-sm">Panier: {cart} article{cart > 1 ? 's' : ''}</span></div>
        </div>
      </section>

      <section id="avis" className="py-16 px-4 bg-slate-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-12">Ce que nos clients disent</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`h-4 w-4 ${s <= r.rating ? 'text-amber-400' : 'text-slate-200'}`} />
                  ))}
                </div>
                <p className="text-slate-600 italic mb-4">"{r.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs">{r.name.charAt(0)}</div>
                  <div>
                    <div className="font-semibold text-sm">{r.name}</div>
                    <div className="text-xs text-slate-500">{r.place}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4"><MapPin className="h-5 w-5 text-orange-500" /><span className="font-bold text-lg">Baraka Snack &amp; Friture Halal</span></div>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">Bd Maurice Lemonnier 32, 1000 Bruxelles, Belgique</p>
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2 bg-orange-600 text-white rounded-lg font-bold text-sm inline-block hover:bg-orange-700 transition"><MapPin className="h-4 w-4" /> Itinéraire Google Maps</a>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <p className="text-slate-300 text-sm mb-2"><a href={TEL} className="text-orange-300 hover:underline flex items-center gap-2"><Phone className="h-4 w-4" /> 0471 58 14 22</a></p>
            <p className="text-slate-300 text-sm mb-2"><a href={WHATSAPP} className="text-green-400 hover:underline flex items-center gap-2"><Phone className="h-4 w-4" /> WhatsApp</a></p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Heures d'ouverture</h3>
            <div className="text-slate-300 text-sm space-y-1">
              <p><Clock className="h-4 w-4 inline mr-2 text-orange-500" />Lun–Jeu: 11h00 – 23h00</p>
              <p><Clock className="h-4 w-4 inline mr-2 text-orange-500" />Ven–Sam: 11h00 – 00h00</p>
              <p><Clock className="h-4 w-4 inline mr-2 text-orange-500" />Dim: 12h00 – 22h00</p>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
          Baraka Snack &amp; Friture Halal • Bruxelles, Belgique
        </div>
      </footer>
    </div>
  )
}

export default App;