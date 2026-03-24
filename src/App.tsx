import React, { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Shield, 
  Clock, 
  CheckCircle2, 
  Star, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight, 
  MapPin, 
  Sparkles,
  Home,
  Briefcase,
  Sofa,
  Droplets,
  Zap,
  Instagram,
  Facebook,
  ArrowRight
} from 'lucide-react';
import Spline from '@splinetool/react-spline';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-lg shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-navy rounded-xl flex items-center justify-center">
            <Sparkles className="text-mint w-6 h-6" />
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-navy">EVER CLEAN</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Why Us', 'Pricing', 'Areas'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-medium text-navy/70 hover:text-navy transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="bg-navy text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-navy/90 transition-all">
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-navy"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl p-6 flex flex-col gap-4 md:hidden"
          >
            {['Services', 'Why Us', 'Pricing', 'Areas'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-lg font-semibold text-navy"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="w-full bg-navy text-white py-4 rounded-xl font-bold">
              Book Premium Cleaning
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#F8FAFC]">
      {/* Background Spline/3D */}
      <div className="absolute inset-0 z-0 opacity-80">
        <Suspense fallback={<div className="w-full h-full bg-slate-100 animate-pulse" />}>
          <Spline scene="https://prod.spline.design/6Wq1Q7W6Z6W6W6W6/scene.splinecode" />
        </Suspense>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm border border-white px-4 py-2 rounded-full mb-6">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200" />
              ))}
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-[10px] font-bold text-navy">5.0 Rating by 1000+ Families</span>
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-extrabold text-navy leading-[0.9] tracking-tighter mb-8">
            Karachi’s Most <br />
            <span className="text-mint">Trusted</span> Cleaning <br />
            Experience.
          </h1>
          
          <p className="text-xl text-navy/60 max-w-md mb-10 font-medium leading-relaxed">
            Always Spotless. Always Reliable. We bring international standards of hygiene to your doorstep in Karachi.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary flex items-center justify-center gap-2 group">
              Book Premium Cleaning
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-outline flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5 text-mint" />
              WhatsApp Quote
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-navy">24/7</span>
              <span className="text-xs font-bold text-navy/40 uppercase tracking-widest">Availability</span>
            </div>
            <div className="w-px h-10 bg-navy/10" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-navy">100%</span>
              <span className="text-xs font-bold text-navy/40 uppercase tracking-widest">Satisfaction</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Badge */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute right-10 bottom-20 hidden lg:block"
      >
        <div className="glass p-6 rounded-3xl max-w-[240px]">
          <div className="w-12 h-12 bg-mint/10 rounded-2xl flex items-center justify-center mb-4">
            <Shield className="text-mint w-6 h-6" />
          </div>
          <h4 className="font-bold text-navy mb-2">Verified Staff</h4>
          <p className="text-sm text-navy/60">Every cleaner is background checked and professionally trained.</p>
        </div>
      </motion.div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Deep Home Cleaning",
      desc: "Complete sanitization of every corner, from ceiling to floor.",
      icon: <Home className="w-6 h-6" />,
      color: "bg-blue-50"
    },
    {
      title: "Office Cleaning",
      desc: "Professional workspace maintenance for maximum productivity.",
      icon: <Briefcase className="w-6 h-6" />,
      color: "bg-indigo-50"
    },
    {
      title: "Sofa & Carpet Cleaning",
      desc: "Steam cleaning that removes deep-seated dust and allergens.",
      icon: <Sofa className="w-6 h-6" />,
      color: "bg-mint/10"
    },
    {
      title: "Kitchen & Bathroom",
      desc: "Intensive scrubbing and disinfection of high-touch areas.",
      icon: <Droplets className="w-6 h-6" />,
      color: "bg-cyan-50"
    },
    {
      title: "Sanitization",
      desc: "Hospital-grade disinfection to keep your family safe.",
      icon: <Zap className="w-6 h-6" />,
      color: "bg-purple-50"
    }
  ];

  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-mint font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Our Expertise</span>
          <h2 className="text-5xl font-extrabold text-navy tracking-tight">Premium Services</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="group p-8 rounded-[40px] bg-slate-50 hover:bg-white hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-slate-100"
            >
              <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110", s.color)}>
                {React.cloneElement(s.icon as React.ReactElement, { className: "text-navy" })}
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">{s.title}</h3>
              <p className="text-navy/60 mb-8 leading-relaxed">{s.desc}</p>
              <button className="flex items-center gap-2 text-navy font-bold group/btn">
                Book This Service
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  const stats = [
    { label: "Homes Cleaned", value: "500+" },
    { label: "Happy Clients", value: "100+" },
    { label: "Availability", value: "24/7" }
  ];

  return (
    <section id="why-us" className="py-32 bg-navy text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-mint/5 blur-[120px] rounded-full translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-mint font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Why Ever Clean</span>
          <h2 className="text-5xl font-extrabold mb-8 leading-tight">We don’t just clean. <br /> We restore peace of mind.</h2>
          
          <div className="space-y-6 mb-12">
            {[
              "Trained & Verified Staff",
              "Eco-Friendly Chemicals",
              "On-Time Guarantee",
              "100% Satisfaction Promise"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-6 h-6 rounded-full bg-mint/20 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-mint" />
                </div>
                <span className="text-lg font-medium text-white/80">{item}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-black text-mint mb-1">{stat.value}</div>
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-[60px] overflow-hidden bg-white/5 border border-white/10 relative z-10">
             <img 
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=1000" 
              alt="Cleaning Service"
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 glass-dark p-8 rounded-3xl z-20 max-w-[280px]">
            <div className="flex gap-1 mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
            </div>
            <p className="text-sm italic text-white/70 mb-4">"The most professional cleaning team I've ever hired in Karachi. Simply brilliant."</p>
            <div className="font-bold text-white">Mrs. Ahmed, DHA Phase 6</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const tiers = [
    {
      name: "Basic Clean",
      price: "4,999",
      features: ["Dusting & Mopping", "Bathroom Cleaning", "Kitchen Surface Clean", "Trash Removal"],
      popular: false
    },
    {
      name: "Deep Clean",
      price: "9,999",
      features: ["Everything in Basic", "Window Cleaning", "Deep Scrubbing", "Sanitization", "Cabinet Interior"],
      popular: true
    },
    {
      name: "Premium Full",
      price: "19,999",
      features: ["Everything in Deep", "Sofa Shampooing", "Carpet Steam Clean", "Curtain Cleaning", "Full Disinfection"],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-mint font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Investment</span>
          <h2 className="text-5xl font-extrabold text-navy tracking-tight">Simple, Transparent Pricing</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className={cn(
                "p-10 rounded-[40px] relative overflow-hidden transition-all duration-500",
                tier.popular ? "bg-navy text-white shadow-2xl scale-105 z-10" : "bg-white text-navy"
              )}
            >
              {tier.popular && (
                <div className="absolute top-6 right-6 bg-mint text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-sm font-bold opacity-60">PKR</span>
                <span className="text-5xl font-black">{tier.price}</span>
              </div>

              <div className="space-y-4 mb-10">
                {tier.features.map((f, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <CheckCircle2 className={cn("w-4 h-4", tier.popular ? "text-mint" : "text-navy/20")} />
                    <span className="text-sm font-medium opacity-80">{f}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "w-full py-4 rounded-2xl font-bold transition-all",
                tier.popular ? "bg-mint text-white hover:bg-mint/90" : "bg-navy/5 text-navy hover:bg-navy/10"
              )}>
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Areas = () => {
  const areas = ["DHA", "Clifton", "Gulshan", "Bahria Town", "KDA", "PECHS"];
  
  return (
    <section id="areas" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="bg-navy rounded-[60px] aspect-video relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-navy/40 z-10" />
            <img 
              src="https://images.unsplash.com/photo-1577086664693-894d8405334a?auto=format&fit=crop&q=80&w=1000" 
              alt="Karachi Map"
              className="w-full h-full object-cover grayscale opacity-50"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-mint mx-auto mb-4 animate-bounce" />
                <h3 className="text-3xl font-black text-white">Serving All of Karachi</h3>
              </div>
            </div>
          </div>

          <div>
            <span className="text-mint font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Locations</span>
            <h2 className="text-5xl font-extrabold text-navy mb-8">We’re in your <br /> neighborhood.</h2>
            <p className="text-navy/60 text-lg mb-10 leading-relaxed">
              From the coast of Clifton to the heights of Bahria Town, our elite teams are ready to serve you 24/7.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {areas.map((area, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-2 h-2 rounded-full bg-mint" />
                  <span className="font-bold text-navy">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-32 bg-mint/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-6xl font-black text-navy mb-8 tracking-tighter">Book Your Cleaning <br /> in 60 Seconds</h2>
        <p className="text-xl text-navy/60 mb-12 font-medium">Experience the luxury of a spotless home today.</p>
        
        <div className="grid sm:grid-cols-2 gap-6">
          <a 
            href="https://wa.me/03323301835" 
            className="flex items-center justify-center gap-3 bg-[#25D366] text-white py-6 rounded-3xl font-black text-xl hover:scale-105 transition-all shadow-xl"
          >
            <MessageCircle className="w-8 h-8" />
            WhatsApp Booking
          </a>
          <a 
            href="tel:03323301835" 
            className="flex items-center justify-center gap-3 bg-navy text-white py-6 rounded-3xl font-black text-xl hover:scale-105 transition-all shadow-xl"
          >
            <Phone className="w-8 h-8" />
            Call 0332 3301835
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy pt-32 pb-12 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <Sparkles className="text-navy w-6 h-6" />
              </div>
              <span className="text-xl font-extrabold tracking-tighter text-white">EVER CLEAN</span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed mb-8">
              Karachi's premier luxury cleaning service. We bring international standards of hygiene and perfection to your home and office.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-mint transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-mint transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-mint uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-white/60 font-medium">
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">Why Us</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Areas Served</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-mint uppercase tracking-widest text-xs">Contact</h4>
            <ul className="space-y-4 text-white/60 font-medium">
              <li>Karachi, Pakistan</li>
              <li>0332 3301835</li>
              <li>hello@everclean.pk</li>
              <li className="text-mint font-bold">Serving 24/7</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:row justify-between items-center gap-6">
          <p className="text-white/20 text-sm font-medium">© 2026 Ever Clean Services. All rights reserved.</p>
          <div className="flex gap-8 text-white/20 text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for the "sparkle" effect
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-navy flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-6"
            >
              <Sparkles className="w-16 h-16 text-mint" />
            </motion.div>
            <h2 className="text-white font-black tracking-[0.5em] uppercase text-sm">Restoring Freshness...</h2>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <main className="selection:bg-mint/30">
          <Navbar />
          <Hero />
          <Services />
          <WhyUs />
          <Pricing />
          <Areas />
          <Contact />
          <Footer />

          {/* Floating Action Buttons */}
          <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              href="https://wa.me/03323301835"
              className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl text-white"
            >
              <MessageCircle className="w-8 h-8" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              href="tel:03323301835"
              className="w-16 h-16 bg-navy rounded-full flex items-center justify-center shadow-2xl text-white"
            >
              <Phone className="w-8 h-8" />
            </motion.a>
          </div>
        </main>
      )}
    </div>
  );
}
