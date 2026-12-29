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

const servicesData = {
  chauffage: [
    { id: 1, name: "Entretien Chaudière Gaz/Mazout", price: 120, emoji: "🔥", desc: "Contrôle légal complet, attestation incluse et nettoyage des brûleurs." },
    { id: 2, name: "Dépannage Chaudière Urgence", price: 95, emoji: "🚨", desc: "Intervention rapide 7j/7 pour panne de chauffage en hiver." },
    { id: 3, name: "Installation Thermostat Connecté", price: 180, emoji: "📱", desc: "Pose et configuration de thermostats intelligents (Nest, Tado, Netatmo)." },
  ],
  plomberie: [
    { id: 4, name: "Recherche & Réparation Fuite", price: 110, emoji: "💧", desc: "Détection thermique et acoustique sans dégâts majeurs." },
    { id: 5, name: "Débouchage WC / Égouts", price: 90, emoji: "🔧", desc: "Intervention haute pression pour canalisations récalcitrantes." },
    { id: 6, name: "Remplacement Robinet / Sanitaires", price: 140, emoji: "🚿", desc: "Fouriture et pose de mitigeurs, éviers ou WC suspendus." },
  ],
  salledebain: [
    { id: 7, name: "Rénovation Complète Douche", price: 1200, emoji: "🛁", desc: "Transformation baignoire en douche italienne moderne." },
    { id: 8, name: "Pose Chauffe-eau / Boiler", price: 350, emoji: "⚡", desc: "Installation de boiler électrique ou thermodynamique." },
  ]
};

const reviews = [
  { name: "Marc D.", city: "Schaerbeek", comment: "Intervention en moins d'une heure pour une fuite d'eau urgente un dimanche. Professionnel, propre et honnête sur les tarifs. Recommandé à 100% !", rating: 5 },
  { name: "Sarah V.", city: "Bruxelles", comment: "Entretien annuel de la chaudière fait avec un grand soin. Explications claires et conseils utiles pour faire des économies d'énergie.", rating: 5 },
  { name: "Jean-Pierre L.", city: "Evere", comment: "Excellent travail pour le débouchage de nos égouts. Équipement moderne et très sympathique.", rating: 4.5 }
];

