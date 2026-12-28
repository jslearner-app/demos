import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Star, 
  Clock, 
  ShoppingBag, 
  Plus, 
  Minus, 
  X, 
  Check, 
  Menu, 
  ExternalLink, 
  Sparkles, 
  Utensils, 
  Flame, 
  Heart, 
  ArrowRight 
} from 'lucide-react';

const services = [
  { id: 1, category: 'depannage', name: 'Urgence Fuite d\'Eau 24/7', price: 95, desc: 'Intervention rapide en urgence pour canalisations percées ou fuites visibles.', icon: '💧' },
  { id: 2, category: 'chauffage', name: 'Entretien Chaudière Gaz/Mazout', price: 120, desc: 'Contrôle annuel obligatoire, nettoyage du brûleur et attestation légale.', icon: '🔥' },
  { id: 3, category: 'depannage', name: 'Débouchage WC & Égouts', price: 110, desc: 'Hydrocurage haute pression et débouchage mécanique rapide.', icon: '🪠' },
  { id: 4, category: 'chauffage', name: 'Réparation Pompe à Chaleur', price: 150, desc: 'Diagnostic complet et dépannage de votre système thermodynamique.', icon: '⚡' },
  { id: 5, category: 'installation', name: 'Installation Chauffe-eau / Boiler', price: 290, desc: 'Pose et raccordement de votre nouveau ballon d\'eau chaude.', icon: '🛁' },
  { id: 6, category: 'installation', name: 'Rénovation Complète Salle de Bain', price: 850, desc: 'Installation sanitaire complète, robinetterie et évacuations.', icon: '🚿' },
];

