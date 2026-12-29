import { useState } from 'react'
import { Phone, MapPin, Star, Clock, ShoppingBag, Plus, Minus, X, Check, Menu, ExternalLink, Sparkles, Utensils, Flame, Heart, ArrowRight } from 'lucide-react'

export default App

function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [orderSubmitted, setOrderSubmitted] = useState(false)

  const services = [
    { id: 1, name: 'Dépannage Urgence Fuite', category: 'emergency', price: 90, desc: 'Intervention rapide 7j/7 pour recherche et colmatage de fuite.', icon: '💧' },
    { id: 2, name: 'Débouchage WC & Canalisation', category: 'unclog', price: 110, desc: 'Hydrocurage haute pression et inspection caméra.', icon: '🔧' },
    { id: 3, name: 'Rénovation Salle de Bain Complète', category: 'renovation', price: 1500, desc: 'Installation sanitaire, carrelage, douche à l\'italienne.', icon: '🚿' },
    { id: 4, name: 'Entretien & Réparation Chaudière', category: 'heating', price: 140, desc: 'Contrôle technique agréé gaz et mazout, réglage.', icon: '🔥' },
    { id: 5, name: 'Remplacement Chauffe-eau / Boiler', category: 'heating', price: 350, desc: 'Pose et raccordement de votre nouveau ballon d\'eau chaude.', icon: '⚡' },
    { id: 6, name: 'Recherche de Fuite Non Destructive', category: 'emergency', price: 180, desc: 'Gaz traceur, thermographie et caméra thermique.', icon: '🔍' },
  ]

  const reviews = [
    { name: 'Marc V. (Uccle)', comment: 'Intervention ultra rapide un dimanche pour une fuite importante sous l\'évier. Travail propre et prix très honnête. Je recommande vivement DAMIL RÉNOVE !', rating: 5 },
    { name: 'Sophie L. (Ixelles)', comment: 'Rénovation complète de notre salle de bain dans les délais prévus. Équipe professionnelle, à l\'écoute et de super conseil.', rating: 5 },
    { name: 'Jean-Pierre D.', comment: 'Entretien chaudière impeccable. Ponctuel et professionnel. 5 étoiles amplement méritées.', rating: 5 },
  ]

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory)

  const addToCart = (service) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === service.id)
      if (existing) {
        return prev.map(item => item.id === service.id ? { ...item, qty: item.qty + 1 } : item)
      }
      return [...prev, { ...service, qty: 1 }]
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

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white text-xs sm:text-sm font-medium py-2 px-4 text-center flex items-center justify-center gap-2 shadow-inner">
        <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
        <span>Urgence Plomberie à Bruxelles ? Intervention express en 30 min !</span>
        <a href="tel:0479288677" className="underline font-bold hover:text-amber-200 ml-1">0479 28 86 77</a>
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Flame className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-extrabold tracking-wider bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent">
                DAMIL RÉNOVE
              </span>
              <p className="text-xs text-blue-400 font-semibold tracking-widest uppercase">Plomberie & Chauffage</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#services" className="hover:text-blue-400 transition-colors">Prestations & Tarifs</a>
            <a href="#about" className="hover:text-blue-400 transition-colors">À Propos</a>
            <a href="#reviews" className="hover:text-blue-400 transition-colors">Avis Clients</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-slate-800 border border-slate-700 hover:border-blue-500 transition-all text-slate-200"
              title="Devis Panier"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-md">
                  {cart.reduce((a, c) => a + c.qty, 0)}
                </span>
              )}
            </button>

            <a 
              href="tel:0479288677"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-blue-600/30 transition-all transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              <span>0479 28 86 77</span>
            </a>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-800 border border-slate-700"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 space-y-3 font-medium">
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 hover:text-blue-400">Prestations & Tarifs</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 hover:text-blue-400">À Propos</a>
            <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 hover:text-blue-400">Avis Clients</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 hover:text-blue-400">Contact</a>
            <a href="tel:0479288677" className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-3 rounded-xl mt-2">
              <Phone className="w-4 h-4" /> Appeler le 0479 28 86 77
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-16 pb-24 overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Rating Badge */}
              <div className="inline-flex items-center gap-3 bg-slate-900/90 border border-slate-800 rounded-full px-4 py-1.5 shadow-xl">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-200">5.0 / 5 sur Google (9 avis)</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
                Dépannage & Rénovation <br />
                <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                  Plomberie d'Urgence
                </span> à Uccle & Bruxelles
              </h1>

              <p className="text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0">
                Artisan plombier qualifié disponible 7j/7 pour tous vos problèmes de fuites, débouchages, chaudières et rénovation complète de salle de bain. Intervention rapide et devis transparent.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <a 
                  href="tel:0479288677"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-lg px-8 py-4 rounded-2xl shadow-xl shadow-blue-600/30 transform hover:-translate-y-1 transition-all"
                >
                  <Phone className="w-5 h-5 animate-bounce" />
                  <span>Appeler 0479 28 86 77</span>
                </a>

                <a 
                  href="https://wa.me/32479288677"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-lg px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/30 transform hover:-translate-y-1 transition-all"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>

              <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-400 font-medium">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-blue-500" /> Devis gratuit
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-blue-500" /> Intervention 30 min
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-blue-500" /> Agrée assurances
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
                <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
                      <span className="font-bold text-slate-200">Dispo Immédiate à Uccle</span>
                    </div>
                    <span className="text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-semibold">7j/7 - 24h/24</span>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 flex items-center gap-4">
                      <div className="p-3 bg-blue-600/10 text-blue-400 rounded-xl">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-200">Zone d'intervention</h4>
                        <p className="text-sm text-slate-400">Uccle, Ixelles, Bruxelles et environs (15km)</p>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 flex items-center gap-4">
                      <div className="p-3 bg-indigo-600/10 text-indigo-400 rounded-xl">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-200">Heures d'ouverture</h4>
                        <p className="text-sm text-slate-400">Lun - Dim : 07:00 - 22:00 (Urgences 24/7)</p>
                      </div>
                    </div>
                  </div>

                  <a 
                    href="#services"
                    className="w-full block text-center bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3.5 rounded-xl border border-slate-700 transition-colors"
                  >
                    Voir tous nos tarifs & services
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Nos Prestations & Tarifs</h2>
            <p className="text-slate-400">Sélectionnez une prestation pour composer votre demande de devis en ligne ou appelez-nous directement.</p>
            
            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {[
                { id: 'all', label: 'Tous les services' },
                { id: 'emergency', label: 'Urgences & Fuites' },
                { id: 'unclog', label: 'Débouchage' },
                { id: 'heating', label: 'Chauffage & Boiler' },
                { id: 'renovation', label: 'Rénovation' },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    activeCategory === cat.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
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
              <div key={service.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-blue-500/50 transition-all group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl">{service.icon}</span>
                    <span className="text-xl font-black bg-blue-500/10 text-blue-400 px-3 py-1 rounded-xl border border-blue-500/20">
                      dès {service.price}€
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{service.name}</h3>
                  <p className="text-slate-400 text-sm mt-2">{service.desc}</p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Devis instantané</span>
                  <button
                    onClick={() => addToCart(service)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2.5 rounded-xl text-sm transition-all shadow-md shadow-blue-600/20"
                  >
                    <Plus className="w-4 h-4" /> Ajouter au devis
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">DAMIL RÉNOVE : Votre expert plombier de confiance à Uccle</h2>
              <p className="text-slate-400 leading-relaxed">
                Basé au cœur d'Uccle (Chau. d'Alsemberg), DAMIL RÉNOVE met son expertise au service des particuliers et des professionnels. Que ce soit pour un dépannage en urgence au milieu de la nuit ou pour la rénovation complète de votre salle de bain, nous garantissons un travail soigné, aux normes et aux meilleurs tarifs.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
                  <div className="text-2xl font-black text-blue-400">10+</div>
                  <div className="text-sm text-slate-400">Années d'expérience</div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
                  <div className="text-2xl font-black text-blue-400">100%</div>
                  <div className="text-sm text-slate-400">Clients satisfaits</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-900/40 to-indigo-900/40 border border-blue-500/20 rounded-3xl p-8 space-y-6 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-100">Siège Social</h3>
                  <p className="text-sm text-slate-400">Chau. d'Alsemberg 1031C, 1180 Uccle</p>
                </div>
              </div>
              <div className="space-y-3 pt-2">
                <a href="tel:0479288677" className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500 transition-colors">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-blue-400" />
                    <span className="font-bold text-slate-200">0479 28 86 77</span>
                  </div>
                  <span className="text-xs bg-blue-600 text-white font-bold px-3 py-1 rounded-lg">Appeler</span>
                </a>
                <a href="https://maps.google.com/?q=Chau.+d%27Alsemberg+1031C+1180+Uccle" target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500 transition-colors">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-indigo-400" />
                    <span className="font-bold text-slate-200">Voir sur Google Maps</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 text-amber-400 px-4 py-1.5 rounded-full font-bold text-sm">
              <Star className="w-4 h-4 fill-amber-400" /> 5.0 sur 9 avis Google vérifiés
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold">Ce que nos clients disent</h2>
            <p className="text-slate-400">Découvrez les retours d'expérience de nos clients à Uccle et Bruxelles.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((rev, i) => (
              <div key={i} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-lg">
                <div className="space-y-4">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 italic">"{rev.comment}"</p>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-800 font-bold text-sm text-blue-400">
                  {rev.name}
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
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold">
                  <Flame className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-black tracking-wider">DAMIL RÉNOVE</span>
              </div>
              <p className="text-slate-400 text-sm">
                Votre partenaire de confiance pour tous vos travaux de plomberie, chauffage et rénovation à Uccle et dans toute la région de Bruxelles.
              </p>
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
                <span className="text-xs text-slate-300 ml-2 font-bold">5.0 (9 avis Google)</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-200">Coordonnées</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <span>Chau. d'Alsemberg 1031C, 1180 Uccle, Belgium</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                  <a href="tel:0479288677" className="hover:text-blue-400 font-bold text-slate-200">0479 28 86 77</a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-200">Horaires d'Ouverture</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex justify-between">
                  <span>Lundi - Vendredi:</span>
                  <span className="font-semibold text-slate-200">07:00 - 22:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Samedi - Dimanche:</span>
                  <span className="font-semibold text-slate-200">08:00 - 21:00</span>
                </li>
                <li className="pt-2 text-xs text-blue-400 font-bold">
                  🚨 Service d'urgence 7j/7 sur demande
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} DAMIL RÉNOVE. Tous droits réservés.</p>
            <div className="flex gap-6">
              <span>Plomberie Uccle</span>
              <span>•</span>
              <span>Chauffagiste Bruxelles</span>
              <span>•</span>
              <span>Dépannage Urgence</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart / Devis Slide-over Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)}></div>
          
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col">
              
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-6 h-6 text-blue-500" />
                  <h3 className="text-xl font-bold">Votre Panier / Devis</h3>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {orderSubmitted ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20 text-2xl">
                      ✓
                    </div>
                    <h4 className="text-xl font-bold text-slate-100">Demande envoyée !</h4>
                    <p className="text-sm text-slate-400">Nous avons bien reçu votre sélection. Pour une urgence immédiate, veuillez nous appeler directement.</p>
                    <button 
                      onClick={() => { setOrderSubmitted(false); setCart([]); setIsCartOpen(false); }}
                      className="mt-4 bg-blue-600 text-white font-bold px-6 py-2.5 rounded-xl text-sm"
                    >
                      Fermer
                    </button>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="text-center py-20 space-y-3">
                    <ShoppingBag className="w-12 h-12 text-slate-700 mx-auto" />
                    <p className="text-slate-400">Votre panier de prestations est vide.</p>
                    <p className="text-xs text-slate-500">Ajoutez des services depuis le catalogue.</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-200 text-sm">{item.name}</h4>
                        <span className="text-xs text-blue-400 font-semibold">{item.price}€ / unité</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateQty(item.id, -1)} className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-bold text-sm w-4 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {!orderSubmitted && cart.length > 0 && (
                <div className="p-6 border-t border-slate-800 bg-slate-950 space-y-4">
                  <div className="flex justify-between items-center text-lg font-black">
                    <span>Estimation Totale:</span>
                    <span className="text-blue-400">{totalAmount}€ HT*</span>
                  </div>
                  <p className="text-xs text-slate-500">*Tarif indicatif susceptible d'ajustement selon diagnostic sur place.</p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <a 
                      href="tel:0479288677"
                      className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl text-sm transition-all"
                    >
                      <Phone className="w-4 h-4" /> Appeler
                    </a>
                    <button 
                      onClick={() => setOrderSubmitted(true)}
                      className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-sm transition-all"
                    >
                      <Check className="w-4 h-4" /> Valider
                    </button>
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