export default App;

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('chauffage');
  const [cart, setCart] = useState([]);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === item.id);
      if (exists) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      return prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0);
    });
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-white block">MANOTHERM <span className="text-cyan-400">SRL</span></span>
              <span className="text-xs text-slate-400 font-medium">Plombier • Chauffagiste • Loodgieter</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-300">
            <a href="#services" className="hover:text-cyan-400 transition-colors">Services & Tarifs</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">À Propos</a>
            <a href="#reviews" className="hover:text-cyan-400 transition-colors">Avis Clients</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-4">
            <a 
              href="tel:0487154320" 
              className="hidden sm:flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 active:scale-95"
            >
              <Phone className="w-4 h-4 fill-slate-950" />
              <span>0487 15 43 20</span>
            </a>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-800 text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 p-4 space-y-3">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-300 font-medium">Services & Tarifs</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-300 font-medium">À Propos</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-300 font-medium">Avis Clients</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-300 font-medium">Contact</a>
            <a 
              href="tel:0487154320" 
              className="flex items-center justify-center gap-2 w-full bg-cyan-500 text-slate-950 py-3 rounded-xl font-bold"
            >
              <Phone className="w-4 h-4 fill-slate-950" />
              <span>Appeler 0487 15 43 20</span>
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/30 via-slate-950 to-slate-950 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              {/* Google Rating Badge */}
              <div className="inline-flex items-center gap-3 bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-full shadow-inner">
                <div className="flex items-center text-amber-400 gap-1">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="font-bold text-white">4.7</span>
                </div>
                <span className="text-slate-400 text-sm">|</span>
                <span className="text-slate-300 text-sm font-medium">Basé sur 20 avis Google vérifiés</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-white">
                Dépannage Urgence <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Plomberie & Chauffage
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0">
                Intervention rapide à Schaerbeek et dans toute la région de Bruxelles. Chauffagiste agréé & Loodgieter disponible 7j/7 pour vos pannes, fuites et entretiens.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href="tel:0487154320" 
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded-2xl font-black text-lg shadow-xl shadow-cyan-500/20 transition-all hover:scale-105"
                >
                  <Phone className="w-5 h-5 fill-slate-950" />
                  <span>Appeler: 0487 15 43 20</span>
                </a>

                <a 
                  href="https://wa.me/32487154320?text=Bonjour,%20j'ai%20besoin%20d'un%20dépannage%20en%20urgence." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-black text-lg shadow-xl shadow-emerald-600/20 transition-all hover:scale-105"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800/80 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                <div>
                  <div className="text-2xl font-bold text-cyan-400">7j / 7</div>
                  <div className="text-xs text-slate-400">Urgences & Interventions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-cyan-400">Bruxelles</div>
                  <div className="text-xs text-slate-400">& 19 communes</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-cyan-400">Agrée</div>
                  <div className="text-xs text-slate-400">Gaz & Chauffage</div>
                </div>
              </div>
            </div>

            {/* Hero Quick Quote / Service Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
                <div className="absolute -top-3 right-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                  Devis en Ligne
                </div>

                <h3 className="text-xl font-bold text-white mb-2">Besoin d'un service immédiat ?</h3>
                <p className="text-slate-400 text-sm mb-6">Sélectionnez vos besoins ci-dessous ou appelez directement.</p>

                <div className="space-y-3 mb-6">
                  {servicesData.chauffage.slice(0, 2).map(item => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-slate-950/60 border border-slate-800/80 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{item.emoji}</span>
                        <div>
                          <h4 className="font-semibold text-sm text-white">{item.name}</h4>
                          <span className="text-cyan-400 font-bold text-xs">€{item.price}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => addToCart(item)}
                        className="p-2 bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 rounded-xl transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">Total estimé panier</span>
                    <span className="text-xl font-bold text-cyan-400">€{totalPrice}</span>
                  </div>
                  <a 
                    href="tel:0487154320" 
                    className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-bold text-sm shadow transition-transform active:scale-95"
                  >
                    Réserver / Appeler
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services & Menu Section */}
      <section id="services" className="py-20 bg-slate-900/50 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-3">Nos Prestations & Tarifs</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white">Expertise Plomberie & Chauffage</h3>
            <p className="text-slate-400 mt-4">Transparence totale sur nos prix. Intervention rapide garantie par Manotherm Srl.</p>
          </div>

          {/* Category Tabs */}
          <div className="flex justify-center gap-2 sm:gap-4 mb-12 overflow-x-auto pb-2">
            {[
              { id: 'chauffage', label: '🔥 Chauffage & Chaudières' },
              { id: 'plomberie', label: '💧 Plomberie & Fuites' },
              { id: 'salledebain', label: '🛁 Sanitaires & Douche' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-6 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-all ${
                  activeCategory === tab.id 
                    ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20 scale-105' 
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid of Services */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData[activeCategory].map(item => (
              <div 
                key={item.id} 
                className="bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl p-3 bg-slate-950 rounded-2xl border border-slate-800 group-hover:scale-110 transition-transform">
                      {item.emoji}
                    </span>
                    <span className="text-2xl font-black text-cyan-400">€{item.price}</span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.name}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">{item.desc}</p>
                </div>

                <button 
                  onClick={() => addToCart(item)}
                  className="w-full py-3 bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter au devis</span>
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Cart Drawer / Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-cyan-500/50 rounded-3xl p-5 shadow-2xl shadow-cyan-500/20 max-w-sm w-full animate-bounce">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-cyan-400" />
              <span className="font-bold text-white">Mon Devis ({totalItems})</span>
            </div>
            <button onClick={() => setCart([])} className="text-slate-400 hover:text-white text-xs underline">Vider</button>
          </div>
          <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
            {cart.map(item => (
              <div key={item.id} className="flex items-center justify-between text-sm">
                <span className="text-slate-300 truncate pr-2">{item.qty}x {item.name}</span>
                <span className="font-bold text-cyan-400">€{item.price * item.qty}</span>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between mb-3">
            <span className="font-semibold text-slate-300">Total estimé:</span>
            <span className="text-xl font-black text-cyan-400">€{totalPrice}</span>
          </div>
          <a 
            href="tel:0487154320" 
            className="w-full block text-center py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-2xl shadow-lg transition-all"
          >
            Confirmer par Téléphone (0487 15 43 20)
          </a>
        </div>
      )}

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">À Propos de Manotherm Srl</h2>
              <h3 className="text-3xl sm:text-4xl font-black text-white">Votre artisan de confiance à Schaerbeek et Bruxelles</h3>
              <p className="text-slate-300 leading-relaxed">
                Situé au cœur de Schaerbeek, <strong className="text-white">Manotherm Srl</strong> met son expertise technique au service des particuliers et des professionnels. Que ce soit pour une installation complexe de chauffage central, un entretien annuel de chaudière ou une urgence plomberie en pleine nuit, nous intervenons avec professionnalisme et rapidité.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                  <Check className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white text-sm">Devis clair & transparent</h4>
                    <p className="text-xs text-slate-400">Pas de mauvaise surprise sur facture.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                  <Check className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white text-sm">Artisans Agréés</h4>
                    <p className="text-xs text-slate-400">Certifiés gaz et chauffage.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-slate-800 p-8 rounded-3xl relative">
              <div className="absolute top-4 right-4 bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>4.7 / 5 sur Google (20 avis)</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-6">Zone d'intervention</h4>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-cyan-400 shrink-0" />
                  <span><strong>Siège:</strong> Rue de la Consolation 3, 1030 Schaerbeek</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-cyan-400 shrink-0" />
                  <span><strong>Disponibilité:</strong> 24/7 pour les urgences dépannage</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-cyan-400 shrink-0" />
                  <span><strong>Téléphone direct:</strong> 0487 15 43 20</span>
                </li>
              </ul>
              <div className="mt-8">
                <a 
                  href="https://maps.google.com/?q=Rue+de+la+Consolation+3,+1030+Schaerbeek" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors"
                >
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>Voir sur Google Maps</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="reviews" className="py-20 bg-slate-900/50 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-1 text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Ce que disent nos clients</h2>
            <p className="text-slate-400 mt-2">Note moyenne de 4.7 / 5 basée sur 20 avis authentiques sur Google.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((rev, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl flex flex-col justify-between shadow-lg">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400 gap-0.5">
                      {[...Array(Math.floor(rev.rating))].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full">{rev.city}</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed italic">"{rev.comment}"</p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{rev.name}</span>
                  <span className="text-xs text-cyan-400 font-medium">Avis vérifié Google</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 pt-20 pb-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center font-bold text-slate-950">M</div>
                <span className="text-lg font-black tracking-tight text-white">MANOTHERM SRL</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Votre partenaire de référence à Schaerbeek et Bruxelles pour tous vos travaux de plomberie et chauffage.
              </p>
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <Star className="w-4 h-4 fill-cyan-400" />
                <span className="text-sm">4.7 / 5 (20 avis Google)</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm tracking-wider uppercase">Coordonnées</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                  <span>Rue de la Consolation 3, 1030 Schaerbeek, Belgique</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                  <a href="tel:0487154320" className="hover:text-cyan-400 font-bold text-white">0487 15 43 20</a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm tracking-wider uppercase">Horaires d'ouverture</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex justify-between">
                  <span>Lundi - Vendredi:</span>
                  <span className="text-white font-medium">08:00 - 19:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Samedi:</span>
                  <span className="text-white font-medium">09:00 - 18:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Urgences (7j/7):</span>
                  <span className="text-cyan-400 font-bold">24h/24</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm tracking-wider uppercase">Intervention Rapide</h4>
              <p className="text-sm text-slate-400">Besoin d'un dépannage immédiat en plomberie ou chauffage à Bruxelles ?</p>
              <a 
                href="tel:0487154320" 
                className="w-full block text-center py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow-lg transition-transform active:scale-95"
              >
                Appeler 0487 15 43 20
              </a>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>© {new Date().getFullYear()} Manotherm Srl. Tous droits réservés.</p>
            <div className="flex items-center gap-6">
              <a href="https://maps.google.com/?q=Rue+de+la+Consolation+3,+1030+Schaerbeek" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">Google Maps Directions</a>
              <a href="tel:0487154320" className="hover:text-slate-300">Urgence 0487 15 43 20</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}