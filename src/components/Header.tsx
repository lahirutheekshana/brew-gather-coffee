import { useState } from 'react';
import { Menu, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOrderOnline: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  onOrderOnline,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'blends', label: 'Our Blends' },
    { id: 'story', label: 'The Cluster Story' },
    { id: 'visit', label: 'Visit Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="w-full top-0 sticky z-50 bg-background/95 backdrop-blur-md border-b border-outline-variant/30 shadow-xs transition-all duration-300">
      <nav className="max-w-7xl mx-auto px-6 md:px-20 flex justify-between items-center h-20">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="font-serif text-2xl md:text-3xl text-primary font-bold tracking-tight text-left cursor-pointer hover:opacity-90 transition-opacity"
          id="nav-logo"
        >
          Brew & Gather
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <li key={item.id} className="relative">
              <button
                onClick={() => handleNavClick(item.id)}
                className={`font-sans text-[15px] font-medium transition-colors duration-300 py-2 cursor-pointer ${
                  activeTab === item.id
                    ? 'text-primary font-bold'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {item.label}
              </button>
              {activeTab === item.id && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute bottom-[-1px] left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </li>
          ))}
        </ul>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 text-primary hover:bg-surface-container-low rounded-full transition-all duration-300 cursor-pointer"
            aria-label="Open Shopping Cart"
            id="cart-trigger"
          >
            <ShoppingBag className="w-5.5 h-5.5" />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-background shadow-xs"
              >
                {cartCount}
              </motion.span>
            )}
          </button>

          {/* Desktop Order Button */}
          <button
            onClick={onOrderOnline}
            className="hidden md:flex items-center gap-1.5 bg-primary text-on-primary px-6 py-2.5 rounded-full font-sans text-sm font-semibold tracking-wide hover:bg-primary-container hover:text-on-primary-container transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xs cursor-pointer"
            id="order-button"
          >
            Order Online
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-primary hover:bg-surface-container-low rounded-full transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
            id="hamburger-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-outline-variant/30 bg-background overflow-hidden"
          >
            <ul className="px-6 py-4 space-y-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left py-2 text-base font-medium transition-colors ${
                      activeTab === item.id ? 'text-primary font-bold pl-2 border-l-2 border-primary' : 'text-secondary pl-0'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOrderOnline();
                  }}
                  className="w-full flex justify-center items-center gap-2 bg-primary text-white py-3 rounded-full font-semibold text-sm transition-all shadow-md"
                >
                  Order Online
                  <ArrowRight className="w-4 h-4" />
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
