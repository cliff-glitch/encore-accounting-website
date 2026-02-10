
import React, { useState } from 'react';
import { Page } from '../App';
import Logo from './Logo';
import { Menu, X, Phone, Mail } from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', page: Page.Home },
    { name: 'About', page: Page.About },
    { name: 'Contact', page: Page.Contact },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar - Contact Info */}
      <div className="bg-blue-900 text-white text-[10px] md:text-xs py-2 px-4 md:px-8 flex justify-end gap-6 border-b border-blue-800/30">
        <div className="flex items-center gap-2">
          <Phone size={12} className="text-yellow-400" />
          <span>(774) 345-3764</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail size={12} className="text-yellow-400" />
          <span>info@encore-accounting.com</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate(Page.Home)}>
            <Logo />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => onNavigate(link.page)}
                className={`text-sm font-semibold transition-colors duration-200 ${
                  currentPage === link.page
                    ? 'text-blue-900 border-b-2 border-yellow-400'
                    : 'text-gray-600 hover:text-blue-900'
                } py-2`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => onNavigate(Page.Consultation)}
              className="bg-yellow-400 text-blue-900 px-6 py-2.5 rounded-md text-sm font-bold hover:bg-yellow-500 transition-all shadow-sm hover:shadow-md"
            >
              Free Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-blue-900 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 pb-4 px-4 shadow-xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-2 mt-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  onNavigate(link.page);
                  setIsOpen(false);
                }}
                className={`text-left px-4 py-3 rounded-lg text-base font-medium ${
                  currentPage === link.page
                    ? 'bg-blue-50 text-blue-900'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate(Page.Consultation);
                setIsOpen(false);
              }}
              className="mt-2 bg-yellow-400 text-blue-900 w-full px-4 py-4 rounded-lg text-base font-bold text-center"
            >
              Free Consultation
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
