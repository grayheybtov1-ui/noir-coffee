'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { content } from '@/data/translations';
import { Sparkles, Check, Coffee } from 'lucide-react';

export default function CupOfTheDay() {
  const { language } = useLanguage();
  const t = content[language].today;
  const [ordered, setOrdered] = useState(false);

  const handleOrder = () => {
    setOrdered(true);
    setTimeout(() => setOrdered(false), 3000);
  };

  return (
    <section id="today" className="py-24 md:py-32 bg-cream-100 border-b border-beige-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Headline */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-caramel uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.kicker}</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-espresso-900 leading-[1.08] font-normal tracking-tight">
            {t.title}
          </h2>
        </div>

        {/* Hero Composition for Cup of the Day */}
        <div className="bg-white border border-beige-200 p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Big Editorial Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[340px] sm:h-[420px] md:h-[480px] w-full border border-beige-200 overflow-hidden bg-cream-200 editorial-img-container">
              <Image
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=85"
                alt={t.name}
                fill
                className="object-cover editorial-img-zoom"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Special Badge */}
              <div className="absolute top-6 left-6 bg-caramel text-cream-100 text-[10px] font-mono tracking-widest uppercase px-3 py-1">
                TODAY&apos;S ROAST
              </div>

              {/* Price Banner */}
              <div className="absolute bottom-6 right-6 bg-espresso-900 text-cream-100 px-5 py-2 font-mono text-xl font-medium">
                {t.price}
              </div>
            </div>
          </div>

          {/* Details & Specs (Easily modifiable structured data) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-muted-grey uppercase mb-2">
                <span>{t.roastProfile}</span>
                <span>•</span>
                <span>{t.altitude}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-espresso-900 font-normal leading-tight mb-4">
                {t.name}
              </h3>

              <div className="inline-block bg-cream-100 border border-beige-200 px-3 py-1 text-xs font-mono text-espresso-900 mb-6">
                {t.process} · {t.brewMethod}
              </div>

              <p className="text-base text-espresso-900/80 font-light leading-relaxed mb-8">
                {t.description}
              </p>

              {/* Tasting Notes Chips */}
              <div className="mb-8">
                <span className="text-xs font-mono uppercase text-muted-grey block mb-3">
                  {language === 'az'
                    ? 'DAD VƏ AROMA PROFİLİ:'
                    : language === 'ru'
                    ? 'ВКУСОВОЙ И АРОМАТИЧЕСКИЙ ПРОФИЛЬ:'
                    : 'TASTING NOTES & AROMA PROFILE:'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {t.tastingNotes.map((note) => (
                    <span
                      key={note}
                      className="px-3 py-1.5 bg-cream-50 border border-beige-200 text-xs font-medium text-espresso-900"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sensory specs */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-beige-100 mb-8">
                <div>
                  <span className="text-[11px] font-mono text-muted-grey uppercase block">
                    {language === 'az' ? 'Turşuluq' : language === 'ru' ? 'Кислотность' : 'Acidity'}
                  </span>
                  <span className="text-sm font-medium text-espresso-900">
                    {language === 'az'
                      ? 'Parlaq Sitrus & Çiçəksilik'
                      : language === 'ru'
                      ? 'Яркий цитрус и цветочные ноты'
                      : 'Bright Floral & Crisp Citrus'}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-mono text-muted-grey uppercase block">
                    {language === 'az' ? 'Gövvdə (Body)' : language === 'ru' ? 'Тело (Body)' : 'Body'}
                  </span>
                  <span className="text-sm font-medium text-espresso-900">
                    {language === 'az'
                      ? 'İpək kimi, Yumşaq'
                      : language === 'ru'
                      ? 'Шелковистое, чайная лёгкость'
                      : 'Silky, Tea-like Elegance'}
                  </span>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <button
              onClick={handleOrder}
              className={`w-full py-4 text-xs font-mono tracking-[0.2em] uppercase font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                ordered
                  ? 'bg-caramel text-cream-100'
                  : 'bg-espresso-900 hover:bg-espresso-800 text-cream-100'
              }`}
            >
              {ordered ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>
                    {language === 'az'
                      ? 'SEÇİM BARİSTAYA BİLDİRİLDİ'
                      : language === 'ru'
                      ? 'ЗАПРОС ПЕРЕДАН БАРИСТА'
                      : 'REQUESTED FROM BARISTA'}
                  </span>
                </>
              ) : (
                <>
                  <Coffee className="w-4 h-4 text-caramel" />
                  <span>{t.orderToday}</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
