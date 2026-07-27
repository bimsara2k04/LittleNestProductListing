'use client';

import React, { useState } from 'react';
import { useMarketplace } from '@/context/MarketplaceContext';
import { Navbar } from '@/components/Navbar';
import { ToastContainer } from '@/components/ToastContainer';
import { EmptyState } from '@/components/States';
import { 
  Check, 
  MapPin, 
  Truck, 
  CreditCard, 
  ShoppingBag, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  ChevronRight, 
  Tag
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, completeCheckout, addToast } = useMarketplace();

  // Stepper state (1: Shipping, 2: Delivery, 3: Payment, 4: Review)
  const [step, setStep] = useState(1);

  // Address state
  const [address, setAddress] = useState({
    fullName: 'John Doe',
    addressLine1: '123 E-Commerce Way',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
  });

  // Delivery state
  const [deliveryOption, setDeliveryOption] = useState<'standard' | 'expedited' | 'express'>('standard');

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const [cardDetails, setCardDetails] = useState({
    number: '•••• •••• •••• 4242',
    expiry: '12/28',
    cvv: '123',
  });

  // Order success state
  const [completedOrder, setCompletedOrder] = useState<any>(null);

  if (cart.length === 0 && !completedOrder) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 w-full flex-1 py-12 flex items-center justify-center">
          <EmptyState
            title="Your cart is empty"
            description="Add items to your cart from the product listings or details page to proceed to checkout."
          />
        </main>
        <ToastContainer />
      </div>
    );
  }

  // Cost calculations
  const itemsSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  const deliveryRates = {
    standard: { price: 0, label: 'Free Standard Delivery' },
    expedited: { price: 9.99, label: 'Expedited Delivery (2 Business Days)' },
    express: { price: 19.99, label: 'Express Delivery (Overnight)' },
  };

  const shippingPrice = deliveryRates[deliveryOption].price;
  const estimatedTax = itemsSubtotal * 0.08; // 8% sales tax simulation
  const orderTotal = itemsSubtotal + shippingPrice + estimatedTax;

  const handleNextStep = () => {
    if (step < 4) {
      setStep((prev) => prev + 1);
    } else {
      // Place Order
      const finished = completeCheckout(
        address,
        deliveryRates[deliveryOption].label,
        paymentMethod === 'card' ? 'Credit Card (ending in 4242)' : 'PayPal Profile',
        shippingPrice
      );
      setCompletedOrder(finished);
      addToast('Your order has been completed!', 'success');
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 w-full flex-1 py-6 pb-24">
        {/* Breadcrumb path */}
        <nav className="flex items-center gap-2 mb-6 text-xs text-gray-500 font-bold">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <ChevronRight size={12} className="text-gray-300" />
          <span className="text-gray-400">Checkout Wizard</span>
        </nav>

        {completedOrder ? (
          /* ── Completion Success Page ────────────────────────────────────── */
          <div className="max-w-xl mx-auto bg-white border border-gray-200 rounded-2xl p-8 text-center space-y-6 shadow-md fade-in mt-6">
            <div className="w-16 h-16 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mx-auto text-green-600">
              <Check size={32} strokeWidth={3} />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-black text-gray-900">Your order was successfully placed!</h2>
              <p className="text-xs text-gray-500 font-semibold">
                Order Reference Code:{' '}
                <span className="text-gray-800 font-extrabold">{completedOrder.id}</span>
              </p>
              <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
                Thank you for shopping with LittleNest. We sent a receipt email to your inbox and notified the sellers.
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-left text-xs space-y-2">
              <p className="font-bold text-gray-800">Order Summary:</p>
              <div className="flex justify-between text-gray-600">
                <span>Shipping Address:</span>
                <span className="font-semibold text-right">
                  {completedOrder.shippingAddress.fullName}, {completedOrder.shippingAddress.addressLine1},{' '}
                  {completedOrder.shippingAddress.city}, {completedOrder.shippingAddress.state}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery:</span>
                <span className="font-semibold">{completedOrder.deliveryOption}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Total Charge:</span>
                <span className="font-black text-blue-600">${completedOrder.totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <Link
                href="/dashboard?tab=orders"
                className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-center font-bold text-xs py-3 rounded-xl transition-all"
              >
                Track Order
              </Link>
              <Link
                href="/"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center font-bold text-xs py-3 rounded-xl transition-all shadow-sm"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : (
          /* ── Active Wizard Checkout Stepper ────────────────────────────── */
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Left Hand Steps Content (8 cols) */}
            <div className="flex-1 w-full space-y-6">
              
              {/* Stepper progress bar */}
              <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex items-center justify-between">
                {[
                  { num: 1, label: 'Shipping', icon: MapPin },
                  { num: 2, label: 'Delivery', icon: Truck },
                  { num: 3, label: 'Payment', icon: CreditCard },
                  { num: 4, label: 'Review', icon: ShoppingBag },
                ].map((s) => {
                  const Icon = s.icon;
                  const isDone = step > s.num;
                  const isCurrent = step === s.num;

                  return (
                    <div key={s.num} className="flex items-center gap-2">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all border ${
                        isDone 
                          ? 'bg-blue-600 border-blue-600 text-white' 
                          : isCurrent 
                            ? 'bg-blue-50 border-blue-600 text-blue-600 ring-2 ring-blue-100' 
                            : 'bg-white border-gray-200 text-gray-400'
                      }`}>
                        {isDone ? <Check size={12} strokeWidth={3} /> : s.num}
                      </span>
                      <span className={`text-xs font-bold hidden sm:inline ${
                        isCurrent ? 'text-gray-900 font-extrabold' : isDone ? 'text-blue-600' : 'text-gray-400'
                      }`}>
                        {s.label}
                      </span>
                      {s.num < 4 && <div className="hidden sm:block w-8 md:w-16 h-px bg-gray-200 ml-2" />}
                    </div>
                  );
                })}
              </div>

              {/* Active Step Panel card */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 md:p-6 shadow-sm min-h-[300px] flex flex-col justify-between gap-6">
                
                {/* ── Step 1: Shipping Address ── */}
                {step === 1 && (
                  <div className="space-y-4 fade-in text-xs">
                    <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-1.5 border-b pb-2 mb-4">
                      <MapPin size={16} className="text-blue-600" /> Shipping Destination Address
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-gray-500 block">Full Name</label>
                        <input
                          type="text"
                          required
                          value={address.fullName}
                          onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                          className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-gray-500 block">Street Address</label>
                        <input
                          type="text"
                          required
                          value={address.addressLine1}
                          onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })}
                          className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-extrabold text-gray-500 block">City</label>
                        <input
                          type="text"
                          required
                          value={address.city}
                          onChange={(e) => setAddress({ ...address, city: e.target.value })}
                          className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 font-bold"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-extrabold text-gray-500 block">State</label>
                          <input
                            type="text"
                            required
                            maxLength={2}
                            value={address.state}
                            onChange={(e) => setAddress({ ...address, state: e.target.value })}
                            className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-extrabold text-gray-500 block">ZIP Code</label>
                          <input
                            type="text"
                            required
                            value={address.zipCode}
                            onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                            className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 font-bold"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Step 2: Delivery Options ── */}
                {step === 2 && (
                  <div className="space-y-4 fade-in text-xs">
                    <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-1.5 border-b pb-2 mb-4">
                      <Truck size={16} className="text-blue-600" /> Delivery Speed & Methods
                    </h3>
                    <div className="flex flex-col gap-3">
                      {[
                        { id: 'standard', rate: 0, label: 'Free Standard Shipping', estimate: 'Est. delivery in 3-5 business days' },
                        { id: 'expedited', rate: 9.99, label: 'Expedited Delivery', estimate: 'Est. delivery in 2 business days (+$9.99)' },
                        { id: 'express', rate: 19.99, label: 'Overnight Express', estimate: 'Next morning delivery (+$19.99)' },
                      ].map((opt) => (
                        <label
                          key={opt.id}
                          onClick={() => setDeliveryOption(opt.id as any)}
                          className={`p-4 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                            deliveryOption === opt.id
                              ? 'bg-blue-50/50 border-blue-600 shadow-sm'
                              : 'bg-white border-gray-200 hover:bg-gray-50/50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="shipping-option"
                            checked={deliveryOption === opt.id}
                            onChange={() => {}}
                            className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                          />
                          <div className="flex-1">
                            <p className="font-bold text-gray-800">{opt.label}</p>
                            <p className="text-[10px] text-gray-500 mt-0.5">{opt.estimate}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── Step 3: Payment Simulator ── */}
                {step === 3 && (
                  <div className="space-y-4 fade-in text-xs">
                    <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-1.5 border-b pb-2 mb-4">
                      <CreditCard size={16} className="text-blue-600" /> Payment & Settlement
                    </h3>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`p-3 rounded-xl border text-center font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                          paymentMethod === 'card'
                            ? 'bg-blue-50 border-blue-600 text-blue-600'
                            : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'
                        }`}
                      >
                        <CreditCard size={14} /> Credit Card
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('paypal')}
                        className={`p-3 rounded-xl border text-center font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                          paymentMethod === 'paypal'
                            ? 'bg-blue-50 border-blue-600 text-blue-600'
                            : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'
                        }`}
                      >
                        <ShoppingBag size={14} /> PayPal
                      </button>
                    </div>

                    {paymentMethod === 'card' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-3 space-y-1">
                          <label className="text-[10px] uppercase font-extrabold text-gray-500 block">Card Number</label>
                          <input
                            type="text"
                            required
                            value={cardDetails.number}
                            onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                            className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-extrabold text-gray-500 block">Expiry Date</label>
                          <input
                            type="text"
                            required
                            placeholder="MM/YY"
                            value={cardDetails.expiry}
                            onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                            className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none font-bold text-center"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-extrabold text-gray-500 block">CVV Code</label>
                          <input
                            type="password"
                            required
                            maxLength={4}
                            value={cardDetails.cvv}
                            onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                            className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none font-bold text-center"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-center">
                        <p className="font-bold text-gray-700">Simulate PayPal login checkout flow</p>
                        <p className="text-[10px] text-gray-500 mt-1">PayPal authorization token maps automatically on order placement.</p>
                      </div>
                    )}
                  </div>
                )}

                {/* ── Step 4: Review Order ── */}
                {step === 4 && (
                  <div className="space-y-4 fade-in text-xs">
                    <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-1.5 border-b pb-2 mb-4">
                      <ShoppingBag size={16} className="text-blue-600" /> Review Your Order
                    </h3>
                    
                    <div className="flex flex-col gap-3 max-h-60 overflow-y-auto">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex gap-3 border border-gray-200 rounded-xl p-3 bg-white">
                          <div className="w-12 h-12 bg-gray-50 border rounded flex items-center justify-center p-1 flex-shrink-0">
                            <img src={item.product.thumbnail} alt="" className="object-contain max-h-full max-w-full" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-800 truncate">{item.product.title}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">Condition: {item.selectedCondition}</p>
                            <p className="text-[10px] text-gray-500">Quantity: {item.quantity} units</p>
                          </div>
                          <div className="text-right">
                            <p className="font-extrabold text-blue-600">${(item.product.price * item.quantity).toFixed(2)}</p>
                            <p className="text-[9px] text-gray-400 font-bold">${item.product.price.toFixed(2)} each</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Stepper trigger controls (Prev/Next) */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  {step > 1 ? (
                    <button
                      onClick={handlePrevStep}
                      className="flex items-center gap-1 text-xs font-bold text-gray-600 hover:text-blue-600 transition-colors py-2 px-4 rounded-xl hover:bg-gray-100/50 cursor-pointer"
                    >
                      <ArrowLeft size={14} /> Back
                    </button>
                  ) : (
                    <div />
                  )}

                  <button
                    onClick={handleNextStep}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs py-3 px-6 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm shadow-blue-100"
                  >
                    <span>{step === 4 ? 'Place Order' : 'Continue'}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

              </div>
            </div>

            {/* Right Hand Sticky Summary Panel (4 cols) */}
            <div className="w-full lg:w-80 space-y-4">
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="font-extrabold text-sm text-gray-900 border-b pb-2">Order Summary</h3>
                
                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Items Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)}):</span>
                    <span className="font-semibold text-gray-800">${itemsSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span className="font-semibold text-gray-800">
                      {shippingPrice === 0 ? 'Free' : `$${shippingPrice.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Sales Tax:</span>
                    <span className="font-semibold text-gray-800">${estimatedTax.toFixed(2)}</span>
                  </div>
                  <hr className="border-gray-100" />
                  <div className="flex justify-between text-sm font-extrabold text-gray-900">
                    <span>Order Total:</span>
                    <span className="text-blue-600">${orderTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Shipping info preview in summary card */}
                {step > 1 && (
                  <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 space-y-2.5 text-[10px] text-gray-600">
                    <div className="flex gap-1.5">
                      <MapPin size={14} className="text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-extrabold text-gray-800">Ship to:</p>
                        <p className="truncate max-w-[180px]">
                          {address.fullName}, {address.addressLine1}, {address.city}
                        </p>
                      </div>
                    </div>
                    {step > 2 && (
                      <div className="flex gap-1.5">
                        <Truck size={14} className="text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-extrabold text-gray-800">Delivery:</p>
                          <p>{deliveryRates[deliveryOption].label}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Guarantees info banner */}
              <div className="p-3 bg-white border border-gray-200 rounded-xl flex items-start gap-2 shadow-sm">
                <ShieldCheck size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-[10px] leading-relaxed text-gray-600">
                  <p className="font-extrabold text-gray-800 flex items-center gap-1">
                    <span>eBay Money Back Guarantee</span>
                  </p>
                  <p className="mt-0.5">Covers your purchase price and original shipping on virtually all marketplace purchases.</p>
                </div>
              </div>
            </div>

          </div>
        )}
      </main>

      <ToastContainer />
    </div>
  );
}
