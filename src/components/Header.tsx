'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { content } from '@/data/translations';
import { Menu, X, ArrowUpRight, Globe, Coffee, MapPin, Clock } from 'lucide-react';

export default function Header() {
  const { language, setLanguage } = useLanguage();
  const t = content[language].nav;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.home },
    { href: '#menu', label: t.menu },
    { href: '#signatures', label: t.signatures },
    { href: '#story', label: t.culture },
    { href: '#today', label: t.today },
    { href: '#space', label: t.space },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-cream-100/95 backdrop-blur-md border-b border-beige-200 py-4 shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Left: Professional Wordmark Logo (NO cliché icons) */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex flex-col items-start focus:outline-none"
          >
            <span className="font-serif text-2xl md:text-3xl tracking-[0.22em] text-espresso-900 font-medium group-hover:text-caramel transition-colors">
              NOIR COFFEE
            </span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-muted-grey font-mono -mt-0.5">
              SPECIALTY · BAKU
            </span>
          </a>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs uppercase tracking-[0.16em] text-espresso-900/80 hover:text-caramel transition-colors font-medium relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-caramel hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Language Switcher & Visit CTA */}
          <div className="hidden sm:flex items-center space-x-5">
            {/* Bilingual Switcher (AZ / EN) */}
            <div className="flex items-center border border-beige-200 bg-white/70 p-0.5">
              <button
                type="button"
                onClick={() => setLanguage('az')}
                className={`px-2.5 py-1 text-[11px] font-mono tracking-wider transition-colors ${
                  language === 'az'
                    ? 'bg-espresso-900 text-cream-100 font-semibold'
                    : 'text-muted-grey hover:text-espresso-900'
                }`}
              >
                AZ
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 text-[11px] font-mono tracking-wider transition-colors ${
                  language === 'en'
                    ? 'bg-espresso-900 text-cream-100 font-semibold'
                    : 'text-muted-grey hover:text-espresso-900'
                }`}
              >
                EN
              </button>
            </div>

            {/* Visit Us CTA Button (Square border, editorial style) */}
            <a
              href="#visit"
              onClick={(e) => handleNavClick(e, '#visit')}
              className="px-5 py-2.5 bg-espresso-900 hover:bg-espresso-800 text-cream-100 text-xs tracking-[0.16em] uppercase font-medium transition-all duration-200 border border-espresso-900 hover:border-espresso-800"
            >
              {t.visitButton}
            </a>
          </div>

          {/* Mobile Menu Button & Mobile Lang Toggle */}
          <div className="flex sm:hidden items-center space-x-3">
            <div className="flex items-center border border-beige-200 bg-white p-0.5">
              <button
                type="button"
                onClick={() => setLanguage('az')}
                className={`px-2 py-0.5 text-[10px] font-mono ${
                  language === 'az' ? 'bg-espresso-900 text-cream-100' : 'text-muted-grey'
                }`}
              >
                AZ
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 text-[10px] font-mono ${
                  language === 'en' ? 'bg-espresso-900 text-cream-100' : 'text-muted-grey'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-espresso-900 text-espresso-900 hover:bg-espresso-900 hover:text-cream-100 transition-colors"
              aria-label={mobileMenuOpen ? 'Menyunu bağla' : 'Menyunu aç'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer (100% square corners, zero radius) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-cream-100 flex flex-col justify-between p-6 pt-24 border-b border-beige-200 overflow-y-auto sm:hidden animate-in fade-in duration-200">
          <div className="space-y-6">
            <div className="text-[10px] font-mono tracking-[0.25em] text-caramel uppercase">
              NOIR SPECIALTY COFFEE · BAKU
            </div>

            <nav className="flex flex-col space-y-4">
              {navLinks.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-serif text-2xl text-espresso-900 hover:text-caramel transition-colors flex items-center justify-between border-b border-beige-200 pb-3"
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-mono text-muted-grey">0{idx + 1}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 mt-6 border-t border-beige-200 space-y-4">
            <div className="flex items-center gap-2 text-xs text-muted-grey font-mono">
              <MapPin className="w-4 h-4 text-caramel" />
              <span>Nizami küç. 48 / Fəvvarələr Meydanı, Bakı</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-grey font-mono">
              <Clock className="w-4 h-4 text-caramel" />
              <span>Hər gün: 08:00 – 23:00</span>
            </div>

            <a
              href="#visit"
              onClick={(e) => handleNavClick(e, '#visit')}
              className="block w-full py-3.5 bg-espresso-900 text-cream-100 text-center text-xs tracking-widest uppercase font-medium"
            >
              {t.visitButton}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
