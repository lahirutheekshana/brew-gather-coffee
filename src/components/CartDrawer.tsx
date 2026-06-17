import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingCart, CreditCard, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'success'>('cart');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  if (!isOpen) return null;

  // Pricing calculations
  const subtotal = cartItems.reduce((acc, item) => {
    const sizeMultiplier = {
      '250g': 1.0,
      '500g': 1.8,
      '1kg': 3.2,
    };
    const itemPrice = item.product.price * sizeMultiplier[item.size] * item.quantity;
    return acc + itemPrice;
  }, 0);

  const shipping = subtotal > 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !address) return;
    setCheckoutStep('success');
  };

  const handleDone = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
      {/* Backdrop overlay */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Slide Drawer Content */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative bg-background w-full max-w-md h-full shadow-2xl flex flex-col z-10 border-l border-outline-variant/30"
      >
        {/* Header */}
        <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center bg-background">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-primary" />
            <h2 className="font-serif text-lg font-bold text-primary">Your Coffee Bag</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-secondary hover:text-primary hover:bg-surface-container transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Sections based on Checkout State */}
        <AnimatePresence mode="wait">
          {checkoutStep === 'cart' && (
            <motion.div
              key="cart-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-grow flex flex-col overflow-hidden"
            >
              {cartItems.length === 0 ? (
                <div className="flex-grow flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-secondary/45">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-primary">Your basket is empty</h3>
                  <p className="text-sm text-secondary max-w-xs leading-relaxed">
                    Explore our handcrafted signature single-origin roasts and discover your morning ritual.
                  </p>
                  <button
                    onClick={onClose}
                    className="bg-primary text-white px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-primary-container hover:text-on-primary-container transition-all cursor-pointer"
                  >
                    Start Exploring
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Items List */}
                  <div className="flex-grow overflow-y-auto px-6 py-4 space-y-4">
                    {cartItems.map((item) => {
                      const sizeMultiplier = {
                        '250g': 1.0,
                        '500g': 1.8,
                        '1kg': 3.2,
                      };
                      const basePrice = item.product.price * sizeMultiplier[item.size];
                      const itemSubtotal = basePrice * item.quantity;

                      return (
                        <div
                          key={item.id}
                          className="flex gap-4 p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 relative group hover:shadow-xs transition-shadow"
                        >
                          <div className="w-20 h-20 rounded-xl overflow-hidden bg-surface-container-low shrink-0 relative">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="flex-grow space-y-1">
                            <div className="flex justify-between items-start pr-6">
                              <h4 className="font-serif text-sm font-bold text-primary leading-tight">
                                {item.product.name}
                              </h4>
                              <p className="font-serif font-bold text-sm text-primary">
                                ${itemSubtotal.toFixed(2)}
                              </p>
                            </div>

                            <p className="text-[11px] text-surface-tint font-bold uppercase tracking-wider font-sans">
                              {item.size} • {item.grind}
                            </p>

                            <div className="flex justify-between items-center pt-2">
                              {/* Quantity buttons */}
                              <div className="flex items-center gap-2.5 bg-surface-container-low hover:bg-surface-container rounded-full px-2.5 py-1 text-xs">
                                <button
                                  onClick={() => onUpdateQuantity(item.id, -1)}
                                  className="text-secondary hover:text-primary cursor-pointer"
                                  disabled={item.quantity <= 1}
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="font-sans font-bold w-4 text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.id, 1)}
                                  className="text-secondary hover:text-primary cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              {/* Remove trash */}
                              <button
                                onClick={() => onRemoveItem(item.id)}
                                className="text-on-surface-variant/70 hover:text-error transition-colors p-1 cursor-pointer"
                                aria-label="Remove item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Summary & Checkout Button */}
                  <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/30 space-y-4">
                    <div className="space-y-2 text-sm text-secondary">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="font-semibold text-primary">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Courier Shipping</span>
                        <span className="font-semibold text-primary">
                          {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                        </span>
                      </div>
                      {shipping > 0 && (
                        <p className="text-[10px] text-surface-tint font-medium text-left">
                          💡 Add <span className="font-bold">${(50 - subtotal).toFixed(2)}</span> more to qualify for FREE courier shipping!
                        </p>
                      )}
                      <div className="pt-2 border-t border-outline-variant/30 flex justify-between text-base font-bold text-primary">
                        <span>Total Due</span>
                        <span className="font-serif font-black text-lg">${total.toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setCheckoutStep('shipping')}
                      className="w-full bg-primary hover:bg-primary-container text-white text-sm font-semibold py-4 rounded-full flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                    >
                      Process Shipping Address
                      <Sparkles className="w-4 h-4 text-secondary-fixed" />
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}

          {checkoutStep === 'shipping' && (
            <motion.div
              key="shipping-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-grow flex flex-col p-6 space-y-6 overflow-y-auto"
            >
              <div>
                <button
                  onClick={() => setCheckoutStep('cart')}
                  className="text-xs font-bold text-primary underline decoration-surface-tint tracking-widest uppercase cursor-pointer"
                >
                  ← Back to Bag
                </button>
                <h3 className="font-serif text-lg font-bold text-primary mt-3">Shed Delivery Address</h3>
                <p className="text-xs text-secondary mt-1">
                  We roast to order. Provide your details below for artisanal fast fulfillment.
                </p>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors text-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. sarah@cluster.com"
                    className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors text-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Courier Address
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, City, State & Zip Code"
                    className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors text-primary"
                  />
                </div>

                {/* Secure credit-card mock info with no UI key requirement */}
                <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 border-dashed space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase">
                    <CreditCard className="w-4 h-4 text-secondary" />
                    <span>Payment Method</span>
                  </div>
                  <p className="text-[11px] text-secondary">
                    Card payment is securely simulated for test environment. No real funds needed.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      disabled
                      placeholder="•••• •••• •••• 4242"
                      className="bg-background border border-outline-variant/20 rounded-lg px-2.5 py-1.5 text-xs text-secondary select-none"
                    />
                    <input
                      type="text"
                      disabled
                      placeholder="12/28 (CVV: 123)"
                      className="bg-background border border-outline-variant/20 rounded-lg px-2.5 py-1.5 text-xs text-secondary select-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-container text-white font-bold py-3.5 rounded-full text-xs uppercase tracking-wider cursor-pointer shadow-md transition-all pt-4"
                >
                  Place Test Order • ${total.toFixed(2)}
                </button>
              </form>
            </motion.div>
          )}

          {checkoutStep === 'success' && (
            <motion.div
              key="success-step"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex-grow flex flex-col items-center justify-center p-8 text-center space-y-5"
            >
              <div className="w-16 h-16 rounded-full bg-on-tertiary-container/30 text-tertiary flex items-center justify-center relative">
                <Sparkles className="w-8 h-8 fill-tertiary/10" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-black text-primary">Gathering Your Blend!</h3>
                <p className="text-sm text-secondary leading-relaxed max-w-xs">
                  Thank you, <span className="font-bold text-primary">{name}</span>! Your order has been registered in the Brew & Gather roasting queue.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low text-left space-y-2 text-xs w-full border border-outline-variant/30">
                <p className="text-secondary">
                  <span className="font-bold text-primary">Delivery To:</span> {address}
                </p>
                <p className="text-secondary">
                  <span className="font-bold text-primary">Order Total:</span> ${total.toFixed(2)}
                </p>
                <p className="text-[10px] text-surface-tint font-bold">
                  🌿 A sensory tracking invoice has been simulated to {email}.
                </p>
              </div>

              <button
                onClick={handleDone}
                className="w-full bg-primary text-white font-bold py-3.5 rounded-full text-xs uppercase tracking-wider cursor-pointer shadow-md transition-all"
              >
                Back to Gathering
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
