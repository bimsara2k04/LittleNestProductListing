'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '@/types/product';

// ── Types ────────────────────────────────────────────────────────────────────
export interface CartItem {
  product: Product;
  quantity: number;
  selectedCondition: string; // e.g. 'New', 'Used', 'Refurbished'
  listingType: 'Buy It Now' | 'Auction';
  shippingCost: number;
}

export interface WatchlistItem {
  id: number;
  product: Product;
  addedAt: string;
}

export interface BidOrOffer {
  id: string;
  productId: number;
  productTitle: string;
  type: 'Bid' | 'Offer';
  amount: number;
  status: 'Pending' | 'Accepted' | 'Declined' | 'Outbid';
  timestamp: string;
}

export interface Message {
  id: string;
  sender: 'User' | 'Seller' | 'System';
  senderName: string;
  productId?: number;
  productTitle?: string;
  body: string;
  timestamp: string;
  read: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  shippingAddress: {
    fullName: string;
    addressLine1: string;
    city: string;
    state: string;
    zipCode: string;
  };
  deliveryOption: string;
  paymentMethod: string;
  totalPrice: number;
  shippingPrice: number;
  timestamp: string;
}

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'warning' | 'info' | 'error';
}

interface MarketplaceContextType {
  cart: CartItem[];
  watchlist: WatchlistItem[];
  bids: BidOrOffer[];
  messages: Message[];
  orders: Order[];
  toasts: ToastMessage[];
  searchQuery: string;
  selectedCategory: string;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (cat: string) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  toggleWatchlist: (product: Product) => void;
  isWatchlisted: (id: number) => boolean;
  addToast: (message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  placeBidOrOffer: (product: Product, type: 'Bid' | 'Offer', amount: number) => void;
  sendMessage: (body: string, product?: Product, sender?: 'User' | 'Seller') => void;
  completeCheckout: (
    address: Order['shippingAddress'],
    deliveryOption: string,
    paymentMethod: string,
    shippingPrice: number
  ) => Order;
}

// ── Context Creation ─────────────────────────────────────────────────────────
const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [bids, setBids] = useState<BidOrOffer[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // ── Load / Save States (hydration) ─────────────────────────────────────────
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('littlenest_cart');
      const storedWatchlist = localStorage.getItem('littlenest_watchlist');
      const storedBids = localStorage.getItem('littlenest_bids');
      const storedMessages = localStorage.getItem('littlenest_messages');
      const storedOrders = localStorage.getItem('littlenest_orders');

      if (storedCart) setCart(JSON.parse(storedCart));
      if (storedWatchlist) setWatchlist(JSON.parse(storedWatchlist));
      if (storedBids) setBids(JSON.parse(storedBids));
      if (storedOrders) setOrders(JSON.parse(storedOrders));

      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      } else {
        // Initial welcome messages for high-fidelity feel
        const welcomeMsgs: Message[] = [
          {
            id: 'welcome-1',
            sender: 'System',
            senderName: 'eBay Support',
            body: 'Welcome to LittleNest Marketplace! Explore items, place offers, and experience responsive mock checkout.',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            read: false,
          },
          {
            id: 'welcome-2',
            sender: 'Seller',
            senderName: 'Apex Electronics (99.8% Feedback)',
            body: 'Thanks for viewing our Premium Wireless Headphones! Let us know if you want to make an offer. We support same-day dispatch.',
            timestamp: new Date().toISOString(),
            read: false,
          }
        ];
        setMessages(welcomeMsgs);
        localStorage.setItem('littlenest_messages', JSON.stringify(welcomeMsgs));
      }
    } catch (e) {
      console.warn('Failed to restore marketplace states from localStorage', e);
    }
  }, []);

  // Helpers to persist state changes
  const saveToStorage = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      // Ignore storage errors
    }
  };

  // ── Toast Engine ────────────────────────────────────────────────────────────
  const addToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // ── Cart Operations ──────────────────────────────────────────────────────────
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      let updated;
      
      // Determine condition & listing format (enriched mockup details)
      const selectedCondition = product.id % 3 === 0 ? 'Certified Refurbished' : product.id % 2 === 0 ? 'Used - Like New' : 'New';
      const listingType = (product.price > 150 ? 'Buy It Now' : 'Buy It Now') as 'Buy It Now' | 'Auction';
      const shippingCost = product.price > 50 ? 0 : 4.99;

      if (existing) {
        updated = prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updated = [...prev, { product, quantity, selectedCondition, listingType, shippingCost }];
      }

      saveToStorage('littlenest_cart', updated);
      addToast(`Added "${product.title}" to cart!`, 'success');
      return updated;
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => {
      const updated = prev.filter((item) => item.product.id !== productId);
      saveToStorage('littlenest_cart', updated);
      addToast('Removed item from shopping cart.', 'info');
      return updated;
    });
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => {
      const updated = prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      saveToStorage('littlenest_cart', updated);
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    saveToStorage('littlenest_cart', []);
  };

  // ── Watchlist Operations ────────────────────────────────────────────────────
  const toggleWatchlist = (product: Product) => {
    setWatchlist((prev) => {
      const isExist = prev.some((item) => item.id === product.id);
      let updated;
      if (isExist) {
        updated = prev.filter((item) => item.id !== product.id);
        addToast(`Removed "${product.title}" from watchlist.`, 'info');
      } else {
        updated = [...prev, { id: product.id, product, addedAt: new Date().toISOString() }];
        addToast(`Added "${product.title}" to your watchlist!`, 'success');
      }
      saveToStorage('littlenest_watchlist', updated);
      return updated;
    });
  };

  const isWatchlisted = (id: number) => watchlist.some((item) => item.id === id);

  // ── Bid & Offer Simulation ──────────────────────────────────────────────────
  const placeBidOrOffer = (product: Product, type: 'Bid' | 'Offer', amount: number) => {
    const newBid: BidOrOffer = {
      id: `bid-${Math.random().toString(36).substring(7)}`,
      productId: product.id,
      productTitle: product.title,
      type,
      amount,
      status: 'Pending',
      timestamp: new Date().toISOString(),
    };

    setBids((prev) => {
      const updated = [...prev, newBid];
      saveToStorage('littlenest_bids', updated);
      return updated;
    });

    addToast(`Submitted ${type.toLowerCase()} of $${amount.toFixed(2)} on "${product.title}"!`, 'success');

    // Simulate seller review after 5 seconds
    setTimeout(() => {
      setBids((prev) => {
        const isAccept = Math.random() > 0.4; // 60% chance to accept
        const updated = prev.map((b) => {
          if (b.id === newBid.id) {
            const nextStatus: BidOrOffer['status'] = isAccept ? 'Accepted' : 'Declined';
            
            // Notify buyer
            if (isAccept) {
              addToast(`Congratulations! Your offer of $${amount.toFixed(2)} for "${product.title}" was accepted!`, 'success');
              // Automatically append to message center
              sendMessage(
                `Your offer on "${product.title}" for $${amount.toFixed(2)} was ACCEPTED. You can now checkout this item!`,
                product,
                'Seller'
              );
            } else {
              addToast(`Your ${type.toLowerCase()} of $${amount.toFixed(2)} for "${product.title}" was declined.`, 'warning');
            }
            return { ...b, status: nextStatus };
          }
          return b;
        });
        saveToStorage('littlenest_bids', updated);
        return updated;
      });
    }, 6000);
  };

  // ── Messaging simulator ─────────────────────────────────────────────────────
  const sendMessage = (body: string, product?: Product, sender: 'User' | 'Seller' | 'System' = 'User') => {
    const newMsg: Message = {
      id: `msg-${Math.random().toString(36).substring(7)}`,
      sender,
      senderName: sender === 'User' ? 'You (Buyer)' : sender === 'Seller' ? 'Apex Electronics' : 'Marketplace Support',
      productId: product?.id,
      productTitle: product?.title,
      body,
      timestamp: new Date().toISOString(),
      read: sender === 'User',
    };

    setMessages((prev) => {
      const updated = [...prev, newMsg];
      saveToStorage('littlenest_messages', updated);
      return updated;
    });

    if (sender === 'User') {
      addToast('Message sent to seller!', 'success');

      // Simulate a quick automated seller response after 4 seconds
      setTimeout(() => {
        const autoResponses = [
          "Thank you for contacting us. We usually dispatch orders within 24 hours. Let us know if you need anything else!",
          "Hello! Yes, the product is in excellent condition and ships with the original box. Let me know if you want to place a Bid.",
          "Hi, thanks for reaching out. Yes, we support returns within 30 days if the tag is intact.",
        ];
        const randomResp = autoResponses[Math.floor(Math.random() * autoResponses.length)];
        sendMessage(randomResp, product, 'Seller');
      }, 4000);
    }
  };

  // ── Checkout Wizard ─────────────────────────────────────────────────────────
  const completeCheckout = (
    address: Order['shippingAddress'],
    deliveryOption: string,
    paymentMethod: string,
    shippingPrice: number
  ) => {
    const totalItemsPrice = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const newOrder: Order = {
      id: `LN-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      shippingAddress: address,
      deliveryOption,
      paymentMethod,
      totalPrice: totalItemsPrice + shippingPrice,
      shippingPrice,
      timestamp: new Date().toISOString(),
    };

    setOrders((prev) => {
      const updated = [newOrder, ...prev];
      saveToStorage('littlenest_orders', updated);
      return updated;
    });

    // Clear cart since order succeeded
    clearCart();
    addToast(`Order ${newOrder.id} placed successfully!`, 'success');
    return newOrder;
  };

  return (
    <MarketplaceContext.Provider
      value={{
        cart,
        watchlist,
        bids,
        messages,
        orders,
        toasts,
        searchQuery,
        selectedCategory,
        setSearchQuery,
        setSelectedCategory,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWatchlist,
        isWatchlisted,
        addToast,
        removeToast,
        placeBidOrOffer,
        sendMessage,
        completeCheckout,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (context === undefined) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
}
