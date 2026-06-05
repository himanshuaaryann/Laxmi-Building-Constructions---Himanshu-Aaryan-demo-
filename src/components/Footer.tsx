import { Phone, MapPin, Mail, Clock, MessageCircle, ArrowUp } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#legacy' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  'Waterproofing',
  'Civil Contracting',
  'Building Construction',
  'Renovation',
  'Painting',
  'Repair & Rehabilitation',
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-brand-green-dark text-white relative overflow-hidden">
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold via-brand-green to-brand-gold" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-brand-green flex items-center justify-center border-2 border-brand-gold/30">
                <span className="text-white font-bold text-xl font-[Playfair_Display]">L</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg leading-tight font-[Playfair_Display]">
                  LAXMI BUILDING
                </h3>
                <p className="text-white/50 text-xs tracking-wider uppercase">Constructions</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-5">
              Serving Delhi Since 1984. 42+ Years of Trusted Construction Excellence across Delhi NCR.
            </p>
            <a
              href="https://wa.me/918725838779"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-green-600 transition-all"
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 text-sm hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-white/70 text-sm hover:text-brand-gold transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-brand-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/50 text-xs">Phone</p>
                  <a href="tel:+918725838779" className="text-white text-sm hover:text-brand-gold transition-colors">
                    +91 87258 38779
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-brand-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/50 text-xs">Email</p>
                  <p className="text-white text-sm">info@laxmiconstructions.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/50 text-xs">Address</p>
                  <p className="text-white text-sm">New Delhi, India</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-brand-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/50 text-xs">Hours</p>
                  <p className="text-white text-sm">Mon - Sat: 9AM - 7PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Laxmi Building Constructions. Serving Delhi Since 1984. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-brand-green flex items-center justify-center hover:bg-brand-gold transition-colors"
          >
            <ArrowUp size={18} className="text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
}
