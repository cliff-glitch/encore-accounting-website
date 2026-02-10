
import React from 'react';
import { Page } from '../App';
import Logo from './Logo';
import { MapPin, Phone, Mail, Clock, Linkedin, ChevronRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', page: Page.Home },
    { name: 'About Us', page: Page.About },
    { name: 'Contact', page: Page.Contact },
    { name: 'Free Consultation', page: Page.Consultation },
  ];

  return (
    <footer className="bg-blue-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Logo light className="mb-8" />
            <p className="text-blue-200/70 text-sm leading-relaxed mb-8">
              Empowering small businesses with expert accounting and strategic financial guidance. 
              Let us handle the numbers while you focus on your passion.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.linkedin.com/in/cliff-coon-5465671/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-blue-900 flex items-center justify-center hover:bg-yellow-400 transition-all hover:text-blue-900"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="text-lg font-bold mb-8 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-yellow-400"></span>
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => onNavigate(link.page)}
                    className="flex items-center gap-2 text-blue-200/70 hover:text-yellow-400 transition-colors group"
                  >
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold mb-8 relative inline-block">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-yellow-400"></span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-bold text-white mb-1">Office Location</p>
                    <p className="text-blue-200/70 text-sm">Belmont, NH 03220</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-bold text-white mb-1">Call Us</p>
                    <p className="text-blue-200/70 text-sm">+1 (774) 345-3764</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-bold text-white mb-1">Email Us</p>
                    <p className="text-blue-200/70 text-sm">info@encore-accounting.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-bold text-white mb-1">Working Hours</p>
                    <p className="text-blue-200/70 text-sm">Mon - Fri: 9:00 AM - 5:00 PM</p>
                    <p className="text-blue-200/70 text-xs mt-1">Appointment Only</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-blue-900 flex justify-center items-center">
          <p className="text-blue-300/50 text-sm text-center">
            &copy; {currentYear} Encore Accounting, LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
