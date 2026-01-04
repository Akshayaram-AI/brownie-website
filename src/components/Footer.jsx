import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative py-16" style={{ backgroundColor: '#2D2420' }}>
      {/* Star Decorations */}
      <div className="star-decoration" style={{ top: '10%', left: '8%' }}>✦</div>
      <div className="star-decoration" style={{ top: '20%', right: '10%' }}>✧</div>
      <div className="star-decoration" style={{ bottom: '25%', left: '15%' }}>✦</div>
      <div className="star-decoration" style={{ bottom: '15%', right: '12%' }}>✧</div>
            {/* Shape Decorations */}
      <div className="shape-decoration shape-circle" style={{ top: '15%', right: '5%' }}></div>
      <div className="shape-decoration shape-square" style={{ bottom: '40%', left: '10%' }}></div>
      <div className="shape-decoration shape-diamond" style={{ top: '30%', left: '20%' }}></div>
      <div className="shape-decoration shape-triangle" style={{ bottom: '30%', right: '18%' }}></div>
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <h3 className="font-display text-3xl font-bold mb-4" style={{ color: '#F9F7F2' }}>
              A3 Brownies
            </h3>
            <p className="text-base mb-6" style={{ color: '#F9F7F2', opacity: 0.7 }}>
              Crafting the fudgiest brownies with love and passion since 2024.
            </p>
            <div className="flex gap-4">
              <a href="#" className="interactive hover:scale-110 transition-transform" style={{ color: '#C66C49' }}>
                <Instagram size={24} />
              </a>
              <a href="#" className="interactive hover:scale-110 transition-transform" style={{ color: '#C66C49' }}>
                <Facebook size={24} />
              </a>
              <a href="#" className="interactive hover:scale-110 transition-transform" style={{ color: '#C66C49' }}>
                <Mail size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4" style={{ color: '#F9F7F2' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' })} className="interactive hover:translate-x-2 transition-transform inline-block" style={{ color: '#F9F7F2', opacity: 0.7 }}>
                  Our Menu
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' })} className="interactive hover:translate-x-2 transition-transform inline-block" style={{ color: '#F9F7F2', opacity: 0.7 }}>
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' })} className="interactive hover:translate-x-2 transition-transform inline-block" style={{ color: '#F9F7F2', opacity: 0.7 }}>
                  Reviews
                </button>
              </li>
              <li>
                <a href="https://wa.me/919894020289" target="_blank" rel="noopener noreferrer" className="interactive hover:translate-x-2 transition-transform inline-block" style={{ color: '#F9F7F2', opacity: 0.7 }}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4" style={{ color: '#F9F7F2' }}>
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={20} style={{ color: '#C66C49' }} />
                <div style={{ color: '#F9F7F2', opacity: 0.7 }}>
                  <div>+91 98940 20289</div>
                  <div>+91 87787 91522</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={20} style={{ color: '#C66C49' }} />
                <span style={{ color: '#F9F7F2', opacity: 0.7 }}>
                  a3brownies@gmail.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} style={{ color: '#C66C49' }} />
                <span style={{ color: '#F9F7F2', opacity: 0.7 }}>
                  Chennai, Tamil Nadu
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t" style={{ borderColor: 'rgba(249, 247, 242, 0.1)' }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm" style={{ color: '#F9F7F2', opacity: 0.5 }}>
              © 2024 A3 Brownies. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="interactive text-sm hover:underline" style={{ color: '#F9F7F2', opacity: 0.5 }}>
                Privacy Policy
              </a>
              <a href="#" className="interactive text-sm hover:underline" style={{ color: '#F9F7F2', opacity: 0.5 }}>
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
