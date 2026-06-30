import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, ExternalLink, Check, Zap, Palette, Video, Briefcase, Award, Star, MessageCircle, Send, ChevronUp } from 'lucide-react';

export default function GFXMediaPortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioFilter, setPortfolioFilter] = useState('all');
  const [selectedPortfolioItem, setSelectedPortfolioItem] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const portfolioItems = [
    { id: 1, title: 'Luxury Apartment Campaign', category: 'branding', image: '/uploads/EveryweekFlier.jpg' },
    { id: 2, title: 'Real Estate Showcase', category: 'video', image: '/uploads/Berlin_Friday.jpg' },
    { id: 3, title: 'Brand Identity Design', category: 'graphic', image: '/uploads/Berlitz_Flier.jpg' },
    { id: 4, title: 'Music Video Production', category: 'video', image: '/uploads/Global_Edge.jpg' },
    { id: 5, title: 'Social Media Content', category: 'graphic', image: '/uploads/Did_You_Know.jpg' },
    { id: 6, title: 'Corporate Flyer', category: 'flyer', image: '/uploads/Escape_the_hustle.jpg' },
    { id: 7, title: 'Property Branding', category: 'branding', image: '/uploads/Mall_Price.jpg' },
    { id: 8, title: 'Marketing Materials', category: 'graphic', image: '/uploads/Apr_29_01.jpg' },
  ];

  const filteredPortfolio = portfolioFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === portfolioFilter);

  const testimonials = [
    { name: 'CEO, Global Enterprises', text: 'GFX Media transformed our brand identity. Professional, creative, and delivered beyond expectations.', image: '👨‍💼' },
    { name: 'Marketing Manager, Tech Startup', text: 'Outstanding video production and design work. They understand our vision and execute flawlessly.', image: '👩‍💻' },
    { name: 'Real Estate Developer', text: 'The cinematography for our property listings is absolutely stunning. Highly recommend!', image: '👨‍🏫' },
  ];

  const services = [
    { icon: '🎨', title: 'Brand Identity Design', desc: 'Logo, color schemes, and comprehensive brand guidelines' },
    { icon: '✏️', title: 'Graphic Design', desc: 'Posters, banners, and visual content for all media' },
    { icon: '📱', title: 'Social Media Design', desc: 'Eye-catching posts and campaigns that drive engagement' },
    { icon: '🎬', title: 'Content Creation', desc: 'Professional photos and creative visual content' },
    { icon: '🎞️', title: 'Motion Graphics', desc: 'Animated videos and dynamic visual effects' },
    { icon: '✂️', title: 'Video Editing', desc: 'Professional editing, color grading, and effects' },
    { icon: '💡', title: 'Creative Strategy', desc: 'Concept development and creative direction' },
    { icon: '📊', title: 'Marketing Materials', desc: 'Brochures, pitch decks, and promotional materials' },
  ];

  const faqItems = [
    { q: 'How long does delivery take?', a: 'Typical project delivery is 7-14 days depending on scope. Rush deliveries available upon request.' },
    { q: 'Do you offer revisions?', a: 'Yes! We include up to 3 rounds of revisions in all our projects. Additional revisions are available.' },
    { q: 'How do clients make payments?', a: 'We accept bank transfers, credit cards, and PayPal. A 50% deposit is required to begin work.' },
    { q: 'Can you work with international clients?', a: 'Absolutely! We work with clients worldwide and are experienced in handling international projects.' },
  ];

  return (
    <div className="bg-black text-white overflow-hidden">
      {/* Cursor effect */}
      <style>{`
        * { cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><circle cx="10" cy="10" r="5" fill="%23D4AF37"/></svg>') 10 10, auto; }
        a, button { cursor: pointer; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.3); } 50% { box-shadow: 0 0 30px rgba(212, 175, 55, 0.5); } }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .fade-in-up { animation: fadeInUp 0.8s ease-out; }
        .bg-gradient-dark { background: linear-gradient(135deg, #0a1f2e 0%, #001f3f 50%, #051433 100%); }
        .text-gold { color: #D4AF37; }
        .border-gold { border-color: #D4AF37; }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-md border-b border-gold/20 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="text-2xl font-bold text-gold">GFX Media</div>
          <div className="hidden md:flex gap-8 text-sm">
            {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-gold transition-colors">{item}</a>
            ))}
          </div>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/90 border-t border-gold/20">
            {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="block px-4 py-3 text-sm hover:text-gold transition-colors">{item}</a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 relative bg-gradient-dark overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="absolute animate-float opacity-20" style={{
              width: '300px', height: '300px', 
              background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
              left: `${20 + i * 30}%`, top: `${-50 + i * 40}%`,
              animation: `float ${4 + i}s ease-in-out infinite`
            }} />
          ))}
        </div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 fade-in-up">
            Luxury in <span className="text-gold">Motion</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto fade-in-up">
            At GFX Media, we create bold, strategic, and visually compelling designs that help businesses and individuals build a strong identity, connect with their audience, and leave a lasting impression.
          </p>
          <div className="flex gap-4 justify-center flex-wrap fade-in-up">
            <a href="#portfolio" className="px-8 py-3 bg-gold text-black font-semibold rounded-lg hover:bg-gold/90 transition-all transform hover:scale-105">View Portfolio</a>
            <a href="#contact" className="px-8 py-3 border-2 border-gold text-gold font-semibold rounded-lg hover:bg-gold/10 transition-all">Hire Me</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gold">About GFX Media</h2>
        <div className="bg-gray-900/50 border border-gold/30 rounded-xl p-8 md:p-12 text-center">
          <p className="text-lg text-gray-300 leading-relaxed">
            At GFX Media, we believe every brand has a story worth telling. We create bold, strategic, and visually compelling designs that help businesses and individuals build a strong identity, connect with their audience, and leave a lasting impression. Every project is driven by creativity, purpose, and attention to detail.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gold">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div key={i} className="group bg-gray-900/50 border border-gold/20 rounded-lg p-6 hover:border-gold hover:shadow-lg hover:shadow-gold/20 transition-all transform hover:scale-105 cursor-pointer">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-gold transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gold">Our Work</h2>
        
        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {['all', 'graphic', 'branding', 'flyer', 'video'].map(filter => (
            <button
              key={filter}
              onClick={() => setPortfolioFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                portfolioFilter === filter
                  ? 'bg-gold text-black'
                  : 'border border-gold/50 text-gold hover:border-gold'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPortfolio.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedPortfolioItem(item)}
              className="group relative bg-gray-900 rounded-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all"
            >
              <img src={item.image} alt={item.title} className="w-full h-64 object-cover group-hover:brightness-75 transition-all" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <ExternalLink size={32} className="text-gold" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                <h3 className="font-semibold text-gold">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPortfolioItem && (
        <div className="fixed inset-0 bg-black/90 z-40 flex items-center justify-center p-4" onClick={() => setSelectedPortfolioItem(null)}>
          <div className="bg-gray-900 rounded-lg max-w-2xl w-full" onClick={e => e.stopPropagation()}>
            <img src={selectedPortfolioItem.image} alt={selectedPortfolioItem.title} className="w-full h-auto rounded-t-lg" />
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gold mb-2">{selectedPortfolioItem.title}</h2>
              <p className="text-gray-400 capitalize mb-4">{selectedPortfolioItem.category}</p>
              <button onClick={() => setSelectedPortfolioItem(null)} className="w-full py-2 bg-gold text-black font-semibold rounded-lg hover:bg-gold/90 transition-all">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Why Choose Section */}
      <section className="py-20 px-4 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gold">Why Choose GFX Media</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap size={32} className="text-gold" />, title: 'Fast Delivery', desc: 'Quick turnaround without compromising quality' },
              { icon: <Award size={32} className="text-gold" />, title: 'Professional Quality', desc: 'World-class designs that rival top agencies' },
              { icon: <Briefcase size={32} className="text-gold" />, title: 'Dedicated Support', desc: 'Your success is our priority from start to finish' },
            ].map((item, i) => (
              <div key={i} className="bg-gray-900/50 border border-gold/30 rounded-lg p-8 text-center hover:border-gold transition-all">
                <div className="flex justify-center mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gold">Our Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { num: 1, title: 'Discuss Project' },
            { num: 2, title: 'Planning' },
            { num: 3, title: 'Design & Production' },
            { num: 4, title: 'Review & Revisions' },
            { num: 5, title: 'Final Delivery' },
          ].map((step, i) => (
            <div key={i} className="relative">
              <div className="bg-gradient-to-br from-gold to-gold/60 rounded-full w-16 h-16 mx-auto flex items-center justify-center font-bold text-black text-2xl mb-4">
                {step.num}
              </div>
              <p className="text-center font-semibold">{step.title}</p>
              {i < 4 && <div className="hidden md:block absolute top-8 -right-4 w-8 h-0.5 bg-gold/50" />}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gold">Client Testimonials</h2>
          <div className="bg-gray-900/50 border border-gold/30 rounded-lg p-8 text-center">
            <div className="text-4xl mb-4">{testimonials[currentTestimonial].image}</div>
            <p className="text-lg text-gray-300 mb-6 italic">"{testimonials[currentTestimonial].text}"</p>
            <p className="font-semibold text-gold mb-8">— {testimonials[currentTestimonial].name}</p>
            <div className="flex justify-center gap-4">
              <button onClick={() => setCurrentTestimonial((p) => (p - 1 + testimonials.length) % testimonials.length)} className="px-4 py-2 border border-gold/50 rounded-lg hover:bg-gold/10 transition-all">←</button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setCurrentTestimonial(i)} className={`w-2 h-2 rounded-full ${i === currentTestimonial ? 'bg-gold' : 'bg-gray-500'}`} />
                ))}
              </div>
              <button onClick={() => setCurrentTestimonial((p) => (p + 1) % testimonials.length)} className="px-4 py-2 border border-gold/50 rounded-lg hover:bg-gold/10 transition-all">→</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gold">FAQ</h2>
        <div className="space-y-4">
          {faqItems.map((item, i) => (
            <div key={i} className="border border-gold/30 rounded-lg overflow-hidden hover:border-gold transition-all">
              <button
                onClick={() => setExpandedFAQ(expandedFAQ === i ? null : i)}
                className="w-full px-6 py-4 flex justify-between items-center bg-gray-900/50 hover:bg-gray-900 transition-colors"
              >
                <span className="font-semibold text-white">{item.q}</span>
                <ChevronDown size={20} className={`text-gold transform transition-transform ${expandedFAQ === i ? 'rotate-180' : ''}`} />
              </button>
              {expandedFAQ === i && (
                <div className="px-6 py-4 bg-gray-900 text-gray-300 border-t border-gold/30">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-900/30">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gold">Let's Work Together</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-900/50 border border-gold/30 rounded-lg p-6">
              <h3 className="font-semibold text-gold mb-4 flex items-center gap-2"><MessageCircle size={20} /> WhatsApp</h3>
              <a href="https://wa.me/2349027267313" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gold transition-colors">+234 (0) 902 726 7313</a>
            </div>
            <div className="bg-gray-900/50 border border-gold/30 rounded-lg p-6">
              <h3 className="font-semibold text-gold mb-4">Email</h3>
              <a href="mailto:emoyonium@gmail.com" className="text-gray-300 hover:text-gold transition-colors">emoyonium@gmail.com</a>
            </div>
          </div>
          <form className="bg-gray-900/50 border border-gold/30 rounded-lg p-8 space-y-4">
            <input type="text" placeholder="Your Name" className="w-full bg-gray-800 border border-gold/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gold focus:outline-none transition-colors" />
            <input type="email" placeholder="Your Email" className="w-full bg-gray-800 border border-gold/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gold focus:outline-none transition-colors" />
            <textarea placeholder="Your Message" rows="5" className="w-full bg-gray-800 border border-gold/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gold focus:outline-none transition-colors" />
            <button type="submit" className="w-full bg-gold text-black font-semibold py-3 rounded-lg hover:bg-gold/90 transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              <Send size={18} /> Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gold/20 bg-black py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-gold mb-2">GFX Media</h3>
          <p className="text-gray-400 mb-6">Luxury in Motion...</p>
          <p className="text-gray-500 text-sm">Copyright © 2026 GFX Media. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/2349027267313" target="_blank" rel="noopener noreferrer" 
        className="fixed bottom-8 right-8 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110 z-40">
        <MessageCircle size={28} />
      </a>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button onClick={scrollToTop} className="fixed bottom-24 right-8 bg-gold text-black p-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110 z-40">
          <ChevronUp size={24} />
        </button>
      )}
    </div>
  );
}
