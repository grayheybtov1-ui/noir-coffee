'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { content, signatureCoffees } from '@/data/translations';
import { ArrowUpRight, Flame } from 'lucide-react';

export default function SignatureCoffees() {
  const { language } = useLanguage();
  const t = content[language].signatures;

  const scrollToMenu = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const elem = document.querySelector('#menu');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="signatures" className="py-24 md:py-32 bg-cream-100 border-b border-beige-200 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-caramel uppercase mb-3">
              <span className="w-6 h-[1px] bg-caramel"></span>
              {t.kicker}
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-espresso-900 leading-[1.08] font-normal tracking-tight">
              {t.title}
            </h2>
            <p className="mt-4 text-base md:text-lg text-muted-grey font-light leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <a
            href="#menu"
            onClick={scrollToMenu}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-espresso-900 hover:text-caramel transition-colors group"
          >
            <span>{t.viewMenu}</span>
            <ArrowUpRight className="w-4 h-4 text-caramel group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Asymmetric Editorial Grid (NOT identical cards) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Card 1: NOIR ESPRESSO (Featured tall card, 7 cols) */}
          <div className="md:col-span-7 bg-white border border-beige-200 p-6 md:p-8 flex flex-col justify-between group hover:border-espresso-900 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif text-3xl md:text-4xl text-espresso-900/30 font-light">
                  {signatureCoffees[0].number}
                </span>
                <span className="text-xs font-mono font-medium text-caramel bg-cream-100 px-3 py-1">
                  {signatureCoffees[0].origin}
                </span>
              </div>

              <div className="relative h-[280px] md:h-[360px] w-full mb-6 overflow-hidden bg-cream-200 editorial-img-container">
                <Image
                  src={signatureCoffees[0].image}
                  alt={signatureCoffees[0].name[language]}
                  fill
                  className="object-cover editorial-img-zoom"
                  sizes="(max-width: 768px) 100vw, 55vw"
                />
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-serif text-2xl md:text-3xl text-espresso-900 font-normal">
                  {signatureCoffees[0].name[language]}
                </h3>
                <span className="font-mono text-xl font-semibold text-espresso-900">
                  {signatureCoffees[0].price.toFixed(2)} AZN
                </span>
              </div>

              <p className="text-xs font-medium text-caramel uppercase tracking-wider mb-3">
                {signatureCoffees[0].tagline[language]}
              </p>

              <p className="text-sm text-espresso-900/70 font-light leading-relaxed mb-6">
                {signatureCoffees[0].description[language]}
              </p>
            </div>

            {/* Tasting Notes */}
            <div className="pt-4 border-t border-beige-100 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase text-muted-grey mr-1">
                {language === 'az' ? 'Notlar:' : language === 'ru' ? 'Ноты:' : 'Notes:'}
              </span>
              {signatureCoffees[0].notes[language].map((note) => (
                <span
                  key={note}
                  className="text-[11px] font-mono text-espresso-900 bg-cream-100 border border-beige-200 px-2.5 py-1"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2: SIGNATURE LATTE (5 cols) */}
          <div className="md:col-span-5 bg-white border border-beige-200 p-6 md:p-8 flex flex-col justify-between group hover:border-espresso-900 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif text-3xl md:text-4xl text-espresso-900/30 font-light">
                  {signatureCoffees[1].number}
                </span>
                <span className="text-xs font-mono font-medium text-caramel bg-cream-100 px-3 py-1">
                  {signatureCoffees[1].origin}
                </span>
              </div>

              <div className="relative h-[240px] md:h-[280px] w-full mb-6 overflow-hidden bg-cream-200 editorial-img-container">
                <Image
                  src={signatureCoffees[1].image}
                  alt={signatureCoffees[1].name[language]}
                  fill
                  className="object-cover editorial-img-zoom"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-serif text-2xl md:text-3xl text-espresso-900 font-normal">
                  {signatureCoffees[1].name[language]}
                </h3>
                <span className="font-mono text-xl font-semibold text-espresso-900">
                  {signatureCoffees[1].price.toFixed(2)} AZN
                </span>
              </div>

              <p className="text-xs font-medium text-caramel uppercase tracking-wider mb-3">
                {signatureCoffees[1].tagline[language]}
              </p>

              <p className="text-sm text-espresso-900/70 font-light leading-relaxed mb-6">
                {signatureCoffees[1].description[language]}
              </p>
            </div>

            <div className="pt-4 border-t border-beige-100 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase text-muted-grey mr-1">
                {language === 'az' ? 'Notlar:' : language === 'ru' ? 'Ноты:' : 'Notes:'}
              </span>
              {signatureCoffees[1].notes[language].map((note) => (
                <span
                  key={note}
                  className="text-[11px] font-mono text-espresso-900 bg-cream-100 border border-beige-200 px-2.5 py-1"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3: CARAMEL CLOUD (5 cols) */}
          <div className="md:col-span-5 bg-white border border-beige-200 p-6 md:p-8 flex flex-col justify-between group hover:border-espresso-900 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif text-3xl md:text-4xl text-espresso-900/30 font-light">
                  {signatureCoffees[2].number}
                </span>
                <span className="text-xs font-mono font-medium text-caramel bg-cream-100 px-3 py-1">
                  {signatureCoffees[2].origin}
                </span>
              </div>

              <div className="relative h-[240px] md:h-[280px] w-full mb-6 overflow-hidden bg-cream-200 editorial-img-container">
                <Image
                  src={signatureCoffees[2].image}
                  alt={signatureCoffees[2].name[language]}
                  fill
                  className="object-cover editorial-img-zoom"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-serif text-2xl md:text-3xl text-espresso-900 font-normal">
                  {signatureCoffees[2].name[language]}
                </h3>
                <span className="font-mono text-xl font-semibold text-espresso-900">
                  {signatureCoffees[2].price.toFixed(2)} AZN
                </span>
              </div>

              <p className="text-xs font-medium text-caramel uppercase tracking-wider mb-3">
                {signatureCoffees[2].tagline[language]}
              </p>

              <p className="text-sm text-espresso-900/70 font-light leading-relaxed mb-6">
                {signatureCoffees[2].description[language]}
              </p>
            </div>

            <div className="pt-4 border-t border-beige-100 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase text-muted-grey mr-1">
                {language === 'az' ? 'Notlar:' : language === 'ru' ? 'Ноты:' : 'Notes:'}
              </span>
              {signatureCoffees[2].notes[language].map((note) => (
                <span
                  key={note}
                  className="text-[11px] font-mono text-espresso-900 bg-cream-100 border border-beige-200 px-2.5 py-1"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Card 4: COLD BREW (7 cols, wide editorial showcase) */}
          <div className="md:col-span-7 bg-white border border-beige-200 p-6 md:p-8 flex flex-col justify-between group hover:border-espresso-900 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif text-3xl md:text-4xl text-espresso-900/30 font-light">
                  {signatureCoffees[3].number}
                </span>
                <span className="text-xs font-mono font-medium text-caramel bg-cream-100 px-3 py-1">
                  {signatureCoffees[3].origin}
                </span>
              </div>

              <div className="relative h-[280px] md:h-[360px] w-full mb-6 overflow-hidden bg-cream-200 editorial-img-container">
                <Image
                  src={signatureCoffees[3].image}
                  alt={signatureCoffees[3].name[language]}
                  fill
                  className="object-cover editorial-img-zoom"
                  sizes="(max-width: 768px) 100vw, 55vw"
                />
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-serif text-2xl md:text-3xl text-espresso-900 font-normal">
                  {signatureCoffees[3].name[language]}
                </h3>
                <span className="font-mono text-xl font-semibold text-espresso-900">
                  {signatureCoffees[3].price.toFixed(2)} AZN
                </span>
              </div>

              <p className="text-xs font-medium text-caramel uppercase tracking-wider mb-3">
                {signatureCoffees[3].tagline[language]}
              </p>

              <p className="text-sm text-espresso-900/70 font-light leading-relaxed mb-6">
                {signatureCoffees[3].description[language]}
              </p>
            </div>

            <div className="pt-4 border-t border-beige-100 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase text-muted-grey mr-1">
                {language === 'az' ? 'Notlar:' : language === 'ru' ? 'Ноты:' : 'Notes:'}
              </span>
              {signatureCoffees[3].notes[language].map((note) => (
                <span
                  key={note}
                  className="text-[11px] font-mono text-espresso-900 bg-cream-100 border border-beige-200 px-2.5 py-1"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
