'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { content } from '@/data/translations';
import FloatingBeansBackground from './FloatingBeansBackground';
import { ArrowDownRight, Compass } from 'lucide-react';

export default function Hero() {
  const { language } = useLanguage();
  const t = content[language].hero;

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const elem = document.querySelector(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-28 pb-16 md:py-36 bg-cream-100 overflow-hidden border-b border-beige-200">
      {/* Ambient drifting coffee beans with depth */}
      <FloatingBeansBackground density="light" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        {/* Asymmetrical Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Magazine Typography & Slogan */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Kicker badge */}
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-[1px] bg-caramel"></span>
              <span className="text-xs font-mono tracking-[0.28em] text-caramel uppercase font-medium">
                {t.kicker}
              </span>
            </div>

            {/* Editorial Main Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[82px] text-espresso-900 leading-[0.98] font-normal tracking-tight mb-8">
              <span className="block">{t.headlinePrimary}</span>
              <span className="italic font-light text-espresso-800 block">
                {t.headlineSecondary}
              </span>
            </h1>

            {/* Editorial Subtext */}
            <p className="text-base sm:text-lg md:text-xl text-espresso-900/80 font-light leading-relaxed max-w-xl mb-10">
              {t.subtext}
            </p>

            {/* Action Buttons (100% square corners) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-14">
              <a
                href="#menu"
                onClick={(e) => scrollToSection(e, '#menu')}
                className="px-8 py-4 bg-espresso-900 hover:bg-espresso-800 text-cream-100 text-xs tracking-[0.2em] uppercase font-medium text-center transition-all duration-200 border border-espresso-900 hover:border-espresso-800 group flex items-center justify-center gap-3"
              >
                <span>{t.exploreMenu}</span>
                <ArrowDownRight className="w-4 h-4 text-caramel group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#space"
                onClick={(e) => scrollToSection(e, '#space')}
                className="px-8 py-4 bg-transparent hover:bg-cream-200/60 text-espresso-900 text-xs tracking-[0.2em] uppercase font-medium text-center transition-all duration-200 border border-espresso-900 flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4 text-espresso-900" />
                <span>{t.discoverSpace}</span>
              </a>
            </div>

            {/* Specialty Stats Grid (Editorial Craft Metrics) */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-beige-200">
              <div>
                <span className="block font-serif text-2xl md:text-3xl text-espresso-900 font-normal">
                  1850m
                </span>
                <span className="text-[11px] font-mono text-muted-grey uppercase tracking-wider block mt-0.5">
                  {t.stats.altitude}
                </span>
              </div>
              <div className="border-l border-beige-200 pl-4">
                <span className="block font-serif text-2xl md:text-3xl text-espresso-900 font-normal">
                  86+ SCA
                </span>
                <span className="text-[11px] font-mono text-muted-grey uppercase tracking-wider block mt-0.5">
                  {t.stats.singleOrigin}
                </span>
              </div>
              <div className="border-l border-beige-200 pl-4">
                <span className="block font-serif text-2xl md:text-3xl text-espresso-900 font-normal">
                  Fresh
                </span>
                <span className="text-[11px] font-mono text-muted-grey uppercase tracking-wider block mt-0.5">
                  {t.stats.roast}
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Layered Editorial Magazine Photography */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Large Image (Barista & Espresso Craft) */}
              <div className="relative h-[440px] sm:h-[500px] md:h-[560px] w-full border border-espresso-900/10 shadow-lg overflow-hidden bg-espresso-900">
                <Image
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85"
                  alt="NOIR Coffee Artisan Barista Preparation"
                  fill
                  priority
                  className="object-cover editorial-img-zoom brightness-95"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />

                {/* Editorial Tag Overlay */}
                <div className="absolute top-6 left-6 bg-espresso-900/90 text-cream-100 px-3.5 py-1.5 text-[10px] font-mono tracking-widest uppercase">
                  BATCH NO. 44 · BAKU ROAST
                </div>

                {/* Slogan Quote Bottom Banner */}
                <div className="absolute bottom-0 inset-x-0 bg-espresso-900/95 backdrop-blur-sm p-5 text-cream-100 border-t border-espresso-800">
                  <p className="font-serif italic text-base md:text-lg text-cream-100 font-light">
                    &ldquo;{t.slogan}&rdquo;
                  </p>
                  <span className="text-[10px] font-mono text-caramel tracking-wider uppercase mt-1 block">
                    NOIR COFFEE ARCHIVE · EST. 2024
                  </span>
                </div>
              </div>

              {/* Secondary Layered Thumbnail (Latte Art Detail) */}
              <div className="hidden sm:block absolute -bottom-8 -left-10 w-44 h-48 border-4 border-cream-100 shadow-xl overflow-hidden bg-espresso-900 z-20">
                <Image
                  src="https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=500&q=80"
                  alt="Precision Latte Art"
                  fill
                  className="object-cover"
                  sizes="180px"
                />
              </div>

              {/* Decorative Geometric Corner Accent */}
              <div className="hidden sm:block absolute -top-4 -right-4 w-12 h-12 border-t-2 border-r-2 border-caramel pointer-events-none" />

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
