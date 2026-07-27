'use client';

import React, { useState, useEffect } from 'react';
import { useMarketplace } from '@/context/MarketplaceContext';
import { Navbar } from '@/components/Navbar';
import { ToastContainer } from '@/components/ToastContainer';
import { ProductCard } from '@/components/ProductCard';
import { EmptyState } from '@/components/States';
import { 
  ShoppingBag, 
  Heart, 
  MessageSquare, 
  Settings, 
  CreditCard, 
  ChevronRight, 
  ArrowRight, 
  Send, 
  Trash2, 
  Plus, 
  Minus,
  Sparkles,
  Inbox
} from 'lucide-react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') || 'orders';

  const {
    cart,
    watchlist,
    bids,
    messages,
    orders,
    toggleWatchlist,
    updateCartQuantity,
    removeFromCart,
    sendMessage,
    addToast
  } = useMarketplace();

  // Tab state
  const [activeTab, setActiveTab] = useState<string>(initialTab);

  // Message chat state
  const [activeThreadIdx, setActiveThreadIdx] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');

  // Sync tab with URL search parameter if modified
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    router.push(`/dashboard?tab=${tabId}`);
  };

  const handleSendChatReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    // Send buyer message
    sendMessage(replyText, undefined, 'User');
    setReplyText('');
  };

  // Group messages by thread (simulated simple thread grouping by senderName)
  const uniqueSenders = Array.from(new Set(messages.map((m) => m.senderName)));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 w-full flex-1 py-6 pb-24">
        {/* Breadcrumb path */}
        <nav className="flex items-center gap-2 mb-6 text-xs text-gray-500 font-bold">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <ChevronRight size={12} className="text-gray-300" />
          <span className="text-gray-400">User Dashboard</span>
        </nav>

        {/* Outer Dashboard layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left Navigation Menu (3 cols) */}
          <div className="w-full lg:w-60 bg-white border border-gray-200 rounded-2xl p-3 shadow-sm h-fit space-y-1">
            {[
              { id: 'orders', label: 'Purchase History', icon: ShoppingBag, badge: orders.length },
              { id: 'watchlist', label: 'Saved Items (Watchlist)', icon: Heart, badge: watchlist.length },
              { id: 'cart', label: 'Shopping Cart', icon: ShoppingBag, badge: cart.length },
              { id: 'messages', label: 'Message Center', icon: MessageSquare, badge: messages.filter(m => !m.read).length },
              { id: 'bids', label: 'Bids & Offers', icon: Sparkles, badge: bids.length },
              { id: 'settings', label: 'Account Settings', icon: Settings },
            ].map((menu) => {
              const Icon = menu.icon;
              const isSel = activeTab === menu.id;

              return (
                <button
                  key={menu.id}
                  onClick={() => handleTabChange(menu.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSel 
                      ? 'bg-blue-50 text-blue-600 border-l-4 border-l-blue-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon size={15} />
                    <span>{menu.label}</span>
                  </div>
                  {menu.badge !== undefined && menu.badge > 0 && (
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      isSel ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {menu.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Active tab dashboard panel (9 cols) */}
          <div className="flex-1 w-full min-h-[400px]">
            
            {/* ── Purchase History Tab ── */}
            {activeTab === 'orders' && (
              <div className="space-y-4 fade-in text-xs">
                <h2 className="text-base font-black text-gray-900 mb-4">Purchase History</h2>
                
                {orders.length === 0 ? (
                  <div className="bg-white border border-gray-200 rounded-2xl py-16 text-center shadow-sm">
                    <EmptyState
                      title="No orders placed yet"
                      description="Items you purchase on the marketplace will show up here along with delivery updates."
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {orders.map((ord) => (
                      <div key={ord.id} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                        <div className="flex flex-wrap items-center justify-between border-b pb-3 gap-2">
                          <div>
                            <p className="font-extrabold text-gray-900">Order ID: {ord.id}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">
                              Placed on: {new Date(ord.timestamp).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="bg-green-50 border border-green-200 text-green-600 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                              Completed / Dispatched
                            </span>
                          </div>
                        </div>

                        {/* Order items */}
                        <div className="flex flex-col gap-3">
                          {ord.items.map((item, idx) => (
                            <div key={idx} className="flex gap-3">
                              <div className="w-10 h-10 bg-gray-50 border rounded flex items-center justify-center p-0.5 flex-shrink-0">
                                <img src={item.product.thumbnail} alt="" className="object-contain max-h-full max-w-full" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-bold text-gray-800 truncate">{item.product.title}</p>
                                <p className="text-[10px] text-gray-400">Condition: {item.selectedCondition}</p>
                                <p className="text-[10px] text-gray-500">Qty: {item.quantity}</p>
                              </div>
                              <div className="text-right font-bold text-gray-800">
                                ${ (item.product.price * item.quantity).toFixed(2) }
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Order Footer summary */}
                        <div className="border-t pt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 font-bold bg-gray-50/50 -mx-5 -mb-5 p-4 rounded-b-2xl border-t border-gray-100">
                          <div>
                            <p>Delivery: {ord.deliveryOption}</p>
                            <p className="text-[10px] font-medium text-gray-400">Paid via {ord.paymentMethod}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs text-gray-900 font-black">
                              Total Paid: <span className="text-blue-600 font-black">${ord.totalPrice.toFixed(2)}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── Saved Items (Watchlist) Tab ── */}
            {activeTab === 'watchlist' && (
              <div className="space-y-4 fade-in">
                <h2 className="text-base font-black text-gray-900 mb-4">Your Watchlist</h2>
                
                {watchlist.length === 0 ? (
                  <div className="bg-white border border-gray-200 rounded-2xl py-16 text-center shadow-sm">
                    <EmptyState
                      title="Your watchlist is empty"
                      description="Save items from listings by clicking the watchlist heart toggle icon."
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {watchlist.map((item) => (
                      <ProductCard
                        key={item.id}
                        product={item.product}
                        isWishlisted={true}
                        onWishlistToggle={() => toggleWatchlist(item.product)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── Shopping Cart View Tab ── */}
            {activeTab === 'cart' && (
              <div className="space-y-4 fade-in text-xs">
                <h2 className="text-base font-black text-gray-900 mb-4">Your Shopping Cart</h2>
                
                {cart.length === 0 ? (
                  <div className="bg-white border border-gray-200 rounded-2xl py-16 text-center shadow-sm">
                    <EmptyState
                      title="Your cart is empty"
                      description="Explore products to add items to your cart."
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm space-y-3">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                          <div className="flex gap-3 flex-1 min-w-0">
                            <div className="w-12 h-12 bg-gray-50 border rounded flex items-center justify-center p-1 flex-shrink-0">
                              <img src={item.product.thumbnail} alt="" className="object-contain max-h-full max-w-full" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <Link href={`/products/${item.product.id}`} className="font-bold text-gray-800 hover:text-blue-600 transition-colors truncate block">
                                {item.product.title}
                              </Link>
                              <p className="text-[10px] text-gray-400 mt-0.5">Condition: {item.selectedCondition}</p>
                              <p className="text-xs font-black text-blue-600 mt-1">${item.product.price.toFixed(2)}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                            {/* Quantity triggers */}
                            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                                className="p-2 hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="px-3 font-bold text-gray-800 text-xs">{item.quantity}</span>
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                                className="p-2 hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            {/* Delete button */}
                            <button
                              onClick={() => {
                                removeFromCart(item.product.id);
                                addToast('Removed item from shopping cart.', 'info');
                              }}
                              className="text-gray-400 hover:text-red-500 transition-colors p-2"
                              title="Delete Item"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end pt-2">
                      <Link
                        href="/checkout"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs py-3.5 px-8 rounded-xl shadow-sm hover:shadow transition-all flex items-center gap-1.5"
                      >
                        <span>Proceed to Checkout</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── Message Center Tab ── */}
            {activeTab === 'messages' && (
              <div className="space-y-4 fade-in text-xs">
                <h2 className="text-base font-black text-gray-900 mb-4">Message Center</h2>
                
                {messages.length === 0 ? (
                  <div className="bg-white border border-gray-200 rounded-2xl py-16 text-center shadow-sm">
                    <EmptyState
                      title="Your inbox is empty"
                      description="Simulated buyer-seller messages will show up in this folder."
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-12 border border-gray-200 rounded-2xl bg-white shadow-sm overflow-hidden min-h-[400px]">
                    {/* Inbox threads sidebar (4 cols) */}
                    <div className="md:col-span-4 border-r border-gray-200 flex flex-col">
                      <div className="p-3 bg-gray-50 border-b border-gray-200 font-extrabold text-gray-800 text-xs flex items-center gap-1">
                        <Inbox size={14} className="text-blue-600" /> Inbox Folder
                      </div>
                      <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
                        {uniqueSenders.map((senderName, idx) => {
                          const lastMsg = [...messages].reverse().find(m => m.senderName === senderName);
                          const isSelected = activeThreadIdx === idx;
                          const hasUnread = messages.some(m => m.senderName === senderName && !m.read);

                          return (
                            <button
                              key={idx}
                              onClick={() => setActiveThreadIdx(idx)}
                              className={`w-full text-left p-3.5 flex flex-col gap-1 transition-colors cursor-pointer ${
                                isSelected ? 'bg-blue-50/50' : 'hover:bg-gray-50/50'
                              }`}
                            >
                              <div className="flex justify-between items-center w-full">
                                <span className={`font-bold text-gray-800 truncate ${hasUnread ? 'text-blue-600 font-extrabold' : ''}`}>
                                  {senderName}
                                </span>
                                {hasUnread && <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                              </div>
                              <p className="text-[10px] text-gray-500 truncate font-medium">
                                {lastMsg?.body || 'No messages.'}
                              </p>
                              <span className="text-[8px] text-gray-400 self-end">
                                {lastMsg ? new Date(lastMsg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Chat view area (8 cols) */}
                    <div className="md:col-span-8 flex flex-col justify-between h-[450px]">
                      {activeThreadIdx !== null ? (
                        <>
                          {/* Chat header */}
                          <div className="p-3 border-b border-gray-200 bg-gray-50/50 flex items-center justify-between">
                            <span className="font-extrabold text-gray-800">
                              {uniqueSenders[activeThreadIdx]}
                            </span>
                          </div>

                          {/* Chat messages stream */}
                          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-gray-50/30 flex flex-col">
                            {messages
                              .filter((m) => m.senderName === uniqueSenders[activeThreadIdx])
                              .map((msg) => {
                                const isUser = msg.sender === 'User';
                                return (
                                  <div
                                    key={msg.id}
                                    className={`max-w-[75%] rounded-2xl p-3 shadow-sm ${
                                      isUser
                                        ? 'bg-blue-600 text-white rounded-tr-none self-end'
                                        : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none self-start'
                                    }`}
                                  >
                                    <p className="font-semibold text-xs leading-relaxed">{msg.body}</p>
                                    <span className={`text-[8px] mt-1 block text-right font-bold ${
                                      isUser ? 'text-blue-100' : 'text-gray-400'
                                    }`}>
                                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                  </div>
                                );
                              })}
                          </div>

                          {/* Chat footer input bar */}
                          <form onSubmit={handleSendChatReply} className="p-3 border-t border-gray-200 flex gap-2 bg-white">
                            <input
                              type="text"
                              required
                              placeholder="Type a message..."
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              className="flex-1 text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 font-semibold"
                            />
                            <button
                              type="submit"
                              className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl flex items-center justify-center cursor-pointer transition-colors shadow-sm"
                            >
                              <Send size={14} />
                            </button>
                          </form>
                        </>
                      ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-2">
                          <MessageSquare size={32} />
                          <p className="font-bold">Select a conversation thread to start chatting</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── Bids & Offers Tab ── */}
            {activeTab === 'bids' && (
              <div className="space-y-4 fade-in text-xs">
                <h2 className="text-base font-black text-gray-900 mb-4">Bids & Offers</h2>
                
                {bids.length === 0 ? (
                  <div className="bg-white border border-gray-200 rounded-2xl py-16 text-center shadow-sm">
                    <EmptyState
                      title="No offers active"
                      description="Simulate bids or offers on items and view feedback logs here."
                    />
                  </div>
                ) : (
                  <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm divide-y divide-gray-100">
                    {bids.map((b) => (
                      <div key={b.id} className="py-3 flex flex-wrap items-center justify-between gap-3 first:pt-0 last:pb-0">
                        <div>
                          <p className="font-bold text-gray-800">{b.productTitle}</p>
                          <p className="text-[10px] text-gray-400 mt-0.5">
                            Format: {b.type} • Submitted on {new Date(b.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-extrabold text-blue-600 text-xs">${b.amount.toFixed(2)}</span>
                          <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                            b.status === 'Accepted'
                              ? 'bg-green-50 text-green-600 border border-green-200'
                              : b.status === 'Declined'
                                ? 'bg-red-50 text-red-600 border border-red-200'
                                : 'bg-amber-50 text-amber-600 border border-amber-200'
                          }`}>
                            {b.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── Account Settings Tab ── */}
            {activeTab === 'settings' && (
              <div className="space-y-6 fade-in text-xs text-gray-600">
                <h2 className="text-base font-black text-gray-900 mb-4">Account Settings</h2>

                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                  <h3 className="font-bold text-gray-800 border-b pb-2">Profile Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-extrabold text-gray-400 block">Name</span>
                      <p className="font-bold text-gray-800 text-xs">John Doe</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-extrabold text-gray-400 block">Email Address</span>
                      <p className="font-bold text-gray-800 text-xs">johndoe@littlenest.com</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                  <h3 className="font-bold text-gray-800 border-b pb-2 flex items-center gap-1.5">
                    <CreditCard size={15} /> Payment Methods
                  </h3>
                  <div className="flex items-center justify-between border border-gray-200 p-3.5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
                        <CreditCard size={18} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">Visa ending in 4242</p>
                        <p className="text-[10px] text-gray-400">Expires 12/28</p>
                      </div>
                    </div>
                    <span className="bg-blue-100 text-blue-800 text-[8px] font-black uppercase px-2 py-0.5 rounded">
                      Primary
                    </span>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      <ToastContainer />
    </div>
  );
}

export default function UserDashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
