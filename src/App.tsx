import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Globe, Camera, ChevronUp, Sparkles, MessageSquareHeart } from 'lucide-react';

import Header from './components/Header';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';

import HomeView from './components/HomeView';
import BlendsView from './components/BlendsView';
import StoryView from './components/StoryView';
import VisitView from './components/VisitView';
import ContactView from './components/ContactView';

import { Product, CartItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Cart modifications
  const handleAddToCart = (
    product: Product,
    grind: string,
    size: string,
    quantity: number
  ) => {
    const itemId = `${product.id}-${grind}-${size}`;
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === itemId);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [
        ...prev,
        {
          id: itemId,
          product,
          grind: grind as any,
          size: size as any,
          quantity,
        },
      ];
    });
    setIsCartOpen(true); // Pop-up shopping bag automatically to show status
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOrderOnline = () => {
    // Open shop page and suggest adding morning mist or midnight gather
    setActiveTab('blends');
    setIsCartOpen(true);
  };

  // Switch tabs and scroll back smoothly to peak of screen
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render view depending on navigation tabs
  const renderView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeView
            onNavigate={handleTabChange}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />
        );
      case 'blends':
        return <BlendsView onSelectProduct={(product) => setSelectedProduct(product)} />;
      case 'story':
        return <StoryView />;
      case 'visit':
        return <VisitView />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView
            onNavigate={handleTabChange}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />
        );
    }
  };

  // Shopping cart unit sums
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="bg-background text-on-background font-sans paper-texture overflow-x-hidden min-h-screen flex flex-col justify-between selection:bg-[#ffdad6] selection:text-[#331917]">
      {/* Top Navigation Frame */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOrderOnline={handleOrderOnline}
      />

      {/* Main Content Area with elegant fade transitions */}
      <main className="flex-grow select-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 2% unbleached paper grain shader indicator */}
      <div className="pointer-events-none absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-[0.015] mix-blend-overlay z-40" />

      {/* Structured Brand Footer */}
      <footer className="w-full rounded-t-3xl bg-surface-container py-16 border-t border-outline-variant/30 mt-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          {/* Logo Brand column */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-black text-primary">Brew & Gather</h3>
            <p className="text-on-surface-variant font-sans text-xs md:text-sm leading-relaxed max-w-xs">
              Elevating the daily coffee ritual through artisanal roasting, sustainable direct-trade partnerships, and genuine community connections.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setActiveTab('contact')}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-outline-variant/50 text-[#1c1b1b] hover:bg-primary hover:text-white transition-all cursor-pointer shadow-xs"
                aria-label="Direct support channel"
              >
                <Globe className="w-4 h-4" />
              </button>
              <a
                href="mailto:hello@brewgather.com"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-outline-variant/50 text-[#1c1b1b] hover:bg-primary hover:text-white transition-all cursor-pointer shadow-xs"
                aria-label="Newsletter support email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                onClick={() => setActiveTab('story')}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-outline-variant/50 text-[#1c1b1b] hover:bg-primary hover:text-white transition-all cursor-pointer shadow-xs"
                aria-label="Sourcing records link"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sifting explore navigations */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs font-bold text-primary uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => handleTabChange('home')}
                  className="text-on-surface-variant hover:text-primary underline decoration-transparent hover:decoration-surface-tint underline-offset-4 cursor-pointer transition-all"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabChange('blends')}
                  className="text-on-surface-variant hover:text-primary underline decoration-transparent hover:decoration-surface-tint underline-offset-4 cursor-pointer transition-all"
                >
                  Our Blends
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabChange('contact')}
                  className="text-on-surface-variant hover:text-primary underline decoration-transparent hover:decoration-surface-tint underline-offset-4 cursor-pointer transition-all"
                >
                  Wholesale Inquiries
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabChange('story')}
                  className="text-on-surface-variant hover:text-primary underline decoration-transparent hover:decoration-surface-tint underline-offset-4 cursor-pointer transition-all"
                >
                  Brewing Guides
                </button>
              </li>
            </ul>
          </div>

          {/* Sifting company info */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs font-bold text-primary uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => handleTabChange('story')}
                  className="text-on-surface-variant hover:text-primary underline decoration-transparent hover:decoration-surface-tint underline-offset-4 cursor-pointer transition-all"
                >
                  The Cluster Story
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabChange('visit')}
                  className="text-on-surface-variant hover:text-primary underline decoration-transparent hover:decoration-surface-tint underline-offset-4 cursor-pointer transition-all"
                >
                  Visit Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabChange('contact')}
                  className="text-on-surface-variant hover:text-primary underline decoration-transparent hover:decoration-surface-tint underline-offset-4 cursor-pointer transition-all"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabChange('contact')}
                  className="text-on-surface-variant hover:text-primary underline decoration-transparent hover:decoration-surface-tint underline-offset-4 cursor-pointer transition-all"
                >
                  Contact Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="font-sans text-xs font-bold text-primary uppercase tracking-wider">Visit Us</h4>
            <div className="space-y-2 text-xs text-on-surface-variant">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-secondary" />
                <span>123 Artisan Alley, Roast District</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-secondary" />
                <span>hello@brewgather.com</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-secondary" />
                <span>+1 (555) 012-3456</span>
              </p>
            </div>
          </div>
        </div>

        {/* Brand Bottom Copyright row */}
        <div className="max-w-7xl mx-auto px-6 md:px-20 mt-16 pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p className="text-on-surface-variant">© 2026 Brew & Gather. All rights reserved.</p>
          <div className="flex gap-6 text-on-surface-variant">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Cart Slider Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>

      {/* Detailed product item customized modal selection overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

