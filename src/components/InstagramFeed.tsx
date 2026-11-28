'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { content, instagramMoments } from '@/data/translations';
import { Instagram, Heart } from 'lucide-react';

export default function InstagramFeed() {
  const { language } = useLanguage();
  const t = content[language].instagram;

  return (
    <section className="py-24 md:py-32 bg-cream-50 border-b border-beige-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-caramel uppercase mb-3">
              <Instagram className="w-3.5 h-3.5" />
              <span>{t.kicker}</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-espresso-900 leading-[1.08] font-normal tracking-tight">
              {t.title}
            </h2>
            <p className="mt-4 text-base md:text-lg text-muted-grey font-light leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-espresso-900 hover:bg-espresso-800 text-cream-100 text-xs font-mono tracking-widest uppercase transition-colors"
          >
            <Instagram className="w-4 h-4 text-caramel" />
            <span>{t.followButton}</span>
          </a>
        </div>

        {/* 6-Photo Curated Editorial Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramMoments.map((item) => (
            <a
              key={item.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-48 sm:h-56 md:h-64 bg-cream-200 border border-beige-200 overflow-hidden block"
            >
              <Image
                src={item.image}
                alt={item.tag}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />

              {/* Hover Overlay with square styling */}
              <div className="absolute inset-0 bg-espresso-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center text-cream-100">
                <Instagram className="w-5 h-5 text-caramel mb-2" />
                <span className="text-[11px] font-mono tracking-wider text-cream-100 font-medium">
                  {item.tag}
                </span>
                <div className="flex items-center gap-1 text-[10px] text-cream-200/80 mt-1 font-mono">
                  <Heart className="w-3 h-3 fill-caramel text-caramel" />
                  <span>{item.likes}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
