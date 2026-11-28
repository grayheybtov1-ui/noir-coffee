'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { content, spaceGallery } from '@/data/translations';
import { Compass, MapPin } from 'lucide-react';

export default function OurSpace() {
  const { language } = useLanguage();
  const t = content[language].space;

  return (
    <section id="space" className="py-24 md:py-32 bg-cream-100 border-b border-beige-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-caramel uppercase mb-3">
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

          <div className="flex items-center gap-2 text-xs font-mono text-espresso-900 bg-white border border-beige-200 px-4 py-2 self-start md:self-end">
            <MapPin className="w-3.5 h-3.5 text-caramel" />
            <span>{t.addressBrief}</span>
          </div>
        </div>

        {/* Asymmetrical Editorial Space Gallery */}
        <div className="grid grid-cols-12 gap-6">
          
          {/* Main feature space (8 cols desktop) */}
          <div className={`${spaceGallery[0].aspect} relative overflow-hidden bg-espresso-900 border border-beige-200 group editorial-img-container`}>
            <Image
              src={spaceGallery[0].image}
              alt={spaceGallery[0].title[language]}
              fill
              className="object-cover editorial-img-zoom brightness-95"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 via-transparent to-transparent flex flex-col justify-end p-6 md:p-8 text-cream-100">
              <span className="text-[10px] font-mono tracking-widest text-caramel uppercase mb-1">
                ZONE 01 · ESPRESSO BAR
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-cream-100 font-normal">
                {spaceGallery[0].title[language]}
              </h3>
              <p className="text-xs md:text-sm text-cream-200/80 font-light mt-1">
                {spaceGallery[0].subtitle[language]}
              </p>
            </div>
          </div>

          {/* Reading alcove (4 cols desktop) */}
          <div className={`${spaceGallery[1].aspect} relative overflow-hidden bg-espresso-900 border border-beige-200 group editorial-img-container`}>
            <Image
              src={spaceGallery[1].image}
              alt={spaceGallery[1].title[language]}
              fill
              className="object-cover editorial-img-zoom brightness-95"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 via-transparent to-transparent flex flex-col justify-end p-6 text-cream-100">
              <span className="text-[10px] font-mono tracking-widest text-caramel uppercase mb-1">
                ZONE 02 · ALCOVE
              </span>
              <h3 className="font-serif text-xl md:text-2xl text-cream-100 font-normal">
                {spaceGallery[1].title[language]}
              </h3>
              <p className="text-xs text-cream-200/80 font-light mt-1">
                {spaceGallery[1].subtitle[language]}
              </p>
            </div>
          </div>

          {/* Lounge hall (4 cols) */}
          <div className={`${spaceGallery[2].aspect} relative overflow-hidden bg-espresso-900 border border-beige-200 group editorial-img-container`}>
            <Image
              src={spaceGallery[2].image}
              alt={spaceGallery[2].title[language]}
              fill
              className="object-cover editorial-img-zoom brightness-95"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 via-transparent to-transparent flex flex-col justify-end p-6 text-cream-100">
              <span className="text-[10px] font-mono tracking-widest text-caramel uppercase mb-1">
                ZONE 03 · LOUNGE
              </span>
              <h3 className="font-serif text-xl md:text-2xl text-cream-100 font-normal">
                {spaceGallery[2].title[language]}
              </h3>
              <p className="text-xs text-cream-200/80 font-light mt-1">
                {spaceGallery[2].subtitle[language]}
              </p>
            </div>
          </div>

          {/* Vitrine (4 cols) */}
          <div className={`${spaceGallery[3].aspect} relative overflow-hidden bg-espresso-900 border border-beige-200 group editorial-img-container`}>
            <Image
              src={spaceGallery[3].image}
              alt={spaceGallery[3].title[language]}
              fill
              className="object-cover editorial-img-zoom brightness-95"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 via-transparent to-transparent flex flex-col justify-end p-6 text-cream-100">
              <span className="text-[10px] font-mono tracking-widest text-caramel uppercase mb-1">
                ZONE 04 · VITRINE
              </span>
              <h3 className="font-serif text-xl md:text-2xl text-cream-100 font-normal">
                {spaceGallery[3].title[language]}
              </h3>
              <p className="text-xs text-cream-200/80 font-light mt-1">
                {spaceGallery[3].subtitle[language]}
              </p>
            </div>
          </div>

          {/* Ceramics craft (4 cols) */}
          <div className={`${spaceGallery[4].aspect} relative overflow-hidden bg-espresso-900 border border-beige-200 group editorial-img-container`}>
            <Image
              src={spaceGallery[4].image}
              alt={spaceGallery[4].title[language]}
              fill
              className="object-cover editorial-img-zoom brightness-95"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 via-transparent to-transparent flex flex-col justify-end p-6 text-cream-100">
              <span className="text-[10px] font-mono tracking-widest text-caramel uppercase mb-1">
                ZONE 05 · TACTILITY
              </span>
              <h3 className="font-serif text-xl md:text-2xl text-cream-100 font-normal">
                {spaceGallery[4].title[language]}
              </h3>
              <p className="text-xs text-cream-200/80 font-light mt-1">
                {spaceGallery[4].subtitle[language]}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
