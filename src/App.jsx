import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trees, 
  Sun, 
  ShieldCheck, 
  MapPin, 
  Star, 
  Phone, 
  MessageSquare, 
  ChevronRight, 
  Menu, 
  X,
  ParkingCircle,
  Users,
  Building2
} from 'lucide-react';

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-luxury-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center transition-all duration-300">
          <div className="flex items-center gap-2">
            <motion.div 
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              className="w-10 h-10 bg-luxury-dark-green rounded-lg flex items-center justify-center"
            >
              <Building2 className="text-luxury-gold" size={24} />
            </motion.div>
            <span className={`text-2xl font-serif font-bold tracking-tight ${scrolled ? 'text-luxury-dark-green' : 'text-white'}`}>
              Jewel Residency
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className={`nav-link ${!scrolled && 'text-white hover:text-luxury-gold'}`}>About</a>
            <a href="#amenities" className={`nav-link ${!scrolled && 'text-white hover:text-luxury-gold'}`}>Amenities</a>
            <a href="#gallery" className={`nav-link ${!scrolled && 'text-white hover:text-luxury-gold'}`}>Gallery</a>
            <a href="#location" className={`nav-link ${!scrolled && 'text-white hover:text-luxury-gold'}`}>Location</a>
            <button className="btn-primary py-2 px-6 text-sm">Enquire Now</button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-luxury-dark-green"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} className={scrolled ? 'text-luxury-dark-green' : 'text-white'} /> : <Menu size={28} className={scrolled ? 'text-luxury-dark-green' : 'text-white'} />}
          </button>
        </div>

        {/* Mobile menu content would go here */}
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Jewel Residency" 
            className="w-full h-full object-cover scale-105 animate-[ken-burns_20s_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 pt-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-luxury-gold/20 backdrop-blur-md border border-luxury-gold/30 text-luxury-gold text-sm font-semibold tracking-wide uppercase">
              <span className="animate-pulse inline-block w-2 h-2 rounded-full bg-luxury-gold mr-1"></span>
              Limited Availability - Rare Investment Opportunity
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-[1.1]">
              Jewel Residency
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 font-light mb-8 max-w-2xl mx-auto leading-relaxed">
              Peaceful Living in the Heart of Dehradun. Modern lifestyle, green surroundings, and a vibrant community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
              <button className="btn-primary group">
                Explore Society 
                <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="btn-secondary !text-white !border-white hover:!bg-white hover:!text-luxury-dark-green">
                Enquire Now
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-white/80">
              <div className="flex text-luxury-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < 4 ? "#D4AF37" : "transparent"} stroke={i < 4 ? "none" : "#D4AF37"} />
                ))}
              </div>
              <span className="font-semibold text-white">4.6★</span>
              <span className="text-sm border-l border-white/20 pl-2">Rated Residential Community</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-luxury-gold to-transparent"></div>
        </motion.div>
      </header>      {/* About Section */}
      <section id="about" className="py-24 bg-luxury-beige">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="lg:w-1/2"
            >
              <div className="luxury-tag mb-4 inline-block text-luxury-gold font-semibold uppercase tracking-widest text-sm">Our Legacy</div>
              <h2 className="section-title">A Community Designed for Comfort</h2>
              <p className="text-lg text-luxury-dark-oak/80 mb-8 leading-relaxed">
                Jewel Residency offers a serene and well-maintained living environment located near ITBP Road, Seema Dwar. Known for its peaceful atmosphere, clean surroundings, and friendly neighborhood.
              </p>
              <p className="text-lg text-luxury-dark-oak/80 mb-10 leading-relaxed">
                Experience the perfect blend of natural beauty and modern convenience. Our residency is not just a group of buildings; it's a sanctuary where every corner tells a story of tranquility.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-serif text-luxury-dark-green mb-1">200+</div>
                  <div className="text-luxury-dark-oak/60 text-sm italic uppercase tracking-wider">Happy Families</div>
                </div>
                <div>
                  <div className="text-4xl font-serif text-luxury-dark-green mb-1">10+</div>
                  <div className="text-luxury-dark-oak/60 text-sm italic uppercase tracking-wider">Acres of Greenery</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative group"
            >
              <div className="absolute -inset-4 bg-luxury-gold/10 rounded-2xl -rotate-3 transition-transform group-hover:rotate-0 duration-500"></div>
              <img 
                src="/about.png" 
                alt="Architecture" 
                className="rounded-2xl shadow-2xl relative z-10 w-full aspect-[4/3] object-cover"
              />
              <div className="absolute bottom-6 right-6 z-20 glass p-6 rounded-xl border border-white/20">
                <p className="font-serif text-luxury-dark-green text-xl font-bold">"Peace of mind, guaranteed."</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <motion.div
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
             variants={fadeIn}
             className="max-w-3xl mx-auto mb-16"
          >
            <h2 className="section-title">Elevated Lifestyle Features</h2>
            <p className="text-lg text-luxury-dark-oak/70">
              We provide a comprehensive range of amenities designed to cater to your every need, ensuring a lifestyle of ultimate comfort and luxury.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: <Trees className="text-luxury-dark-green" />, title: "Green Surroundings", desc: "Manicured parks and lush walking trails for a fresh start." },
              { icon: <Sun className="text-luxury-dark-green" />, title: "Temple inside Society", desc: "A sacred space for spiritual wellness and community gatherings." },
              { icon: <ShieldCheck className="text-luxury-dark-green" />, title: "24x7 Security", desc: "Advanced surveillance and professional guard service." },
              { icon: <ParkingCircle className="text-luxury-dark-green" />, title: "Ample Parking Space", desc: "Dedicated and secure parking for residents and guests." },
              { icon: <Users className="text-luxury-dark-green" />, title: "Family-Friendly", desc: "Safe play areas for children and vibrant social spaces." },
              { icon: <MapPin className="text-luxury-dark-green" />, title: "Prime Connectivity", desc: "Located on ITBP Road with easy access to the city center." }
            ].map((amenity, i) => (
              <motion.div 
                key={i}
                variants={fadeIn}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl bg-luxury-beige/30 border border-luxury-gold/10 hover:border-luxury-gold/40 hover:bg-white hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-luxury-dark-green group-hover:text-white transition-colors duration-300">
                  {React.cloneElement(amenity.icon, { size: 32, className: "group-hover:text-white transition-colors" })}
                </div>
                <h3 className="text-2xl font-serif text-luxury-dark-green mb-3">{amenity.title}</h3>
                <p className="text-luxury-dark-oak/70 leading-relaxed">{amenity.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Owner's Vision Section */}
      <section className="py-24 bg-luxury-beige/50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="lg:w-3/5"
            >
              <div className="luxury-tag mb-4 inline-block text-luxury-gold font-semibold uppercase tracking-widest text-sm italic">The Visionary</div>
              <h2 className="section-title text-luxury-dark-green">Crafting Excellence in Living</h2>
              <p className="text-xl font-serif text-luxury-dark-green/90 mb-8 italic leading-relaxed">
                "Jewel Residency was born from a desire to create not just buildings, but a sanctuary where peace and modernity coexist. Every brick placed here reflects our commitment to the families who call this place home."
              </p>
              <p className="text-lg text-luxury-dark-oak/70 mb-8 leading-relaxed">
                As the visionary behind this community, I've ensured that every detail—from the 24x7 security systems to the integrated temple—prioritizes your comfort and spiritual well-being. We invite you to be a part of this growing family of 200+ happy residents in the heart of Dehradun.
              </p>
              
              <div className="pt-4">
                <h4 className="text-2xl font-serif font-bold text-luxury-dark-green">Mr. Sameer Rastogi</h4>
                <p className="text-luxury-gold font-medium uppercase tracking-widest text-sm">Managing Director, Jewel Residency</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:w-2/5 relative"
            >
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-luxury-gold/10 rounded-full blur-3xl"></div>
              <div className="relative z-10 p-2 bg-white rounded-[40px] shadow-2xl border border-luxury-gold/10">
                <img 
                  src="/owner.png" 
                  alt="Owner" 
                  className="rounded-[35px] w-full aspect-[1/1.2] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 shadow-inner"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 z-20 bg-luxury-dark-green text-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-luxury-gold/20">
                 <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center shrink-0">
                    <Star className="text-luxury-dark-green" size={24} fill="#004225" />
                 </div>
                 <div>
                    <p className="font-bold text-lg">15+ Years</p>
                    <p className="text-xs text-white/60">Legacy of Trust</p>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-luxury-dark-green text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4">A Glimpse of Paradise</h2>
              <p className="text-white/70 max-w-xl text-lg">
                Explore the architectural brilliance and natural serenity of Jewel Residency through our lens.
              </p>
            </motion.div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary !text-luxury-gold !border-luxury-gold hover:!bg-luxury-gold hover:!text-white mb-2"
            >
              View More Photos
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="col-span-1 md:col-span-2 row-span-2 overflow-hidden rounded-2xl group cursor-pointer relative">
              <img 
                src="/gallery1.png" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt="Main Exterior" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white border border-white/40 px-6 py-2 rounded-full uppercase tracking-widest bg-black/20 backdrop-blur-sm">Grand Entrance</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl aspect-video md:aspect-square group cursor-pointer relative">
              <img 
                src="/gallery2.png" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt="Gardens" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="text-white border border-white/40 px-6 py-2 rounded-full uppercase tracking-widest bg-black/20 backdrop-blur-sm">Luxury Lobby</span>
              </div>
            </div>
             <div className="overflow-hidden rounded-2xl aspect-video md:aspect-square group cursor-pointer relative">
              <img 
                src="/gallery3.png" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt="Interior" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="text-white border border-white/40 px-6 py-2 rounded-full uppercase tracking-widest bg-black/20 backdrop-blur-sm">Modern Balcony</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl aspect-video md:aspect-square group cursor-pointer relative">
              <img 
                src="/gallery4.png" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt="Amenities" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="text-white border border-white/40 px-6 py-2 rounded-full uppercase tracking-widest bg-black/20 backdrop-blur-sm">Social Spaces</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl aspect-video md:aspect-square group cursor-pointer relative">
              <img 
                src="/gallery5.png" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt="View" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="text-white border border-white/40 px-6 py-2 rounded-full uppercase tracking-widest bg-black/20 backdrop-blur-sm">Hill Views</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
             <div className="lg:w-2/5">
                <h2 className="section-title">Prime Dehradun Location</h2>
                <div className="flex items-start gap-4 mb-8">
                  <MapPin className="text-luxury-gold shrink-0 mt-1" size={24} />
                  <div>
                    <p className="text-2xl font-serif text-luxury-dark-green mb-1">ITBP Road, Seema Dwar</p>
                    <p className="text-luxury-dark-oak/70">Located in one of the most prestigious residential corridors of Dehradun, Uttarakhand.</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    "Peaceful residential neighborhood",
                    "Close to prominent schools and hospitals",
                    "Well-connected to Rajpur Road and GMS Road",
                    "Surrounded by natural greenery"
                  ].map((benefit, i) => (
                    <motion.div 
                      key={i} 
                      whileInView={{ x: [ -10, 0 ], opacity: [ 0, 1 ] }}
                      className="flex items-center gap-3 text-luxury-dark-oak/80"
                    >
                      <div className="w-2 h-2 rounded-full bg-luxury-gold"></div>
                      {benefit}
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12 bg-luxury-beige p-8 rounded-2xl border border-luxury-gold/10">
                  <p className="font-serif italic text-luxury-dark-green text-xl mb-4">"Everything you need is just a few minutes away, yet you feel miles away from the chaos."</p>
                  <button className="flex items-center gap-2 text-luxury-gold font-bold uppercase tracking-widest text-sm group">
                    View on Google Maps <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
             </div>

             <div className="lg:w-3/5 h-[500px] rounded-3xl overflow-hidden glass border-8 border-luxury-beige relative">
                <div className="absolute inset-0 bg-gray-200">
                  {/* Visual Map Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center bg-[#e5e7eb] overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" className="opacity-40 grayscale blur-[2px] w-full h-full object-cover" alt="Map Placeholder" />
                    <div className="absolute z-10 p-6 bg-white rounded-2xl shadow-2xl border border-luxury-gold/20 text-center">
                       <MapPin className="text-luxury-dark-green mx-auto mb-4" size={48} fill="#D4AF37" />
                       <h4 className="text-xl font-serif font-bold text-luxury-dark-green">Jewel Residency</h4>
                       <p className="text-sm text-luxury-dark-oak/60 mb-4">ITBP Road, Dehradun</p>
                       <button className="btn-primary py-2 text-sm">Directions</button>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-luxury-beige/30">
        <div className="container mx-auto px-6 text-center">
          <motion.div
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
             variants={fadeIn}
             className="mb-16"
          >
            <h2 className="section-title">Voices of Our Residents</h2>
            <div className="flex items-center justify-center gap-2 mb-2">
               <div className="flex text-luxury-gold">
                  {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="#D4AF37" stroke="none" />)}
               </div>
               <span className="text-3xl font-serif font-bold">4.6/5</span>
            </div>
            <p className="text-luxury-dark-oak/60">Based on 150+ verified resident reviews</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Nice place to stay and the location is too good. Very peaceful surroundings indeed.", author: "Amit Sharma", role: "Resident since 2021" },
              { text: "Excellent environment and peaceful surroundings. The society maintains high standards of cleanliness.", author: "Priya Rawat", role: "Property Owner" },
              { text: "Friendly neighborhood and clean society. Best residential location in Seema Dwar area.", author: "Rahul Singh", role: "Resident" }
            ].map((review, i) => (
              <motion.div 
                key={i}
                whileInView={{ opacity: [0, 1], scale: [0.95, 1] }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-soft border border-luxury-gold/5 text-left relative overflow-hidden"
                style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.03)' }}
              >
                <div className="text-luxury-gold mb-4 opacity-30 select-none text-6xl font-serif absolute top-2 right-6">"</div>
                <div className="flex text-luxury-gold mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#D4AF37" stroke="none" />)}
                </div>
                <p className="text-luxury-dark-oak/80 text-lg mb-8 leading-relaxed italic">"{review.text}"</p>
                <div>
                  <h4 className="font-bold text-luxury-dark-green">{review.author}</h4>
                  <p className="text-sm text-luxury-dark-oak/50">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Section */}
      <section id="enquire" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            className="w-full h-full object-cover blur-sm opacity-10" 
            alt="Background" 
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row bg-white rounded-[40px] overflow-hidden shadow-2xl border border-luxury-gold/10">
            <div className="lg:w-1/2 bg-luxury-dark-green p-12 lg:p-16 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif mb-6">Take the first step toward your dream life.</h2>
                <p className="text-white/70 text-lg mb-10 leading-relaxed">
                  Join the elite community of Jewel Residency. Complete the form or contact us directly on WhatsApp for priority assistance.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                      <Phone size={20} className="text-luxury-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-white/50 uppercase tracking-widest">Call Today</p>
                      <p className="text-xl font-serif">+91 98765-43210</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex items-center gap-4 p-4 glass rounded-2xl border border-white/20 animate-glow">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shrink-0 text-white">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="font-bold">Chat with our Concierge</p>
                  <p className="text-xs text-white/70">Response time: &lt; 5 mins</p>
                </div>
                <button className="ml-auto bg-white text-luxury-dark-green px-4 py-2 rounded-full text-sm font-bold shadow-lg">WhatsApp</button>
              </div>
            </div>

            <div className="lg:w-1/2 p-12 lg:p-16">
              <h3 className="text-3xl font-serif text-luxury-dark-green mb-8">Request Particulars</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-luxury-dark-oak/40 mb-2">Your Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-0 py-3 border-b border-luxury-dark-oak/10 focus:border-luxury-gold outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-luxury-dark-oak/40 mb-2">Telephone Number</label>
                  <input type="tel" placeholder="+91 00000 00000" className="w-full px-0 py-3 border-b border-luxury-dark-oak/10 focus:border-luxury-gold outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-luxury-dark-oak/40 mb-2">Requirement Type</label>
                  <div className="flex gap-4 mt-2">
                    {["Rent", "Buy / Investment", "General Enquiry"].map((type) => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer group">
                        <input type="radio" name="req" className="accent-luxury-gold" />
                        <span className="text-sm text-luxury-dark-oak/70 group-hover:text-luxury-gold transition-colors">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="pt-6">
                  <button type="button" className="btn-primary w-full py-4 text-lg">Request Information</button>
                </div>
                <p className="text-center text-xs text-luxury-dark-oak/40">By clicking, you agree to our privacy terms and authorize us to contact you.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-luxury-dark-oak text-white py-20 border-t border-luxury-gold/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-luxury-gold rounded-lg flex items-center justify-center">
                  <Building2 className="text-luxury-dark-oak" size={24} />
                </div>
                <span className="text-2xl font-serif font-bold tracking-tight text-white">
                  Jewel Residency
                </span>
              </div>
              <p className="text-white/40 max-w-sm mb-8 leading-relaxed">
                Dehradun's premier residential community offering a harmonious blend of luxury, nature, and modern architecture.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-luxury-gold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
              <ul className="space-y-4 text-white/60">
                <li><a href="#" className="hover:text-white transition-colors">Our Lifestyle</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Infrastructure</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Location Guide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-luxury-gold mb-6 uppercase tracking-widest text-sm">Contact Us</h4>
              <p className="text-white/60 mb-2">ITBP Road, Seema Dwar</p>
              <p className="text-white/60 mb-6">Dehradun, Uttarakhand 248001</p>
              <p className="text-white/80 font-bold">+91 98765-43210</p>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/30 text-sm">© 2026 Jewel Residency Dehradun. All rights reserved.</p>
            <div className="flex gap-6">
               <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-luxury-gold hover:text-luxury-dark-oak transition-all">
                  <span className="sr-only">Instagram</span>
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-luxury-gold hover:text-luxury-dark-oak transition-all">
                  <span className="sr-only">Facebook</span>
               </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
