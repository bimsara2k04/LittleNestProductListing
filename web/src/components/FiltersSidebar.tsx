'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sliders, RotateCcw, ShieldCheck } from 'lucide-react';

export interface FilterState {
  minPrice: string;
  maxPrice: string;
  condition: string;
  format: 'all' | 'buy-now' | 'auction';
  shipping: 'all' | 'free';
  rating: string;
  speed: 'all' | 'fast';
}

interface Props {
  onFiltersChange: (filters: FilterState) => void;
  activeCategory: string;
}

export function FiltersSidebar({ onFiltersChange, activeCategory }: Props) {
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [condition, setCondition] = useState('');
  const [format, setFormat] = useState<'all' | 'buy-now' | 'auction'>('all');
  const [shipping, setShipping] = useState<'all' | 'free'>('all');
  const [rating, setRating] = useState('');
  const [speed, setSpeed] = useState<'all' | 'fast'>('all');

  // Accordion toggle states
  const [openSection, setOpenSection] = useState({
    price: true,
    condition: true,
    format: true,
    shipping: true,
    rating: false,
    speed: false,
  });

  const toggleSection = (section: keyof typeof openSection) => {
    setOpenSection((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleApplyFilters = () => {
    onFiltersChange({
      minPrice,
      maxPrice,
      condition,
      format,
      shipping,
      rating,
      speed,
    });
  };

  const handleReset = () => {
    setMinPrice('');
    setMaxPrice('');
    setCondition('');
    setFormat('all');
    setShipping('all');
    setRating('');
    setSpeed('all');
    onFiltersChange({
      minPrice: '',
      maxPrice: '',
      condition: '',
      format: 'all',
      shipping: 'all',
      rating: '',
      speed: 'all',
    });
  };

  return (
    <aside className="w-full lg:w-64 bg-white border border-gray-200 rounded-2xl p-4 shadow-sm h-fit space-y-4">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-2 border-b border-gray-100">
        <span className="font-extrabold text-sm flex items-center gap-1.5 text-gray-900">
          <Sliders size={16} className="text-blue-600" /> Filters
        </span>
        <button
          onClick={handleReset}
          className="text-[10px] font-bold text-gray-500 hover:text-blue-600 transition-colors flex items-center gap-0.5"
        >
          <RotateCcw size={10} /> Reset All
        </button>
      </div>

      {/* activeCategory info if selected */}
      {activeCategory && (
        <div className="p-2 bg-blue-50/50 rounded-lg text-xs font-bold text-blue-800 flex items-center justify-between capitalize">
          <span>Category: {activeCategory.replace('-', ' ')}</span>
        </div>
      )}

      {/* ── Buying Format Filter ───────────────────────────────────────────── */}
      <div className="border-b border-gray-100 pb-3">
        <button
          onClick={() => toggleSection('format')}
          className="w-full flex items-center justify-between text-xs font-bold text-gray-800 mb-2.5"
        >
          <span>Buying Format</span>
          {openSection.format ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {openSection.format && (
          <div className="flex flex-col gap-2">
            {[
              { label: 'All Formats', value: 'all' },
              { label: 'Buy It Now', value: 'buy-now' },
              { label: 'Auctions', value: 'auction' },
            ].map((f) => (
              <label key={f.value} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="radio"
                  name="buying-format"
                  checked={format === f.value}
                  onChange={() => {
                    setFormat(f.value as any);
                    setTimeout(handleApplyFilters, 10);
                  }}
                  className="w-3.5 h-3.5 border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span>{f.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* ── Price Slider / Inputs ────────────────────────────────────────── */}
      <div className="border-b border-gray-100 pb-3">
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between text-xs font-bold text-gray-800 mb-2.5"
        >
          <span>Price Range ($)</span>
          {openSection.price ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {openSection.price && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full text-xs p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500"
              />
              <span className="text-gray-400 text-xs">—</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full text-xs p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500"
              />
            </div>
            <button
              onClick={handleApplyFilters}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold text-[10px] py-1.5 rounded-lg transition-colors"
            >
              Apply Price
            </button>
          </div>
        )}
      </div>

      {/* ── Condition Filter ──────────────────────────────────────────────── */}
      <div className="border-b border-gray-100 pb-3">
        <button
          onClick={() => toggleSection('condition')}
          className="w-full flex items-center justify-between text-xs font-bold text-gray-800 mb-2.5"
        >
          <span>Condition</span>
          {openSection.condition ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {openSection.condition && (
          <div className="flex flex-col gap-2">
            {[
              { label: 'All Conditions', value: '' },
              { label: 'New', value: 'New' },
              { label: 'Used / Pre-owned', value: 'Used' },
              { label: 'Certified Refurbished', value: 'Refurbished' },
            ].map((c) => (
              <label key={c.value} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="radio"
                  name="condition-select"
                  checked={condition === c.value}
                  onChange={() => {
                    setCondition(c.value);
                    setTimeout(handleApplyFilters, 10);
                  }}
                  className="w-3.5 h-3.5 border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span>{c.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* ── Shipping Options ──────────────────────────────────────────────── */}
      <div className="border-b border-gray-100 pb-3">
        <button
          onClick={() => toggleSection('shipping')}
          className="w-full flex items-center justify-between text-xs font-bold text-gray-800 mb-2.5"
        >
          <span>Shipping & Delivery</span>
          {openSection.shipping ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {openSection.shipping && (
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={shipping === 'free'}
                onChange={(e) => {
                  setShipping(e.target.checked ? 'free' : 'all');
                  setTimeout(handleApplyFilters, 10);
                }}
                className="w-3.5 h-3.5 border-gray-300 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <span>Free Shipping</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={speed === 'fast'}
                onChange={(e) => {
                  setSpeed(e.target.checked ? 'fast' : 'all');
                  setTimeout(handleApplyFilters, 10);
                }}
                className="w-3.5 h-3.5 border-gray-300 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <span>Fast 3-Day Delivery</span>
            </label>
          </div>
        )}
      </div>

      {/* ── Seller Trust Rating Filter ────────────────────────────────────── */}
      <div className="border-b border-gray-100 pb-3">
        <button
          onClick={() => toggleSection('rating')}
          className="w-full flex items-center justify-between text-xs font-bold text-gray-800 mb-2.5"
        >
          <span>Seller Reputation</span>
          {openSection.rating ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {openSection.rating && (
          <div className="flex flex-col gap-2">
            {[
              { label: 'Any Rating', value: '' },
              { label: 'Top Rated Plus (99%+) ', value: 'top' },
              { label: 'High Rating (4.5★+)', value: '4.5' },
            ].map((r) => (
              <label key={r.value} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="radio"
                  name="seller-rating"
                  checked={rating === r.value}
                  onChange={() => {
                    setRating(r.value);
                    setTimeout(handleApplyFilters, 10);
                  }}
                  className="w-3.5 h-3.5 border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span>{r.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brand guarantee banner */}
      <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl flex items-start gap-2">
        <ShieldCheck size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
        <div className="text-[10px] leading-relaxed text-gray-600">
          <p className="font-extrabold text-gray-800">Buyer Protection</p>
          <p>Get the item you ordered or your money back. Free returns included on eligible items.</p>
        </div>
      </div>
    </aside>
  );
}
