import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from './SmartLink';
import { Menu, X, Phone, Leaf, FileText } from 'lucide-react';
import { NavigationLinks } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hintergrundfarbe anpassen
  const navClass = `fixed w-full z-50 transition-all duration-500 bg-[#1a261b] shadow-lg py-4`;

  const textColor = 'text-white';
  const logoColor = 'text-white';
  const hoverColor = 'text-gold-500';

  const navLinks = [
    { name: 'Startseite', path: NavigationLinks.HOME },
    { name: '3D-Zaunplaner', path: '/zaun-konfigurator', isNew: true },
    { name: 'Leistungen', path: NavigationLinks.SERVICES },
    { name: 'Standorte', path: NavigationLinks.LOCATIONS },
    { name: 'Projekte', path: NavigationLinks.PROJECTS },
    { name: 'Galerie', path: NavigationLinks.GALLERY },
    { name: 'Über Uns', path: NavigationLinks.ABOUT },
    { name: 'Kontakt', path: NavigationLinks.CONTACT },
  ];

  return (
    <>
      <nav className={navClass}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            {/* Logo */}
            <Link to={NavigationLinks.HOME} className="flex flex-col items-center group z-50">
              <div className={`flex items-center ${logoColor} group-hover:${hoverColor} transition-colors`}>
                <Leaf className="h-8 w-8 mr-2" />
                <div className="flex flex-col">
                  <span className="text-lg font-serif font-bold leading-none"> Luan Allround Service </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xs uppercase tracking-[0.15em] font-bold transition-all duration-300 border-b-2 border-transparent hover:border-gold-500 pb-1 flex items-center gap-1.5 ${location.pathname === link.path ? 'text-gold-500 border-gold-500' : `${textColor} hover:text-gold-500`
                    }`}
                >
                  <span>{link.name}</span>
                  {link.isNew && (
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-500 text-white tracking-normal shadow-sm animate-pulse">
                      3D
                    </span>
                  )}
                </Link>
              ))}
            </div>

            {/* Kontakt - Desktop */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-6 pl-4 lg:pl-8 lg:border-l lg:border-white/20">
              <a href="tel:+4917647999118" className="flex items-center text-gold-500 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-full border border-gold-500 flex items-center justify-center mr-3 group-hover:bg-gold-500 group-hover:text-earth-900 transition-all">
                  <Phone size={14} />
                </div>
                <span className={`text-sm font-bold tracking-wide ${textColor} group-hover:text-gold-500 transition-colors`}>+49 17647999118

                </span>
              </a>
            </div>

            {/* Mobile Menü Button */}
            <div className="md:hidden flex items-center z-50">
              <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-gold-500 transition-colors p-2">
                {isOpen ? <X size={32} /> : <Menu size={32} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menü Overlay */}
        <div className={`fixed inset-0 bg-[#1a261b] transform transition-transform duration-500 ease-in-out z-40 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col items-center justify-center h-full space-y-8 pt-16">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-serif text-white hover:text-gold-500 transition-colors flex items-center gap-2.5"
              >
                <span>{link.name}</span>
                {link.isNew && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-sm">
                    3D
                  </span>
                )}
              </Link>
            ))}

            <div className="mt-12 flex flex-col items-center space-y-4 border-t border-white/10 pt-12 w-48">
              <a href="mailto:luanallroundservice@gmail.com" className="flex flex-col items-center text-gold-500">
                <span className="text-xl font-serif text-white">luanallroundservice@gmail.com</span>
              </a>
              <a href="tel:+4917647999118" className="flex flex-col items-center text-gold-500">
                <Phone size={32} className="mb-2" />
                <span className="text-xl font-serif text-white">+49 17647999118</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Platz für die feste Navbar */}
      <div className="h-20"></div>
    </>
  );
};

export default Navbar;
