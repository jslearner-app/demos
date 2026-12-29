import React, { useState } from 'react'
import { Phone, MapPin, Star, Clock, ShoppingBag, Plus, Minus, X, Check, Menu, ExternalLink, Sparkles, Utensils, Flame, Heart, ArrowRight } from 'lucide-react'

export default App

function App() {
  const [activeCategory, setActiveCategory] = useState('urgences')
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [orderSubmitted, setOrderSubmitted] = useState(false)

  const services = [
    {
      id: 'urgences',
      name: 'Urgences 24/7',
      items: [
        { id: 1, name: 'Dépannage Fuite d’Eau', desc: 'Intervention rapide pour fuite visible ou encastrée', price: 95, icon: '💧' },
        { id: 2, name: 'Débouchage WC / Égouts', desc: 'Curage haute pression et désengorgement canalisation', price: 120, icon: '🪠' },
        { id: 3, name: 'Panne Chaudière Gaz', desc: 'Diagnostic et remise en route de chauffage central', price: 140, icon: '🔥' },
      ]
    },
    {
      id: 'installation',
      name: 'Installations & Rénovations',
      items: [
        { id: 4, name: 'Remplacement Chauffe-eau', desc: 'Installation boiler électrique ou thermodynamique', price: 250, icon: '⚡' },
        { id: 5, name: 'Pose Sanitaires & Douche', desc: 'Montage WC, lavabo, robinetterie design', price: 180, icon: '🚿' },
        { id: 6, name: 'Rénovation Salle de Bain', desc: 'Plomberie complète et raccordements neufs', price: 450, icon: '🛁' },
      ]
    },
    {
      id: 'entretien',
      name: 'Entretien & Contrôle',
      items: [
        { id: 7, name: 'Entretien Chaudière Annuel', desc: 'Attestation officielle et réglage optimal', price: 110, icon: '🛠️' },
        { id: 8, name: 'Détartrage Boiler', desc: 'Nettoyage cuve et résistance anti-calcaire', price: 130, icon: '✨' },
        { id: 9, name: 'Contrôle Étanchéité Gaz', desc: 'Test de sécurité et certificat de conformité', price: 90, icon: '🔍' },
      ]
    }
  ]

  const reviews = [
    { name: 'Marc D.', location: 'Watermael-Boitsfort', text: 'Arrivés en moins de 30 minutes un dimanche soir pour une fuite importante sous l’évier. Efficaces, propres et honnêtes sur les prix. Recommandés à 100% !', stars: 5 },
    { name: 'Sophie V.', location: 'Ixelles', text: 'Remplacement complet de notre chaudière gaz. Travail soigné et explications claires. Super service par les Frères Plombiers !', stars: 5 },
    { name: 'Jean-Pierre L.', location: 'Uccle', text: 'Débouchage de canalisation coriace réglé en un tour de main. Matériel pro et sympathie au rendez-vous.', stars: 5 },
  ]

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { ...item, qty: 1 }]
    })
    setIsCartOpen(true)
  }

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta
        return newQty > 0 ? { ...item, qty: newQty } : null
      }
      return item
    }).filter(Boolean))
  }

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-white block">Plombier brothers</span>
              <span className="text-xs text-blue-400 font-medium tracking-wide">Dépannage & Rénovation 24/7</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-blue-400 transition">Services & Tarifs</a>
            <a href="#about" className="hover:text-blue-400 transition">Pourquoi nous ?</a>
            <a href="#reviews" className="hover:text-blue-400 transition">Avis Clients</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-slate-800 border border-slate-700 hover:border-blue-500 text-slate-200 transition"
              title="Devis / Panier"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-blue-600 text-white rounded-full text-xs font-bold flex items-center justify-center shadow">
                  {cart.reduce((sum, i) => sum + i.qty, 0)}
                </span>
              )}
            </button>

            <a 
              href="tel:0483594556"
              className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-bold transition shadow-lg shadow-blue-600/30"
            >
              <Phone className="w-4 h-4" />
              <span>0483 59 45 56</span>
            </a>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-6 space-y-4">
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-medium text-slate-200">Services & Tarifs</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-medium text-slate-200">Pourquoi nous ?</a>
            <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-medium text-slate-200">Avis Clients</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-medium text-slate-200">Contact</a>
            <a href="tel:0483594556" className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-bold">
              <Phone className="w-5 h-5" /> Appeler le 0483 59 45 56
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold">
                <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-ping" />
                Intervention rapide à Bruxelles & Watermael-Boitsfort
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.1]">
                Urgence Plomberie & Chauffage <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">24h/7j</span>
              </h1>

              <p className="text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0">
                Fuite d’eau, chaudière en panne ou canalisation bouchée ? Les <strong className="text-white">Plombier brothers</strong> interviennent chez vous en moins de 30 minutes avec un devis transparent.
              </p>

              {/* Rating Badge */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-2xl shadow-xl">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="font-bold text-white ml-2">5.0</span>
                  <span className="text-slate-400 text-sm">(18 avis Google)</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Check className="w-5 h-5 text-emerald-400" /> Agrée assurances
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <a 
                  href="tel:0483594556"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold px-8 py-4 rounded-2xl shadow-xl shadow-blue-600/30 text-lg transition transform hover:-translate-y-0.5"
                >
                  <Phone className="w-5 h-5" />
                  Appeler d'Urgence
                </a>

                <a 
                  href="https://wa.me/32483594556?text=Bonjour,%20j'ai%20besoin%20d'un%20plombier%20en%20urgence."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/30 text-lg transition transform hover:-translate-y-0.5"
                >
                  <Sparkles className="w-5 h-5" />
                  WhatsApp Direct
                </a>
              </div>
            </div>

            {/* Hero Card / Visual */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 opacity-30 blur-xl" />
                <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
                  <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-xl">
                        👨‍🔧
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-lg">Intervention Rapide</h3>
                        <p className="text-sm text-slate-400">Garanti sans surprise</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/20">
                      En ligne 24/7
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3 text-sm text-slate-300">
                      <div className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">✓</div>
                      <div><strong className="text-white">Déplacement immédiat</strong> à Watermael-Boitsfort et Bruxelles-Capitale.</div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-slate-300">
                      <div className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">✓</div>
                      <div><strong className="text-white">Tarifs transparents</strong> annoncés avant chaque intervention.</div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-slate-300">
                      <div className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">✓</div>
                      <div><strong className="text-white">Matériel de qualité professionnelle</strong> pour réparations durables.</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800">
                    <a href="#services" className="flex items-center justify-between text-blue-400 hover:text-blue-300 font-bold text-sm">
                      <span>Découvrir nos services & tarifs</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services & Tarifs Section */}
      <section id="services" className="py-24 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white">Nos Prestations & Tarifs</h2>
            <p className="text-slate-400">Sélectionnez un service pour l'ajouter à votre demande de devis instantané ou appelez-nous directement.</p>
            
            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 pt-6">
              {services.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-3 rounded-xl font-bold text-sm transition ${
                    activeCategory === cat.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Service Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.find(c => c.id === activeCategory)?.items.map(item => (
              <div key={item.id} className="bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 flex flex-col justify-between transition group shadow-xl">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl p-3 bg-slate-800/80 rounded-2xl border border-slate-700/50 group-hover:scale-110 transition">
                      {item.icon}
                    </span>
                    <span className="text-2xl font-black text-blue-400">
                      {item.price} €
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-sm text-slate-400 mb-6">{item.desc}</p>
                </div>
                
                <button
                  onClick={() => addToCart(item)}
                  className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white font-bold text-sm flex items-center justify-center gap-2 transition border border-slate-700 hover:border-transparent"
                >
                  <Plus className="w-4 h-4" />
                  Ajouter au devis
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-24 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-blue-400 font-bold uppercase tracking-wider text-sm">Expertise & Confiance</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white">Pourquoi faire appel aux Plombier brothers ?</h2>
              <p className="text-slate-300">
                Basés à Watermael-Boitsfort, nous intervenons dans toute la région bruxelloise pour tous vos travaux de plomberie urgente, de chauffage et de rénovation. Notre philosophie : du travail propre, rapide et au juste prix.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
                  <div className="text-2xl font-black text-blue-400 mb-1">30 min</div>
                  <div className="text-sm text-slate-300 font-medium">Temps moyen d'intervention en urgence</div>
                </div>
                <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
                  <div className="text-2xl font-black text-blue-400 mb-1">100%</div>
                  <div className="text-sm text-slate-300 font-medium">Garantie sur toutes nos réparations</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-900/20 to-slate-900 p-8 rounded-3xl border border-slate-800 space-y-6">
              <h3 className="text-2xl font-bold text-white">Zone d'intervention principale</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Av. des Tritons 38, 1170 Watermael-Boitsfort, Belgique. Nous couvrons l'ensemble des communes de Bruxelles et sa périphérie (Ixelles, Uccle, Auderghem, Woluwe, etc.).
              </p>
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Av.+des+Tritons+38,+1170+Watermael-Boitsfort"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl transition shadow-lg shadow-blue-600/30 text-sm"
                >
                  <MapPin className="w-4 h-4" />
                  Ouvrir l'itinéraire Google Maps
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white">Ce que disent nos clients</h2>
            <div className="flex items-center justify-center gap-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>
              <span className="font-bold text-white text-lg ml-1">5.0 / 5</span>
              <span className="text-slate-400 text-sm">(18 avis vérifiés Google)</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((rev, index) => (
              <div key={index} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex text-amber-400">
                    {[...Array(rev.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 italic text-sm leading-relaxed">"{rev.text}"</p>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white">{rev.name}</h4>
                    <span className="text-xs text-slate-400">{rev.location}</span>
                  </div>
                  <span className="text-xs px-2.5 py-1 bg-blue-500/10 text-blue-400 font-semibold rounded-full border border-blue-500/20">
                    Avis Google
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 border-t border-slate-800 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-slate-800">
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                  <Flame className="w-5 h-5" />
                </div>
                <span className="text-xl font-black text-white">Plombier brothers</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Votre artisan plombier de confiance pour tous dépannages urgents, entretiens de chaudières et installations sanitaires à Bruxelles.
              </p>
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <span>⭐ 5.0 (18 avis Google)</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-white font-bold text-lg">Coordonnées & Adresse</h3>
              <div className="space-y-3 text-sm text-slate-300">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span>Av. des Tritons 38, 1170 Watermael-Boitsfort, Belgique</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                  <a href="tel:0483594556" className="hover:text-blue-400 font-bold text-white">0483 59 45 56</a>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-400 shrink-0" />
                  <span>Disponible 24h/24 et 7j/7 pour urgences</span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-white font-bold text-lg">Action Rapide</h3>
              <p className="text-slate-400 text-sm">Besoin d'un dépannage immédiat en urgence ? Appelez-nous directement ou contactez-nous par WhatsApp.</p>
              <div className="flex flex-col gap-3">
                <a 
                  href="tel:0483594556" 
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 px-4 rounded-xl font-bold transition text-sm shadow-lg shadow-blue-600/30"
                >
                  <Phone className="w-4 h-4" /> 0483 59 45 56
                </a>
                <a 
                  href="https://wa.me/32483594556" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3 px-4 rounded-xl font-bold transition text-sm"
                >
                  <Sparkles className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>© {new Date().getFullYear()} Plombier brothers. Tous droits réservés.</p>
            <p>Watermael-Boitsfort, Bruxelles, Belgique</p>
          </div>
        </div>
      </footer>

      {/* Cart / Devis Slide-over Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />
          
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col">
              
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-600/20 text-blue-400 rounded-xl">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-lg">Votre Demande de Devis</h3>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="text-4xl">🪠</div>
                    <p className="text-slate-400">Aucun service sélectionné pour l'instant.</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm"
                    >
                      Voir les services
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-800/60 border border-slate-700/50">
                      <div className="space-y-1">
                        <h4 className="font-bold text-white text-sm">{item.name}</h4>
                        <span className="text-blue-400 font-semibold text-xs">{item.price} €</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQty(item.id, -1)} className="p-1.5 rounded-lg bg-slate-700 text-slate-200 hover:bg-slate-600">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-bold text-sm w-6 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-1.5 rounded-lg bg-slate-700 text-slate-200 hover:bg-slate-600">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-800 bg-slate-900/90 space-y-4">
                  <div className="flex items-center justify-between text-lg font-black text-white">
                    <span>Estimation Totale :</span>
                    <span className="text-blue-400">{cartTotal} €*</span>
                  </div>
                  <p className="text-xs text-slate-400">*Prix indicatif hors TVA et pièces spécifiques. Confirmation par téléphone.</p>

                  <div className="space-y-2 pt-2">
                    <a
                      href={`https://wa.me/32483594556?text=${encodeURIComponent(`Bonjour, je souhaite un devis pour:\n` + cart.map(i => `- ${i.qty}x ${i.name} (${i.price * i.qty}€)`).join('\n') + `\nTotal estimé: ${cartTotal}€`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-xl font-bold text-sm transition shadow-lg shadow-emerald-600/30"
                    >
                      <Sparkles className="w-4 h-4" /> Commander / Valider via WhatsApp
                    </a>
                    
                    <a
                      href="tel:0483594556"
                      className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl font-bold text-sm transition shadow-lg shadow-blue-600/30"
                    >
                      <Phone className="w-4 h-4" /> Appeler le 0483 59 45 56
                    </a>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  )
}