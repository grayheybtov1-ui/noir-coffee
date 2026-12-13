'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { content } from '@/data/translations';
import { MapPin, Phone, Clock, Instagram, ExternalLink, Navigation } from 'lucide-react';

export default function VisitUs() {
  const { language } = useLanguage();
  const t = content[language].visit;

  const mapsUrl = "https://maps.google.com/?q=Fountain+Square+Baku+Azerbaijan";

  return (
    <section id="visit" className="py-24 md:py-32 bg-cream-100 border-b border-beige-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="max-w-xl mb-16">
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

        {/* Location & Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact & Hours Card (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-beige-200 p-8 md:p-10 flex flex-col justify-between">
            <div className="space-y-8">
              
              {/* Address */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-caramel uppercase tracking-wider mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{t.addressLabel}</span>
                </div>
                <p className="text-base text-espresso-900 font-medium leading-relaxed">
                  {t.addressValue}
                </p>
              </div>

              {/* Working Hours */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-caramel uppercase tracking-wider mb-2">
                  <Clock className="w-4 h-4" />
                  <span>{t.hoursLabel}</span>
                </div>
                <p className="text-sm text-espresso-900 font-light">
                  {t.hoursWeekday}
                </p>
                <p className="text-sm text-espresso-900 font-light mt-1">
                  {t.hoursWeekend}
                </p>
              </div>

              {/* Phone (Click to call) */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-caramel uppercase tracking-wider mb-2">
                  <Phone className="w-4 h-4" />
                  <span>{t.phoneLabel}</span>
                </div>
                <a
                  href={`tel:${t.phoneValue.replace(/\s+/g, '')}`}
                  className="font-mono text-lg text-espresso-900 hover:text-caramel font-semibold transition-colors block"
                >
                  {t.phoneValue}
                </a>
              </div>

              {/* Instagram */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-caramel uppercase tracking-wider mb-2">
                  <Instagram className="w-4 h-4" />
                  <span>{t.instagramLabel}</span>
                </div>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-espresso-900 hover:text-caramel transition-colors"
                >
                  {t.instagramValue}
                </a>
              </div>

            </div>

            {/* Quick Action Buttons */}
            <div className="pt-8 mt-8 border-t border-beige-100 flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${t.phoneValue.replace(/\s+/g, '')}`}
                className="flex-1 py-3 px-4 bg-espresso-900 hover:bg-espresso-800 text-cream-100 text-center text-xs font-mono tracking-wider uppercase transition-colors"
              >
                {t.callButton}
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 border border-espresso-900 hover:bg-espresso-900 hover:text-cream-100 text-espresso-900 text-center text-xs font-mono tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
              >
                <span>{t.directionsButton}</span>
                <Navigation className="w-3.5 h-3.5 text-caramel" />
              </a>
            </div>

          </div>

          {/* Interactive Map Visual (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-beige-200 relative min-h-[380px] lg:min-h-full overflow-hidden flex flex-col">
            
            {/* Map Frame Header */}
            <div className="bg-cream-50 border-b border-beige-200 p-4 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-caramel inline-block"></span>
                <span className="text-espresso-900 font-medium">NOIR SPECIALTY ESPRESSO BAR · BAKU</span>
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-caramel hover:text-espresso-900 flex items-center gap-1 transition-colors"
              >
                <span>{t.mapButton}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Google Maps Embed iframe with custom clean styling */}
            <div className="relative flex-1 w-full min-h-[340px]">
              <iframe
                title="NOIR Coffee Baku Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.4287895082167!2d49.83515431535492!3d40.37053597937082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307db4dd0bf61b%3A0xb36a3f4e2f9d501!2sFountains%20Square!5e0!3m2!1sen!2saz!4v1680000000000!5m2!1sen!2saz"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(25%) contrast(1.05)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>

            {/* Bottom bar with parking & metro tips */}
            <div className="bg-espresso-900 text-cream-100 p-4 text-xs font-mono flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-espresso-800">
              <span className="text-cream-200/80">
                {language === 'az'
                  ? 'Metro: Sahil stansiyası (3 dəq piyada)'
                  : language === 'ru'
                  ? 'Метро: станция Сахиль (3 мин пешком)'
                  : 'Metro: Sahil station (3 min walk)'}
              </span>
              <span className="text-caramel">
                {language === 'az'
                  ? 'Yaxınlıqda yeraltı parkinq mövcuddur'
                  : language === 'ru'
                  ? 'Рядом имеется подземная парковка'
                  : 'Underground parking available nearby'}
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
