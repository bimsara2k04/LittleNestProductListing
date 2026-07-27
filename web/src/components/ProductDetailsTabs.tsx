'use client';

import React, { useState } from 'react';
import { Product } from '@/types/product';
import { RatingBadge } from './RatingBadge';
import { MessageSquare, HelpCircle, FileText, Settings, Star, Award, Check } from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';

interface Props {
  product: Product;
}

export function ProductDetailsTabs({ product }: Props) {
  const { addToast } = useMarketplace();
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews' | 'qa'>('description');
  const [questionText, setQuestionText] = useState('');

  // Mock Q&A list
  const [qaList, setQaList] = useState([
    {
      id: 1,
      q: 'Is this item brand new in the original retail packaging?',
      a: 'Yes, this product is brand new, factory sealed, and includes all original box accessories and documentation.',
      user: 'TechEnthusiast99',
      date: '2026-07-20',
    },
    {
      id: 2,
      q: 'Is international delivery supported for this listing?',
      a: 'We ship globally via eBay Global Shipping Program. Shipping estimates and duties are calculated at checkout.',
      user: 'BuyerGlobal',
      date: '2026-07-24',
    },
    {
      id: 3,
      q: 'Does it ship with a warranty covered in the United States?',
      a: 'Yes, it includes a standard 1-year manufacturer warranty covered by authorized service centers nationwide.',
      user: 'USABuyer',
      date: '2026-07-26',
    }
  ]);

  const handleAskQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;

    const newQA = {
      id: qaList.length + 1,
      q: questionText,
      a: 'Thank you for your question. The seller usually replies within 2-4 hours.',
      user: 'You (Buyer)',
      date: new Date().toISOString().split('T')[0],
    };

    setQaList((prev) => [...prev, newQA]);
    setQuestionText('');
    addToast('Your question was submitted to the seller!', 'success');
  };

  const reviews = product.reviews || [];
  const averageRating = product.rating || 0;

  // Calculate review percentage distributions
  const ratingsCount = [0, 0, 0, 0, 0];
  reviews.forEach((rev) => {
    const score = Math.min(5, Math.max(1, Math.round(rev.rating)));
    ratingsCount[5 - score]++;
  });

  const totalReviews = reviews.length || 1;

  return (
    <div className="mt-8 border border-gray-200 rounded-2xl bg-white overflow-hidden shadow-sm">
      {/* Tab selectors */}
      <div className="flex border-b border-gray-200 bg-gray-50/50 overflow-x-auto scrollbar-none">
        {[
          { id: 'description', label: 'Description', icon: FileText },
          { id: 'specifications', label: 'Specifications', icon: Settings },
          { id: 'reviews', label: `Reviews (${reviews.length})`, icon: Star },
          { id: 'qa', label: 'Questions & Answers', icon: HelpCircle },
        ].map((tab) => {
          const Icon = tab.icon;
          const isSel = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-4 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                isSel
                  ? 'border-blue-600 text-blue-600 bg-white'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Box */}
      <div className="p-6">
        
        {/* ── Description Tab ──────────────────────────────────────────────── */}
        {activeTab === 'description' && (
          <div className="space-y-4 text-xs text-gray-600 leading-relaxed fade-in">
            <h3 className="font-extrabold text-sm text-gray-900 mb-2">Product Description Overview</h3>
            <p>{product.description}</p>
            <p>
              This {product.brand || 'Generic'} item belongs to the high-demand{' '}
              <span className="text-blue-600 font-bold capitalize">{product.category.replace('-', ' ')}</span> category.
              It is configured with strict quality control inspections and meets international compliance certificates.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div className="space-y-2">
                <h4 className="font-bold text-gray-800 flex items-center gap-1.5"><Award size={14} className="text-blue-600" /> Seller Guarantee</h4>
                <p>Buy with confidence! If the item arrives damaged, doesn't match descriptions, or has defects, it qualifies for the full eBay Buyer Protection guarantee refund.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-gray-800 flex items-center gap-1.5"><Award size={14} className="text-blue-600" /> Shipping & Dispatch details</h4>
                <p>Orders are dispatched within 24 hours of secure payment confirmation. Tracking codes are updated inside your dashboard panel instantly.</p>
              </div>
            </div>
          </div>
        )}

        {/* ── Specifications Tab ───────────────────────────────────────────── */}
        {activeTab === 'specifications' && (
          <div className="space-y-4 fade-in text-xs">
            <h3 className="font-extrabold text-sm text-gray-900 mb-2">Technical Specifications</h3>
            
            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm max-w-xl">
              {[
                { label: 'Manufacturer Brand', value: product.brand || 'Generic' },
                { label: 'Category / Listing', value: product.category, capitalize: true },
                { label: 'SKU Identifier', value: product.sku },
                { label: 'Item Weight', value: `${product.weight} kg` },
                { label: 'Item Dimensions', value: product.dimensions ? `${product.dimensions.width}W x ${product.dimensions.height}H x ${product.dimensions.depth}D cm` : 'N/A' },
                { label: 'Return Guarantee Window', value: product.returnPolicy },
                { label: 'Minimum Purchase Limit', value: `${product.minimumOrderQuantity} unit(s)` },
                { label: 'Warranty Duration', value: product.warrantyInformation },
                { label: 'Shipping Details', value: product.shippingInformation },
              ].map((spec, i) => (
                <div key={i} className={`grid grid-cols-2 p-3 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'} border-b border-gray-200 last:border-b-0`}>
                  <span className="font-bold text-gray-500">{spec.label}</span>
                  <span className={`text-gray-800 font-semibold ${spec.capitalize ? 'capitalize' : ''}`}>{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Reviews Tab ─────────────────────────────────────────────────── */}
        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 fade-in text-xs">
            {/* Reviews Summary column (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-extrabold text-sm text-gray-900">Rating Summary</h3>
              <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 p-4 rounded-2xl">
                <div className="text-center">
                  <p className="text-3xl font-black text-gray-900">{averageRating.toFixed(1)}</p>
                  <p className="text-[10px] text-gray-400 font-bold mt-0.5">out of 5.0</p>
                </div>
                <div className="flex-1 space-y-1">
                  <RatingBadge rating={averageRating} />
                  <p className="text-[10px] text-gray-500 font-semibold">{reviews.length} customer ratings</p>
                </div>
              </div>

              {/* Progress bars distributions */}
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((stars, idx) => {
                  const count = ratingsCount[idx];
                  const pct = Math.round((count / totalReviews) * 100);
                  return (
                    <div key={stars} className="flex items-center gap-2 text-gray-600">
                      <span className="w-8 text-right font-bold">{stars} Star</span>
                      <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-amber-400 h-full rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="w-8 font-bold">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Individual Reviews Column (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              <h3 className="font-extrabold text-sm text-gray-900">Customer Feedback ({reviews.length})</h3>
              {reviews.length === 0 ? (
                <p className="text-gray-400 py-8 text-center bg-gray-50 rounded-xl">No reviews submitted yet.</p>
              ) : (
                <div className="flex flex-col gap-4">
                  {reviews.map((rev, i) => (
                    <div key={i} className="border border-gray-200 rounded-xl p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-gray-800">{rev.reviewerName}</p>
                          <p className="text-[9px] text-gray-400">{new Date(rev.date).toLocaleDateString()}</p>
                        </div>
                        <RatingBadge rating={rev.rating} />
                      </div>
                      <p className="text-gray-600 leading-relaxed font-medium">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                      <div className="flex items-center gap-1.5 text-[9px] text-emerald-600 font-extrabold bg-emerald-50 w-fit px-2 py-0.5 rounded">
                        <Check size={10} /> Verified Purchase
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Q&A Tab ─────────────────────────────────────────────────────── */}
        {activeTab === 'qa' && (
          <div className="space-y-6 fade-in text-xs">
            <h3 className="font-extrabold text-sm text-gray-900">Questions & Answers ({qaList.length})</h3>

            {/* Q&A List */}
            <div className="flex flex-col gap-4 max-w-2xl">
              {qaList.map((qa) => (
                <div key={qa.id} className="border-l-2 border-blue-500 pl-4 space-y-2 py-0.5">
                  <div className="space-y-1">
                    <p className="font-bold text-gray-900 flex items-center gap-1">
                      <HelpCircle size={14} className="text-blue-600 flex-shrink-0" />
                      <span>{qa.q}</span>
                    </p>
                    <p className="text-[9px] text-gray-400">Asked by {qa.user} on {qa.date}</p>
                  </div>
                  <div className="bg-gray-50 border border-gray-100 p-3 rounded-lg flex items-start gap-2">
                    <MessageSquare size={13} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-700">{qa.a}</p>
                      <p className="text-[9px] text-gray-400 mt-1 font-bold">Answered by Apex Electronics (Seller)</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Ask Question Form */}
            <div className="pt-6 border-t border-gray-100 max-w-xl">
              <h4 className="font-bold text-gray-800 mb-3">Have a specific question about this item?</h4>
              <form onSubmit={handleAskQuestion} className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="e.g. Does it support fast charging?"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  className="flex-1 text-xs p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
                />
                <button
                  type="submit"
                  className="bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs px-5 rounded-xl transition-colors cursor-pointer"
                >
                  Submit Question
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
