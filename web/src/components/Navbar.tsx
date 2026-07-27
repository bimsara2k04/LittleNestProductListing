'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Heart,
  Search,
  Bell,
  MapPin,
  ChevronDown,
  User,
  MessageSquare,
  Sparkles,
  LogOut,
  TrendingUp,
} from 'lucide-react';
import { useMarketplace } from '@/context/MarketplaceContext';
import { useCategories } from '@/hooks/useCategories';

export function Navbar() {
  const router = useRouter();
  const {
    cart,
    watchlist,
    messages,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    removeFromCart,
  } = useMarketplace();

  const { data: categories } = useCategories();

  // Dropdown states
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [showWatchDropdown, setShowWatchDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const [inputVal, setInputVal] = useState(searchQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(inputVal);
    router.push('/');
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const unreadMessagesCount = messages.filter((m) => !m.read).length;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* ── Top Utility Bar ─────────────────────────────────────────────────── */}
      <div className="bg-gray-50 border-b border-gray-100 text-xs text-gray-600">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-gray-800 flex items-center gap-1">
              Hi, <span className="text-blue-600 font-bold">John Doe</span>
              <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-1.5 py-0.5 rounded ml-1">
                ⭐ PowerSeller
              </span>
            </span>
            <Link href="/dashboard" className="hover:text-blue-600 transition-colors">
              Buying Activity
            </Link>
            <Link href="/seller/apex" className="hover:text-blue-600 transition-colors font-semibold flex items-center gap-1">
              <Sparkles size={12} className="text-amber-500 fill-amber-500" />
              Seller Portal
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/dashboard?tab=messages" className="hover:text-blue-600 transition-colors flex items-center gap-1 relative">
              <MessageSquare size={13} />
              Messages
              {unreadMessagesCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-blue-600 text-white rounded-full text-[8px] w-3.5 h-3.5 flex items-center justify-center font-bold">
                  {unreadMessagesCount}
                </span>
              )}
            </Link>
            
            {/* Watchlist Toggle */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowWatchDropdown(!showWatchDropdown);
                  setShowCartDropdown(false);
                  setShowNotifDropdown(false);
                  setShowUserDropdown(false);
                }}
                className="hover:text-blue-600 transition-colors flex items-center gap-1"
              >
                Watchlist <ChevronDown size={12} />
              </button>
              
              {showWatchDropdown && (
                <div className="absolute right-0 mt-2.5 w-80 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-3 fade-in">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-2">
                    <span className="font-bold text-gray-800">Watchlist ({watchlist.length})</span>
                    <Link href="/dashboard?tab=watchlist" onClick={() => setShowWatchDropdown(false)} className="text-[10px] text-blue-600 font-bold hover:underline">
                      View all items
                    </Link>
                  </div>
                  {watchlist.length === 0 ? (
                    <p className="text-center py-6 text-gray-400">Your watchlist is empty.</p>
                  ) : (
                    <div className="flex flex-col gap-2.5 max-h-60 overflow-y-auto">
                      {watchlist.map((item) => (
                        <Link
                          key={item.id}
                          href={`/products/${item.id}`}
                          onClick={() => setShowWatchDropdown(false)}
                          className="flex items-center gap-2 hover:bg-gray-50 p-1.5 rounded-lg transition-colors"
                        >
                          <div className="w-10 h-10 bg-gray-100 rounded border border-gray-200 overflow-hidden flex-shrink-0 flex items-center justify-center p-1">
                            <img src={item.product.thumbnail} alt="" className="object-contain max-h-full max-w-full" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-gray-800 truncate">{item.product.title}</p>
                            <p className="text-[10px] text-blue-600 font-bold">${item.product.price.toFixed(2)}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <Link href="/checkout" className="hover:text-blue-600 transition-colors font-bold text-blue-600">
              Checkout
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main Nav & Search Bar ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center gap-4">
        {/* Logo */}
        <Link
          href="/"
          id="nav-logo"
          onClick={() => {
            setSearchQuery('');
            setSelectedCategory('');
            setInputVal('');
          }}
          className="flex items-center gap-2 font-black text-2xl tracking-tight select-none mr-2 flex-shrink-0"
        >
          <ShoppingBag size={28} className="text-blue-600" strokeWidth={2.5} />
          <span className="text-gray-900 font-bold">
            Little<span className="text-blue-600 font-black">Nest</span>
          </span>
        </Link>

        {/* Location Selector */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-gray-500 max-w-[150px] mr-2">
          <MapPin size={16} className="text-gray-400 flex-shrink-0" />
          <div className="truncate">
            <p className="text-[10px] text-gray-400">Deliver to</p>
            <p className="font-bold text-gray-700 truncate">New York, 10001</p>
          </div>
        </div>

        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex-1 w-full flex items-center bg-white rounded-lg border border-gray-300 overflow-hidden focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
          <div className="relative hidden sm:block border-r border-gray-200">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-50 text-gray-700 text-xs px-3.5 h-11 pr-7 outline-none font-semibold cursor-pointer appearance-none"
            >
              <option value="">All Categories</option>
              {categories?.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
          </div>

          <div className="relative flex-1">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Search for anything..."
              className="w-full h-11 pl-4 pr-10 text-sm font-medium text-gray-800 outline-none"
            />
            {inputVal && (
              <button
                type="button"
                onClick={() => setInputVal('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all text-white font-bold px-6 h-11 flex items-center justify-center gap-1.5"
          >
            <Search size={16} />
            <span className="hidden sm:inline">Search</span>
          </button>
        </form>

        {/* Right Actions */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifDropdown(!showNotifDropdown);
                setShowCartDropdown(false);
                setShowWatchDropdown(false);
                setShowUserDropdown(false);
              }}
              className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors relative"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span className="absolute top-1 right-1 bg-red-500 w-2 h-2 rounded-full" />
            </button>

            {showNotifDropdown && (
              <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-3 fade-in">
                <p className="font-bold text-gray-800 text-sm mb-2 border-b pb-1.5">Notifications</p>
                <div className="flex flex-col gap-2 text-xs">
                  <div className="p-2 bg-blue-50/50 rounded-lg">
                    <p className="font-bold text-blue-800">🎉 Daily Deal Alert</p>
                    <p className="text-gray-600 mt-0.5">Special pricing on smartphones ended. Check current offers.</p>
                  </div>
                  <div className="p-2 hover:bg-gray-50 rounded-lg">
                    <p className="font-bold text-gray-800">🚚 Shipping Update</p>
                    <p className="text-gray-600 mt-0.5">Your package is out for delivery. Tracking code: LN-784812.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Cart Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowCartDropdown(!showCartDropdown);
                setShowWatchDropdown(false);
                setShowNotifDropdown(false);
                setShowUserDropdown(false);
              }}
              className="flex items-center gap-2 p-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full md:rounded-xl transition-all"
            >
              <ShoppingBag size={18} />
              <span className="hidden md:inline text-xs font-bold">
                Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
              </span>
              {cart.length > 0 && (
                <span className="md:hidden bg-blue-600 text-white rounded-full text-[9px] w-4 h-4 flex items-center justify-center font-bold absolute -top-1 -right-1">
                  {cart.length}
                </span>
              )}
            </button>

            {showCartDropdown && (
              <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-4 fade-in">
                <div className="flex items-center justify-between border-b pb-2 mb-3">
                  <span className="font-bold text-gray-800">Shopping Cart</span>
                  <span className="text-xs text-gray-500 font-bold">{cart.length} item(s)</span>
                </div>
                {cart.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-gray-400 text-sm">Your cart is empty.</p>
                    <Link
                      href="/"
                      onClick={() => setShowCartDropdown(false)}
                      className="text-xs text-blue-600 font-bold underline mt-2 block"
                    >
                      Start shopping
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col gap-3 max-h-60 overflow-y-auto mb-3">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex gap-2">
                          <div className="w-10 h-10 bg-gray-50 border rounded flex items-center justify-center p-0.5 flex-shrink-0">
                            <img src={item.product.thumbnail} alt="" className="object-contain max-h-full max-w-full" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-gray-800 truncate">{item.product.title}</p>
                            <p className="text-[10px] text-gray-500">Qty: {item.quantity}</p>
                            <p className="text-xs font-bold text-blue-600">${item.product.price.toFixed(2)}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors p-1"
                            title="Remove item"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="border-t pt-3 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">Subtotal:</span>
                        <span className="font-bold text-gray-800">${cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          href="/dashboard?tab=cart"
                          onClick={() => setShowCartDropdown(false)}
                          className="border border-gray-300 hover:bg-gray-50 text-gray-700 text-center font-bold text-xs py-2 rounded-lg transition-colors"
                        >
                          View Cart
                        </Link>
                        <Link
                          href="/checkout"
                          onClick={() => setShowCartDropdown(false)}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-center font-bold text-xs py-2 rounded-lg transition-colors"
                        >
                          Checkout
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* User Account menu */}
          <div className="relative">
            <button
              onClick={() => {
                setShowUserDropdown(!showUserDropdown);
                setShowCartDropdown(false);
                setShowWatchDropdown(false);
                setShowNotifDropdown(false);
              }}
              className="p-1 border border-gray-300 hover:border-gray-400 rounded-full transition-colors flex items-center justify-center"
              aria-label="User Account"
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-black text-sm">
                JD
              </div>
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-2.5 fade-in">
                <div className="p-2 border-b border-gray-100 mb-1.5">
                  <p className="font-bold text-xs text-gray-800">John Doe</p>
                  <p className="text-[10px] text-gray-500 truncate">johndoe@littlenest.com</p>
                </div>
                <div className="flex flex-col gap-1 text-xs">
                  <Link
                    href="/dashboard"
                    onClick={() => setShowUserDropdown(false)}
                    className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg text-gray-700 transition-colors"
                  >
                    <User size={14} /> My Dashboard
                  </Link>
                  <Link
                    href="/dashboard?tab=orders"
                    onClick={() => setShowUserDropdown(false)}
                    className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg text-gray-700 transition-colors"
                  >
                    <TrendingUp size={14} /> Purchase History
                  </Link>
                  <Link
                    href="/"
                    onClick={() => {
                      setShowUserDropdown(false);
                    }}
                    className="flex items-center gap-2 p-2 hover:bg-red-50 hover:text-red-600 rounded-lg text-gray-700 transition-colors border-t border-gray-100 mt-1"
                  >
                    <LogOut size={14} /> Sign Out
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