const reviews = [
  { name: "Marc D.", city: "Vilvoorde", text: "Intervenu en moins de 30 minutes pour une fuite importante un samedi soir. Efficace, honnête et prix très correct. Je recommande vivement !", rating: 5 },
  { name: "Sophie V.", city: "Bruxelles", text: "Entretien de chaudière impeccable. Technicien ponctuel, sympathique et qui a pris le temps de m'expliquer le fonctionnement. Top !", rating: 5 },
  { name: "Jean-Pierre L.", city: "Grimbergen", text: "Débouchage de canalisation coriace réglé en un rien de temps. Matériel pro et propreté irréprochable après intervention.", rating: 5 }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  const addToCart = (service) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === service.id);
      if (existing) {
        return prev.map(item => item.id === service.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...service, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-tr from-orange-600 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-600/30">
              <Flame className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white block">Erk Belgium</span>
              <span className="text-xs text-orange-400 font-medium uppercase tracking-wider">Plombier • Chauffagiste • Loodgieter</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-300">
            <a href="#services" className="hover:text-orange-400 transition-colors">Services & Tarifs</a>
            <a href="#about" className="hover:text-orange-400 transition-colors">Pourquoi Nous</a>
            <a href="#reviews" className="hover:text-orange-400 transition-colors">Avis Google</a>
            <a href="#contact" className="hover:text-orange-400 transition-colors">Contact</a>
          </nav>

          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 transition"
              aria-label="Panier / Devis"
            >
              <ShoppingBag className="w-5 h-5 text-orange-400" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-orange-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cart.reduce((a, b) => a + b.qty, 0)}
                </span>
              )}
            </button>

            <a 
              href="tel:0472132254" 
              className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-orange-600/30 transition transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>0472 13 22 54</span>
            </a>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200 hover:text-orange-400">Services & Tarifs</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200 hover:text-orange-400">Pourquoi Nous</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200 hover:text-orange-400">Avis Google</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200 hover:text-orange-400">Contact & Adresse</a>
            <div className="pt-2">
              <a 
                href="tel:0472132254" 
                className="flex items-center justify-center space-x-2 w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 rounded-xl shadow-lg"
              >
                <Phone className="w-5 h-5" />
                <span>Appeler le 0472 13 22 54</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              {/* Google Rating Badge */}
              <div className="inline-flex items-center space-x-3 bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-full shadow-inner">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-200">
                  4.9 / 5 sur Google <span className="text-slate-400 font-normal">(207 avis)</span>
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
                Dépannage Urgences & Chauffage <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">24h/24 & 7j/7</span> à Vilvoorde & Bruxelles
              </h1>

              <p className="text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0">
                Plombier et Chauffagiste agréé (loodgieter). Intervention rapide en moins de 30 minutes pour fuites, chaudières en panne et débouchages. Devis gratuit et transparent.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a 
                  href="tel:0472132254" 
                  className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white text-lg font-bold px-8 py-4 rounded-2xl shadow-xl shadow-orange-600/30 transition transform hover:-scale-105"
                >
                  <Phone className="w-5 h-5 animate-bounce" />
                  <span>Appeler: 0472 13 22 54</span>
                </a>
                
                <a 
                  href="https://wa.me/32472132254?text=Bonjour,%20j'ai%20besoin%20d'un%20dépannage%20urgent." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-emerald-600 hover:bg-emerald-500 text-white text-lg font-bold px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/30 transition transform hover:-scale-105"
                >
                  <span>WhatsApp Direct</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 text-center lg:text-left">
                <div>
                  <div className="text-2xl font-black text-orange-400">30 min</div>
                  <div className="text-xs text-slate-400 mt-1">Intervention rapide</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-orange-400">100%</div>
                  <div className="text-xs text-slate-400 mt-1">Garantie & Agréé</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-orange-400">24 / 7</div>
                  <div className="text-xs text-slate-400 mt-1">Urgences & Fêtes</div>
                </div>
              </div>
            </div>

            {/* Hero Quick Booking Box */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-orange-600/20 text-orange-400 text-xs font-bold px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider">
                  Disponible Maintenant
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">Demande de Rappel ou Devis</h3>
                <p className="text-slate-400 text-sm mb-6">Remplissez ce formulaire rapide, nous vous rappelons instantanément.</p>
                
                {bookingSuccess ? (
                  <div className="bg-emerald-950/50 border border-emerald-500/50 rounded-2xl p-6 text-center space-y-3">
                    <div className="w-12 h-12 bg-emerald-500 text-slate-950 rounded-full flex items-center justify-center mx-auto font-bold text-xl">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-white text-lg">Demande bien reçue !</h4>
                    <p className="text-sm text-emerald-300">Un technicien Erk Belgium vous contacte en moins de 3 minutes au numéro indiqué.</p>
                    <button 
                      onClick={() => setBookingSuccess(false)}
                      className="text-xs text-orange-400 underline font-semibold mt-2"
                    >
                      Faire une autre demande
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setBookingSuccess(true); }} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Votre Nom</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Ex: Jean Dupont" 
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Téléphone</label>
                      <input 
                        type="tel" 
                        required 
                        placeholder="Ex: 0472 00 00 00" 
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Type de Problème</label>
                      <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 text-sm">
                        <option>Fuite d'eau urgente</option>
                        <option>Chaudière en panne</option>
                        <option>WC / Canalisation bouchée</option>
                        <option>Entretien chaudière</option>
                        <option>Autre installation sanitaire</option>
                      </select>
                    </div>
                    <button 
                      type="submit" 
                      className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-600/30 transition flex items-center justify-center space-x-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Être rappelé immédiatement</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services & Tarifs Section */}
      <section id="services" className="py-20 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Nos Prestations & Tarifs Transparents</h2>
            <p className="text-slate-400">Plombier Chauffagiste Loodgieter qualifié à Vilvoorde. Choisissez vos services pour estimer votre intervention ou contactez-nous directement.</p>
            
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {[
                { id: 'all', label: 'Tous les services' },
                { id: 'depannage', label: 'Dépannage & Fuites' },
                { id: 'chauffage', label: 'Chauffage & Chaudières' },
                { id: 'installation', label: 'Installations & Sanitaires' },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-sm transition ${
                    activeCategory === cat.id 
                      ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30' 
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => (
              <div key={service.id} className="bg-slate-900 border border-slate-800 hover:border-orange-500/50 rounded-2xl p-6 flex flex-col justify-between transition group shadow-lg">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl p-3 bg-slate-800/80 rounded-2xl group-hover:scale-110 transition">{service.icon}</span>
                    <span className="text-2xl font-black text-orange-400">à partir de {service.price}€</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                  <p className="text-slate-400 text-sm mb-6">{service.desc}</p>
                </div>
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-400 flex items-center space-x-1">
                    <Check className="w-3.5 h-3.5" /> <span>Garantie 1 an</span>
                  </span>
                  <button 
                    onClick={() => addToCart(service)}
                    className="bg-slate-800 hover:bg-orange-600 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-sm font-bold transition flex items-center space-x-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Ajouter au devis</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us / About */}
      <section id="about" className="py-20 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-orange-600/10 border border-orange-500/30 text-orange-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Expertise & Proximité
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                Erk Belgium : Votre Plombier Chauffagiste Loodgieter de confiance à Vilvoorde
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Basés au cœur de Vilvoorde (Hondenbergstraat 5), nous intervenons rapidement dans toute la région bruxelloise et le Brabant flamand. Forts de nombreuses années d'expérience, nous traitons aussi bien les urgences absolues (fuite d'eau, canalisation bouchée, panne totale de chauffage) que les installations complexes.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {[
                  "Tarifs clairs et annoncés à l'avance",
                  "Agréé toutes marques de chaudières",
                  "Matériel professionnel haute précision",
                  "Intervention rapide 7j/7 et jours fériés"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <Check className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-tr from-orange-600/20 to-amber-500/10 border border-orange-500/30 rounded-3xl p-8 lg:p-10 relative">
              <div className="absolute -top-4 -right-4 bg-orange-600 text-white font-black text-xs px-4 py-2 rounded-xl shadow-lg">
                ⭐ 4.9/5 Google
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Besoin d'un dépannage immédiat ?</h3>
              <p className="text-slate-300 text-sm mb-8">
                Ne laissez pas une petite fuite se transformer en dégât des eaux majeur. Nos techniciens sont en route dans votre secteur.
              </p>
              <div className="space-y-4">
                <a 
                  href="tel:0472132254" 
                  className="w-full flex items-center justify-center space-x-3 bg-white hover:bg-slate-100 text-slate-950 font-extrabold py-4 rounded-2xl shadow-xl transition"
                >
                  <Phone className="w-5 h-5 text-orange-600" />
                  <span>0472 13 22 54</span>
                </a>
                <a 
                  href="https://wa.me/32472132254?text=Bonjour,%20je%20souhaite%20planifier%20une%20intervention." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-4 rounded-2xl shadow-xl transition"
                >
                  <span>Discuter sur WhatsApp</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section id="reviews" className="py-20 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-1 bg-amber-400/10 border border-amber-400/30 text-amber-400 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>Avis Vérifiés Google (207 avis)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Ce que disent nos clients</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((rev, index) => (
              <div key={index} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative flex flex-col justify-between shadow-lg">
                <div className="space-y-4">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 italic text-sm">"{rev.text}"</p>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-sm">{rev.name}</h4>
                    <span className="text-xs text-slate-400">{rev.city}</span>
                  </div>
                  <span className="text-xs bg-slate-800 text-orange-400 px-2.5 py-1 rounded-lg font-semibold">Client Google</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer & Contact */}
      <footer id="contact" className="bg-slate-950 border-t border-slate-800 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center">
                  <Flame className="w-6 h-6 text-white" />
                </div>
                <span className="font-extrabold text-lg text-white">Erk Belgium</span>
              </div>
              <p className="text-slate-400 text-sm">
                Plombier, Chauffagiste et Loodgieter professionnel à votre service pour toutes urgences et installations.
              </p>
              <div className="flex text-amber-400 pt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <span className="text-xs text-slate-300 ml-2 font-bold">4.9 / 5 (207 avis)</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-white font-bold text-base">Coordonnées & Adresse</h3>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <span>Hondenbergstraat 5,<br />1800 Vilvoorde, Belgium</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                  <a href="tel:0472132254" className="font-bold text-white hover:text-orange-400">0472 13 22 54</a>
                </div>
              </div>
              <a 
                href="https://maps.google.com/?q=Hondenbergstraat+5,+1800+Vilvoorde" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-orange-400 border border-slate-800 px-4 py-2 rounded-xl transition"
              >
                <span>Itinéraire Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="space-y-4">
              <h3 className="text-white font-bold text-base">Horaires d'Intervention</h3>
              <div className="space-y-2 text-sm text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Urgences 24/7 :</span>
                  <span className="font-bold text-emerald-400">Disponible</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Lundi - Dimanche :</span>
                  <span className="font-bold text-white">00:00 - 23:59</span>
                </div>
                <p className="text-xs text-slate-500 pt-2">Intervention rapide de jour comme de nuit, week-ends et jours fériés inclus.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-white font-bold text-base">Zones Desservies</h3>
              <p className="text-sm text-slate-400">Vilvoorde, Bruxelles, Grimbergen, Machelen, Zaventem, Strombeek-Bever, Meise et environs.</p>
              <div className="pt-2">
                <a 
                  href="tel:0472132254" 
                  className="block text-center bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition text-sm"
                >
                  Appeler en Urgence
                </a>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Erk Belgium Plombier Chauffagiste loodgieter. Tous droits réservés.</p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <span className="hover:text-slate-400 cursor-pointer">Mentions légales</span>
              <span className="hover:text-slate-400 cursor-pointer">Politique de confidentialité</span>
              <span className="hover:text-slate-400 cursor-pointer">Agréments</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart / Estimate Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity" onClick={() => setCartOpen(false)}></div>
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col">
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-orange-500" />
                  <h3 className="font-bold text-white text-lg">Votre Estimation / Devis</h3>
                </div>
                <button onClick={() => setCartOpen(false)} className="text-slate-400 hover:text-white p-2">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-500">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <p className="text-slate-400">Aucun service sélectionné pour le moment.</p>
                    <button 
                      onClick={() => setCartOpen(false)}
                      className="text-xs bg-orange-600 text-white font-bold px-4 py-2 rounded-xl"
                    >
                      Voir les services
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                      <div className="flex-1 pr-4">
                        <h4 className="font-bold text-white text-sm">{item.name}</h4>
                        <span className="text-orange-400 text-xs font-semibold">{item.price}€ / unité</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => updateQty(item.id, -1)}
                          className="w-7 h-7 bg-slate-800 rounded-lg flex items-center justify-center text-slate-300 hover:bg-slate-700"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-bold text-sm text-white">{item.qty}</span>
                        <button 
                          onClick={() => updateQty(item.id, 1)}
                          className="w-7 h-7 bg-slate-800 rounded-lg flex items-center justify-center text-slate-300 hover:bg-slate-700"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-800 bg-slate-950 space-y-4">
                  <div className="flex items-center justify-between text-base">
                    <span className="text-slate-400">Estimation totale :</span>
                    <span className="text-2xl font-black text-orange-400">{totalPrice}€ *</span>
                  </div>
                  <p className="text-xs text-slate-500">* Prix indicatif hors TVA et pièces spécifiques éventuelles. Confirmation par téléphone.</p>
                  
                  <div className="space-y-2 pt-2">
                    <a 
                      href="tel:0472132254" 
                      className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-600/30"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Confirmer par Téléphone (0472 13 22 54)</span>
                    </a>
                    <a 
                      href={`https://wa.me/32472132254?text=Bonjour,%20je%20souhaite%20valider%20un%20devis%20estimé%20à%20${totalPrice}€.`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl shadow-lg"
                    >
                      <span>Envoyer le devis sur WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}