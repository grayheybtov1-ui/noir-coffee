'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { content, cultureSteps } from '@/data/translations';

export default function CoffeeCulture() {
  const { language } = useLanguage();
  const t = content[language].culture;

  return (
    <section id="culture" className="py-24 md:py-32 bg-espresso-900 text-cream-100 border-b border-espresso-800 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-caramel uppercase mb-3">
            <span className="w-6 h-[1px] bg-caramel"></span>
            {t.kicker}
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream-100 leading-[1.08] font-normal tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base md:text-lg text-cream-200/70 font-light leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Alternating Narrative Steps (Section 8: Alternating layout) */}
        <div className="space-y-24 md:space-y-32">
          {cultureSteps.map((item, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={item.step}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Visual Image Side */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="relative h-[320px] sm:h-[400px] md:h-[460px] w-full border border-espresso-700/80 overflow-hidden bg-espresso-800 editorial-img-container">
                    <Image
                      src={item.image}
                      alt={item.title[language]}
                      fill
                      className="object-cover editorial-img-zoom"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />

                    {/* Step Number Badge */}
                    <div className="absolute top-6 left-6 bg-espresso-900/95 text-caramel font-mono text-sm px-3.5 py-1.5 border border-espresso-700">
                      STEP {item.step}
                    </div>

                    {/* Step Detail Footer Banner */}
                    <div className="absolute bottom-0 inset-x-0 bg-espresso-900/90 backdrop-blur-sm p-4 border-t border-espresso-800">
                      <span className="text-xs font-mono text-cream-200 tracking-wider">
                        {item.detail[language]}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Narrative Text Side */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="max-w-lg">
                    <span className="font-serif text-6xl md:text-7xl text-cream-200/15 block font-light mb-2">
                      {item.step}
                    </span>
                    <h3 className="font-serif text-3xl md:text-4xl text-cream-100 font-normal mb-3">
                      {item.title[language]}
                    </h3>
                    <p className="text-sm font-medium text-caramel uppercase tracking-widest mb-6">
                      {item.subtitle[language]}
                    </p>
                    <p className="text-base text-cream-200/80 font-light leading-relaxed mb-8">
                      {item.description[language]}
                    </p>

                    <div className="inline-block p-4 bg-espresso-800/80 border-l-2 border-caramel">
                      <p className="text-xs font-mono text-cream-200/90 leading-normal">
                        {language === 'az'
                          ? 'Dəqiqlik və sevgi hər bir qurtumda hiss olunur.'
                          : language === 'ru'
                          ? 'Точность и страсть ощущаются в каждом глотке.'
                          : 'Precision and devotion palpable in every extraction.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
