'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { content, fullMenuItems } from '@/data/translations';
import { Search } from 'lucide-react';

export default function FullMenu() {
  const { language } = useLanguage();
  const t = content[language].menu;

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { key: 'all', label: t.categories.all },
    { key: 'espresso', label: t.categories.espresso },
    { key: 'signature', label: t.categories.signature },
    { key: 'cold', label: t.categories.cold },
    { key: 'tea', label: t.categories.tea },
    { key: 'desserts', label: t.categories.desserts },
    { key: 'bakery', label: t.categories.bakery },
  ];

  const filteredItems = fullMenuItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description[language].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-24 md:py-32 bg-cream-50 border-b border-beige-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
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

          {/* Search Box (Square 90-degree inputs) */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'az'
                  ? 'Menyuda axtarış...'
                  : language === 'ru'
                  ? 'Поиск по меню...'
                  : 'Search menu...'
              }
              className="w-full bg-white border border-beige-200 px-4 py-3 pl-10 text-xs font-sans text-espresso-900 placeholder:text-muted-grey focus:outline-none focus:border-espresso-900 transition-colors"
            />
            <Search className="w-4 h-4 text-muted-grey absolute left-3.5 top-3.5" />
          </div>
        </div>

        {/* Category Tabs (Horizontal scroll on mobile, zero border-radius) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`whitespace-nowrap px-5 py-2.5 text-xs font-mono tracking-wider uppercase transition-colors border ${
                  isActive
                    ? 'bg-espresso-900 text-cream-100 border-espresso-900 font-semibold'
                    : 'bg-white text-espresso-900 border-beige-200 hover:border-caramel hover:bg-cream-100'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid: 2 columns on mobile, 3 columns on tablet/desktop */}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-beige-200 p-12 text-center text-muted-grey">
            <p className="font-serif text-2xl text-espresso-900 mb-2">
              {language === 'az'
                ? 'Heç bir məhsul tapılmadı'
                : language === 'ru'
                ? 'Ничего не найдено'
                : 'No menu items found'}
            </p>
            <p className="text-xs">
              {language === 'az'
                ? 'Zəhmət olmasa axtarış sorğusunu dəyişin.'
                : language === 'ru'
                ? 'Пожалуйста, измените поисковый запрос.'
                : 'Please adjust your search keywords.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-beige-200 p-5 sm:p-6 flex flex-col justify-between group hover:border-espresso-900 transition-colors"
              >
                <div>
                  {/* Photo container */}
                  <div className="relative h-44 sm:h-48 w-full mb-4 overflow-hidden bg-cream-200 editorial-img-container">
                    <Image
                      src={item.image}
                      alt={item.name[language]}
                      fill
                      className="object-cover editorial-img-zoom"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />

                    {item.popular && (
                      <span className="absolute top-3 left-3 bg-espresso-900 text-cream-100 text-[10px] font-mono tracking-widest uppercase px-2.5 py-1">
                        POPULAR
                      </span>
                    )}
                  </div>

                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-serif text-lg sm:text-xl text-espresso-900 font-normal leading-snug group-hover:text-caramel transition-colors">
                      {item.name[language]}
                    </h3>
                    <span className="font-mono text-sm sm:text-base font-semibold text-espresso-900 whitespace-nowrap">
                      {item.price.toFixed(2)} {t.currency}
                    </span>
                  </div>

                  <p className="text-xs text-muted-grey font-light leading-relaxed line-clamp-2">
                    {item.description[language]}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-beige-100 flex items-center justify-between text-[11px] font-mono text-muted-grey">
                  <span className="uppercase">{item.category}</span>
                  <span className="text-caramel font-medium">NOIR SPECIALTY</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Allergen Disclaimer */}
        <div className="mt-12 text-center">
          <p className="text-xs font-mono text-muted-grey">
            {t.allergens}
          </p>
        </div>

      </div>
    </section>
  );
}
