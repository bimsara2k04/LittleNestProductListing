'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Tag, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface Slide {
  id: number;
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  highlightText: string;
  description: string;
  ctaText: string;
  link: string;
  bgGradient: string;
  imageUrl: string;
  couponCode?: string;
}

export function FeaturedHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides: Slide[] = [
    {
      id: 1,
      badge: 'Summer Tech Blowout',
      badgeColor: 'bg-blue-100 text-blue-800',
      title: 'Upgrade Your Home Office Setup',
      subtitle: 'Up to 50% Off Top Brands',
      highlightText: 'Certified Refurbished',
      description: 'Get industry-leading laptops, tablets, and wireless headphones backed by a 2-year warranty and free delivery.',
      ctaText: 'Shop Tech Deals',
      link: '/?category=laptops',
      bgGradient: 'from-blue-50 via-indigo-50/70 to-white',
      imageUrl: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      couponCode: 'NESTTECH20'
    },
    {
      id: 2,
      badge: 'Summer Collectibles',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      title: 'Autographed Sports Cards & Rarities',
      subtitle: 'No Reserve Auctions Starting Now',
      highlightText: '100% Authentic Guarantee',
      description: 'Bid on verified baseball cards, rare action figures, and sports memorabilia. Trusted seller guarantees and fast shipping.',
      ctaText: 'Explore Auctions',
      link: '/?category=groceries',
      bgGradient: 'from-emerald-50 via-teal-50/50 to-white',
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    },
    {
      id: 3,
      badge: 'Premium Fashion Deals',
      badgeColor: 'bg-purple-100 text-purple-800',
      title: 'Trending Shoes, Bags & Accents',
      subtitle: 'Extra 20% Off Outlet Prices',
      highlightText: 'Free Returns',
      description: 'Revamp your wardrobe with luxury apparel, designer sneakers, and jewelry. Authenticated luxury items with secure checkouts.',
      ctaText: 'Browse Designer Outlets',
      link: '/?category=womens-bags',
      bgGradient: 'from-purple-50 via-fuchsia-50/50 to-white',
      imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      couponCode: 'FASHION20'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[activeSlide];

  return (
    <section className="relative max-w-7xl mx-auto px-4 py-6">
      <div 
        className="relative rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-all duration-700 bg-gradient-to-r flex flex-col md:flex-row items-center min-h-[360px] md:h-[400px]"
        style={{
          background: `linear-gradient(135deg, ${slide.id === 1 ? '#EEF2FF 0%, #FFFFFF 100%' : slide.id === 2 ? '#ECFDF5 0%, #FFFFFF 100%' : '#FDF4FF 0%, #FFFFFF 100%'})`
        }}
      >
        {/* Left Content Column */}
        <div className="flex-1 p-6 md:p-12 z-10 flex flex-col justify-center h-full space-y-4 animate-fade-in">
          {/* Badge & Promo Row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[10px] uppercase font-extrabold tracking-widest px-2.5 py-1 rounded-full ${slide.badgeColor}`}>
              {slide.badge}
            </span>
            {slide.couponCode && (
              <span className="bg-amber-100 border border-amber-200 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-lg flex items-center gap-1">
                <Tag size={10} /> CODE: {slide.couponCode}
              </span>
            )}
            <span className="text-[10px] font-bold text-gray-500 flex items-center gap-1">
              <ShieldCheck size={12} className="text-blue-600" /> {slide.highlightText}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
            {slide.title}
          </h1>
          <p className="text-base md:text-xl font-bold text-blue-600">
            {slide.subtitle}
          </p>
          <p className="text-xs md:text-sm text-gray-600 leading-relaxed max-w-lg">
            {slide.description}
          </p>

          <div className="pt-2 flex items-center gap-3">
            <Link 
              href={slide.link}
              className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all text-white font-bold text-xs px-6 py-3 rounded-xl shadow-sm hover:shadow flex items-center gap-1.5"
            >
              <span>{slide.ctaText}</span>
              <ArrowRight size={14} />
            </Link>
            <span className="text-gray-400 text-xs font-semibold flex items-center gap-1">
              <Sparkles size={12} className="text-amber-500 fill-amber-500" /> Limited Time Offer
            </span>
          </div>
        </div>

        {/* Right Image Column */}
        <div className="w-full md:w-[48%] h-60 md:h-full relative overflow-hidden flex items-center justify-center p-6 md:p-0">
          <div className="relative w-full h-full md:absolute md:inset-0">
            <img 
              src={slide.imageUrl} 
              alt={slide.title} 
              className="w-full h-full object-cover md:rounded-l-2xl filter brightness-[0.98] drop-shadow-md transition-all duration-700" 
            />
            {/* Visual gradient shading for seamless text boundary overlay */}
            <div className="hidden md:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
          </div>
        </div>

        {/* Carousel Slide Left/Right Trigger Controls */}
        <button 
          onClick={handlePrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white border border-gray-200 text-gray-700 p-2 rounded-full shadow-md z-20 hover:scale-105 active:scale-95 transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft size={16} />
        </button>
        <button 
          onClick={handleNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white border border-gray-200 text-gray-700 p-2 rounded-full shadow-md z-20 hover:scale-105 active:scale-95 transition-all"
          aria-label="Next slide"
        >
          <ChevronRight size={16} />
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-4 left-6 md:left-12 flex gap-1.5 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${idx === activeSlide ? 'w-6 bg-blue-600' : 'w-2 bg-gray-300'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
