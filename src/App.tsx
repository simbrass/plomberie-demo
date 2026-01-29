import { useEffect, useRef, useState } from 'react';
import { 
  Phone, 
  Menu, 
  X, 
  Droplets, 
  Flame, 
  Wrench, 
  CheckCircle2, 
  Clock, 
  Shield, 
  Mail,
  ChevronRight,
  Leaf,
  Star
} from 'lucide-react';

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Processus', href: '#process' },
    { label: 'Qualité', href: '#quality' },
    { label: 'Équipe', href: '#team' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-offwhite/90 backdrop-blur-md py-4 shadow-sm' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          <a href="#" className="font-display font-bold text-xl tracking-tight text-sage">
            Plomberie Gobeil
          </a>
          
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-text-primary hover:text-sage transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="tel:4505550198" 
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-sage text-white rounded-xl text-sm font-medium hover:bg-sage-light transition-colors"
            >
              <Phone className="w-4 h-4" />
              (450) 555-0198
            </a>
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-2 hover:bg-sage/5 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6 text-sage" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-offwhite">
          <div className="w-full h-full flex flex-col p-6 lg:p-12">
            <div className="flex items-center justify-between mb-12">
              <span className="font-display font-bold text-xl text-sage">
                Plomberie Gobeil
              </span>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-sage/5 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-sage" />
              </button>
            </div>
            
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-display text-4xl font-bold text-sage hover:text-sage-light transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            
            <div className="mt-auto">
              <a 
                href="tel:4505550198" 
                className="inline-flex items-center gap-3 px-6 py-4 bg-sage text-white rounded-2xl text-lg font-medium"
              >
                <Phone className="w-5 h-5" />
                (450) 555-0198
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Hero Section
function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className={`absolute inset-0 transition-all duration-1000 ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
      >
        <img 
          src="/images/hero_plumber.jpg" 
          alt="Plombier professionnel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-offwhite/95 via-offwhite/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 lg:px-12 pt-24 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Headline */}
            <div className="space-y-6">
              <div 
                className={`transition-all duration-700 delay-100 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <span className="leaf-badge mb-4">
                  <Leaf className="w-3.5 h-3.5" />
                  ÉCO
                </span>
              </div>
              
              <h1 
                className={`font-display font-bold text-5xl md:text-6xl lg:text-7xl text-sage leading-[0.95] tracking-tight transition-all duration-700 delay-200 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                UNE ÉQUIPE<br />
                LOCALE.
              </h1>
              <h1 
                className={`font-display font-bold text-5xl md:text-6xl lg:text-7xl text-sage leading-[0.95] tracking-tight transition-all duration-700 delay-300 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                UN TRAVAIL<br />
                PROPRE.
              </h1>
              
              <p 
                className={`text-lg text-text-secondary max-w-md transition-all duration-700 delay-400 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                Plomberie, chauffage et drains pour Laval et les environs.
              </p>
            </div>

            {/* Right: Info Card */}
            <div 
              className={`flex justify-end transition-all duration-700 delay-500 ${
                isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
            >
              <div className="bg-white card-radius-3xl card-shadow hairline-border p-8 max-w-md w-full">
                <h3 className="font-display font-bold text-2xl text-sage mb-4">
                  Service rapide & garanti
                </h3>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  De la réparation d'urgence aux installations complètes, nous respectons vos horaires et votre maison.
                </p>
                <a href="#contact" className="btn-primary w-full">
                  Prendre rendez-vous
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Services Section
function ServicesSection() {
  const services = [
    {
      icon: Droplets,
      title: 'PLOMBERIE RÉSIDENTIELLE',
      description: 'Fuites, robinetterie, toilettes, tuyaux… réparations durables et propres.',
      image: '/images/service_tools.jpg',
      link: '#',
    },
    {
      icon: Flame,
      title: 'CHAUFFAGE & CLIMATISATION',
      description: 'Installation, entretien et réparation de fournaises et thermopompes.',
      image: '/images/service_hvac.jpg',
      link: '#',
    },
    {
      icon: Wrench,
      title: 'DRAINS & DÉBOUCHAGE',
      description: 'Débouchage haute pression, inspection caméra et solutions préventives.',
      image: '/images/service_drain.jpg',
      link: '#',
    },
  ];

  return (
    <section id="services" className="w-full py-20 lg:py-28">
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-12 lg:mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-text-secondary mb-4 block">
              Nos Services
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-sage">
              CE QU'ON FAIT,<br />
              ON LE FAIT BIEN.
            </h2>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div 
                key={service.title}
                className="group bg-white card-radius-3xl card-shadow hairline-border overflow-hidden transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sage/30 to-transparent" />
                </div>
                
                {/* Content */}
                <div className="p-6 lg:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-mint flex items-center justify-center">
                      <service.icon className="w-5 h-5 text-sage" />
                    </div>
                  </div>
                  
                  <h3 className="font-display font-bold text-xl text-sage mb-3">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  <a 
                    href={service.link}
                    className="inline-flex items-center gap-2 text-sage font-medium text-sm group/link"
                  >
                    Voir les services
                    <ChevronRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Process Section
function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Vous appelez',
      description: 'On écoute, on diagnostique et on planifie.',
    },
    {
      number: '02',
      title: 'On intervient',
      description: 'Arrivée à l\'heure dite, protection de vos surfaces, propreté garantie.',
    },
    {
      number: '03',
      title: 'C\'est réglé',
      description: 'Garantie écrite, facture claire, suivi si besoin.',
    },
  ];

  return (
    <section id="process" className="w-full py-20 lg:py-28 bg-white/50">
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: Title */}
            <div className="lg:sticky lg:top-32">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary mb-4 block">
                Comment ça marche
              </span>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-sage mb-6">
                RÉSERVÉ EN<br />
                3 ÉTAPES
              </h2>
              <p className="text-text-secondary leading-relaxed max-w-md">
                Pas de jargon. Pas de surprise. Juste un travail bien fait.
              </p>
            </div>

            {/* Right: Steps */}
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-mint hidden lg:block" />
              
              <div className="space-y-8">
                {steps.map((step) => (
                  <div 
                    key={step.number}
                    className="relative flex gap-6 p-6 bg-white card-radius-2xl card-shadow hairline-border"
                  >
                    {/* Step Number */}
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-sage text-white flex items-center justify-center font-display font-bold text-lg">
                      {step.number}
                    </div>
                    
                    {/* Content */}
                    <div>
                      <h3 className="font-display font-bold text-xl text-sage mb-2">
                        {step.title}
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Quality Section
function QualitySection() {
  const features = [
    { icon: Shield, text: 'Garantie écrite sur les réparations' },
    { icon: Clock, text: 'Respect des horaires' },
    { icon: CheckCircle2, text: 'Tarifs expliqués avant' },
  ];

  return (
    <section id="quality" className="w-full py-20 lg:py-28">
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Content Card */}
            <div className="bg-white card-radius-3xl card-shadow hairline-border p-8 lg:p-12">
              <span className="leaf-badge mb-6">
                <Leaf className="w-3.5 h-3.5" />
                QUALITÉ
              </span>
              
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-sage mb-6">
                PROPRE.<br />
                DURABLE.<br />
                GARANTI.
              </h2>
              
              <p className="text-text-secondary leading-relaxed mb-8">
                On protège vos planchers, on nettoie après le travail et on laisse tout en ordre.
              </p>
              
              <ul className="space-y-4 mb-8">
                {features.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-mint flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-4 h-4 text-sage" />
                    </div>
                    <span className="text-sm font-medium text-sage">{feature.text}</span>
                  </li>
                ))}
              </ul>
              
              <a href="#contact" className="btn-primary">
                Demander une soumission
              </a>
            </div>

            {/* Right: Images */}
            <div className="grid gap-6">
              <div className="relative h-56 lg:h-64 rounded-3xl overflow-hidden card-shadow">
                <img 
                  src="/images/quality_faucet.jpg" 
                  alt="Installation de robinet"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative h-64 lg:h-80 rounded-3xl overflow-hidden card-shadow">
                <img 
                  src="/images/quality_bathroom.jpg" 
                  alt="Salle de bain rénovée"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Team Section
function TeamSection() {
  return (
    <section id="team" className="w-full py-20 lg:py-28 bg-white/50">
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Image */}
            <div className="relative h-[400px] lg:h-[600px] rounded-3xl overflow-hidden card-shadow order-2 lg:order-1">
              <img 
                src="/images/team_van.jpg" 
                alt="Notre équipe"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right: Content */}
            <div className="bg-white card-radius-3xl card-shadow hairline-border p-8 lg:p-12 order-1 lg:order-2">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary mb-4 block">
                Notre Équipe
              </span>
              
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-sage mb-6">
                ON CONNAÎT<br />
                LAVAL.
              </h2>
              
              <p className="text-text-secondary leading-relaxed mb-6">
                Une entreprise locale, des plombiers formés régulièrement, et un service qui ne délocalise jamais.
              </p>
              
              <div className="flex items-center gap-3 p-4 bg-mint/30 rounded-xl mb-8">
                <Clock className="w-5 h-5 text-sage" />
                <span className="text-sm font-medium text-sage">
                  Disponible pour les urgences 7j/7
                </span>
              </div>
              
              <a href="tel:4505550198" className="btn-primary">
                <Phone className="w-4 h-4 mr-2" />
                Appeler maintenant
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Testimonial Section
function TestimonialSection() {
  return (
    <section className="w-full py-20 lg:py-28">
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Quote Card */}
            <div className="bg-white card-radius-3xl card-shadow hairline-border p-8 lg:p-12">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              
              <blockquote className="font-display text-2xl md:text-3xl text-sage leading-tight mb-8">
                "Rapide, propre et transparent. Enfin un plombier qui respecte l'horaire et la maison."
              </blockquote>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-mint flex items-center justify-center">
                  <span className="font-display font-bold text-sage">ML</span>
                </div>
                <div>
                  <p className="font-medium text-sage">Marie-Claire L.</p>
                  <p className="text-sm text-text-secondary">Laval</p>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-sage/10">
                <p className="text-sm text-text-secondary">
                  Note moyenne : <span className="font-bold text-sage">4.9/5</span> sur plus de 180 avis.
                </p>
              </div>
            </div>

            {/* Right: Portrait */}
            <div className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden card-shadow">
              <img 
                src="/images/testimonial_portrait.jpg" 
                alt="Client satisfait"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Coverage Section
function CoverageSection() {
  const neighborhoods = ['Chomedey', 'Sainte-Dorothée', 'Vimont', 'Fabreville'];

  return (
    <section className="w-full py-20 lg:py-28 bg-white/50">
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Content */}
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary mb-4 block">
                Zone de service
              </span>
              
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-sage mb-6">
                ON DESSERT<br />
                TOUT LAVAL.
              </h2>
              
              <p className="text-text-secondary leading-relaxed mb-8">
                Et plusieurs secteurs de la rive nord. Si vous êtes incertain, appelez—on confirme en une minute.
              </p>
              
              <div className="flex flex-wrap gap-3">
                {neighborhoods.map((neighborhood) => (
                  <span 
                    key={neighborhood}
                    className="px-4 py-2 bg-white rounded-full text-sm font-medium text-sage hairline-border"
                  >
                    {neighborhood}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Map Image */}
            <div className="relative h-[300px] lg:h-[400px] rounded-3xl overflow-hidden card-shadow">
              <img 
                src="/images/coverage_map.jpg" 
                alt="Zone de service Laval"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-sage/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  return (
    <section id="contact" className="w-full py-20 lg:py-28 bg-sage">
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Contact Card */}
            <div className="bg-white card-radius-3xl card-shadow p-8 lg:p-12">
              <span className="leaf-badge mb-6">
                <Leaf className="w-3.5 h-3.5" />
                CONTACT
              </span>
              
              <h2 className="font-display font-bold text-3xl md:text-4xl text-sage mb-6">
                PARLONS DE<br />
                VOTRE PROJET.
              </h2>
              
              <p className="text-text-secondary leading-relaxed mb-8">
                Une fuite ? Une rénovation ? Un chauffage à remplacer ? On répond rapidement.
              </p>
              
              <div className="space-y-4 mb-8">
                <a 
                  href="tel:4505550198"
                  className="flex items-center gap-4 p-4 bg-offwhite rounded-xl hover:bg-mint/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-sage text-white flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-wider">Téléphone</p>
                    <p className="font-medium text-sage">(450) 555-0198</p>
                  </div>
                </a>
                
                <a 
                  href="mailto:service@plomberiegobeil.ca"
                  className="flex items-center gap-4 p-4 bg-offwhite rounded-xl hover:bg-mint/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-sage text-white flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-wider">Courriel</p>
                    <p className="font-medium text-sage">service@plomberiegobeil.ca</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 p-4 bg-offwhite rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-sage text-white flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-wider">Heures</p>
                    <p className="font-medium text-sage">Lun–Ven 7h–19h / Sam 8h–16h</p>
                    <p className="text-xs text-mint-dark">Urgence 7j/7</p>
                  </div>
                </div>
              </div>
              
              <a href="tel:4505550198" className="btn-primary w-full">
                <Phone className="w-4 h-4 mr-2" />
                Prendre rendez-vous
              </a>
            </div>

            {/* Right: Image */}
            <div className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden card-shadow">
              <img 
                src="/images/contact_team.jpg" 
                alt="Notre équipe à votre service"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  const links = {
    services: ['Plomberie', 'Chauffage', 'Drains', 'Urgences'],
    company: ['À propos', 'Carrières', 'Blog'],
    legal: ['Politique de confidentialité', 'Conditions', 'Accessibilité'],
  };

  return (
    <footer className="w-full py-12 lg:py-16 bg-sage-dark">
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <a href="#" className="font-display font-bold text-2xl text-white mb-4 block">
                Plomberie Gobeil
              </a>
              <p className="text-white/60 text-sm leading-relaxed">
                Une équipe locale.<br />
                Un travail propre.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
                Services
              </h4>
              <ul className="space-y-2">
                {links.services.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/60 text-sm hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
                Entreprise
              </h4>
              <ul className="space-y-2">
                {links.company.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/60 text-sm hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
                Légal
              </h4>
              <ul className="space-y-2">
                {links.legal.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/60 text-sm hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2026 Plomberie Gobeil. Tous droits réservés.
            </p>
            <p className="text-white/40 text-sm">
              Conception locale. Travail garanti.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App
function App() {
  return (
    <div className="relative min-h-screen bg-offwhite">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <QualitySection />
        <TeamSection />
        <TestimonialSection />
        <CoverageSection />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
