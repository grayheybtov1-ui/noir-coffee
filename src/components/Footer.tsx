'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { content } from '@/data/translations';
import { Instagram, ArrowUp } from 'lucide-react';

export default function Footer() {
  const { language, setLanguage } = useLanguage();
  const t = content[language].footer;
  const nav = content[language].nav;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToId = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const elem = document.querySelector(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-espresso-900 text-cream-100 border-t border-espresso-800 pt-20 pb-12 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-espresso-800">
          
          {/* Brand Philosophy (5 cols) */}
          <div className="md:col-span-5">
            <span className="font-serif text-3xl tracking-[0.22em] text-cream-100 font-medium block mb-2">
              NOIR COFFEE
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-caramel font-mono block mb-6">
              SPECIALTY COFFEE ROASTERS · BAKU
            </span>
            <p className="text-sm text-cream-200/70 font-light leading-relaxed max-w-sm mb-6">
              {t.brandDesc}
            </p>
            <div className="inline-block px-3 py-1 bg-espresso-800 text-[10px] font-mono text-caramel tracking-wider uppercase border border-espresso-700">
              {t.squareNotice}
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-mono tracking-widest text-caramel uppercase mb-6">
              {t.quickLinks}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => scrollToId(e, '#home')}
                  className="text-cream-200/80 hover:text-cream-100 transition-colors"
                >
                  {nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#menu"
                  onClick={(e) => scrollToId(e, '#menu')}
                  className="text-cream-200/80 hover:text-cream-100 transition-colors"
                >
                  {nav.menu}
                </a>
              </li>
              <li>
                <a
                  href="#signatures"
                  onClick={(e) => scrollToId(e, '#signatures')}
                  className="text-cream-200/80 hover:text-cream-100 transition-colors"
                >
                  {nav.signatures}
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  onClick={(e) => scrollToId(e, '#story')}
                  className="text-cream-200/80 hover:text-cream-100 transition-colors"
                >
                  {nav.culture}
                </a>
              </li>
              <li>
                <a
                  href="#today"
                  onClick={(e) => scrollToId(e, '#today')}
                  className="text-cream-200/80 hover:text-cream-100 transition-colors"
                >
                  {nav.today}
                </a>
              </li>
              <li>
                <a
                  href="#space"
                  onClick={(e) => scrollToId(e, '#space')}
                  className="text-cream-200/80 hover:text-cream-100 transition-colors"
                >
                  {nav.space}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours (4 cols) */}
          <div className="md:col-span-4 space-y-6">
            <div>
              <h4 className="text-xs font-mono tracking-widest text-caramel uppercase mb-3">
                {t.contact}
              </h4>
              <p className="text-sm text-cream-200/80 font-light">
                {content[language].visit.addressValue}
              </p>
              <a
                href="tel:+994124932026"
                className="font-mono text-sm text-caramel hover:underline block mt-2"
              >
                +994 12 493 20 26
              </a>
            </div>

            <div>
              <h4 className="text-xs font-mono tracking-widest text-caramel uppercase mb-2">
                {t.workingHours}
              </h4>
              <p className="text-xs font-mono text-cream-200/70">
                {content[language].visit.hoursWeekday}
              </p>
              <p className="text-xs font-mono text-cream-200/70 mt-1">
                {content[language].visit.hoursWeekend}
              </p>
            </div>

            {/* Language Selection in Footer */}
            <div className="pt-2">
              <span className="text-xs font-mono text-muted-grey uppercase block mb-2">
                {language === 'az' ? 'Dil seçimi:' : language === 'ru' ? 'Язык:' : 'Language:'}
              </span>
              <div className="inline-flex flex-wrap items-center border border-espresso-700 bg-espresso-800 p-0.5">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 text-xs font-mono ${
                    language === 'en' ? 'bg-caramel text-cream-100 font-semibold' : 'text-cream-200/70 hover:text-cream-100'
                  }`}
                >
                  ENGLISH
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('az')}
                  className={`px-3 py-1 text-xs font-mono ${
                    language === 'az' ? 'bg-caramel text-cream-100 font-semibold' : 'text-cream-200/70 hover:text-cream-100'
                  }`}
                >
                  AZƏRBAYCAN
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ru')}
                  className={`px-3 py-1 text-xs font-mono ${
                    language === 'ru' ? 'bg-caramel text-cream-100 font-semibold' : 'text-cream-200/70 hover:text-cream-100'
                  }`}
                >
                  РУССКИЙ
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-cream-200/60">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} NOIR COFFEE BAKU. {t.rights}
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-cream-100 transition-colors uppercase tracking-wider"
          >
            <span>
              {language === 'az' ? 'Yuxarı qayıt' : language === 'ru' ? 'Наверх' : 'Back to top'}
            </span>
            <ArrowUp className="w-4 h-4 text-caramel" />
          </button>
        </div>

      </div>
    </footer>
  );
}
