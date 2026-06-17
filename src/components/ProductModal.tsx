import { useState } from 'react';
import { X, Minus, Plus, ShoppingBag, Coffee, Hash, Thermometer, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, grind: string, size: string, quantity: number) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  if (!product) return null;

  const [grind, setGrind] = useState<'Whole Bean' | 'Espresso' | 'Drip' | 'French Press'>('Whole Bean');
  const [size, setSize] = useState<'250g' | '500g' | '1kg'>('250g');
  const [quantity, setQuantity] = useState<number>(1);

  const grindOptions = ['Whole Bean', 'Espresso', 'Drip', 'French Press'] as const;
  const sizeOptions = ['250g', '500g', '1kg'] as const;

  // Sizing pricing multipliers
  const sizeMultiplier = {
    '250g': 1.0,
    '500g': 1.8,
    '1kg': 3.2
  };

  const originalPrice = product.price;
  const currentPrice = originalPrice * sizeMultiplier[size];

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleAdd = () => {
    onAddToCart(product, grind, size, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative bg-background w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/30 flex flex-col md:flex-row h-full max-h-[90vh] md:max-h-[80vh]"
      >
        {/* Left Side: Product Image & Spec Badges */}
        <div className="w-full md:w-1/2 relative bg-surface-container-low flex flex-col justify-between overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
          
          {/* Back/Close Circle on Mobile */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 md:hidden bg-background/80 hover:bg-background text-primary p-2 rounded-full transition-color cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Organic sourced sticker */}
          {product.badge && (
            <div className="absolute top-6 right-6 bg-tertiary-container text-tertiary-fixed px-3 py-1.5 rounded-full text-xs font-bold font-sans uppercase tracking-widest shadow-xs">
              {product.badge}
            </div>
          )}

          {/* Sourcing details anchored in bottom */}
          <div className="mt-auto relative z-10 p-8 text-white space-y-4">
            <h2 className="font-serif text-3xl font-bold leading-tight">{product.name}</h2>
            <p className="font-sans italic text-secondary-fixed-dim text-sm">{product.notes}</p>
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/20">
              <div className="space-y-0.5">
                <p className="text-[10px] text-white/50 uppercase tracking-widest font-sans font-semibold">Origin</p>
                <p className="text-xs font-medium font-sans">{product.origin}</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] text-white/50 uppercase tracking-widest font-sans font-semibold">Altitude</p>
                <p className="text-xs font-medium font-sans">{product.altitude}</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] text-white/50 uppercase tracking-widest font-sans font-semibold">Process</p>
                <p className="text-xs font-medium font-sans">{product.process}</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] text-white/50 uppercase tracking-widest font-sans font-semibold">Recommended</p>
                <p className="text-xs font-medium font-sans">{product.recommendedBrew}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Options & Actions */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto bg-background">
          {/* Close trigger on desktop */}
          <div className="hidden md:flex justify-end mb-2">
            <button
              onClick={onClose}
              className="bg-surface-container hover:bg-surface-container-high text-primary p-2 rounded-full transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-6 flex-grow">
            <div>
              <span className="text-surface-tint font-sans text-xs uppercase tracking-widest font-bold block mb-1">
                {product.roast}
              </span>
              <p className="text-on-surface-variant text-sm leading-relaxed mt-2">
                {product.description}
              </p>
            </div>

            {/* Roast Level Visual Indicator */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-secondary">
                <span>Roast Scale</span>
                <span className="text-primary">Level {product.roastLevel} / 5</span>
              </div>
              <div className="h-2 bg-surface-container rounded-full overflow-hidden flex">
                <div 
                  className="bg-primary h-full rounded-full" 
                  style={{ width: `${(product.roastLevel / 5) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-on-surface-variant/70 font-medium">
                <span>Light, Sparkling</span>
                <span>Medium, Balanced</span>
                <span>Dark, Bold</span>
              </div>
            </div>

            {/* Grind Specification */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-widest text-primary font-sans block">
                Select Grind Option
              </label>
              <div className="grid grid-cols-2 gap-2">
                {grindOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setGrind(opt)}
                    className={`py-2.5 px-3 text-xs font-semibold rounded-xl border text-center transition-all cursor-pointer ${
                      grind === opt
                        ? 'border-primary bg-primary-container text-on-primary-container font-bold shadow-xs'
                        : 'border-outline-variant/50 hover:border-outline text-secondary hover:bg-surface-container-low'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Bag weight specification */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-widest text-primary font-sans block">
                Choose Size
              </label>
              <div className="flex gap-3">
                {sizeOptions.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSize(sz)}
                    className={`flex-1 py-3 text-sm font-semibold rounded-xl border text-center transition-all cursor-pointer ${
                      size === sz
                        ? 'border-primary bg-primary text-white font-bold shadow-sm'
                        : 'border-outline-variant/50 hover:border-outline text-primary hover:bg-surface-container-low'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Price Preview */}
            <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-sans">
                  Total Price
                </p>
                <p className="text-2xl font-bold text-primary mt-1 font-serif">
                  ${(currentPrice * quantity).toFixed(2)}
                </p>
              </div>

              <div className="flex items-center gap-4 bg-surface-container-low rounded-full px-4 py-2 border border-outline-variant/30">
                <button
                  onClick={handleDecrease}
                  className="p-1 rounded-full text-secondary hover:text-primary transition-colors hover:bg-surface-container cursor-pointer"
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-sans font-bold text-sm text-primary w-6 text-center">
                  {quantity}
                </span>
                <button
                  onClick={handleIncrease}
                  className="p-1 rounded-full text-secondary hover:text-primary transition-colors hover:bg-surface-container cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Add to Bags Action */}
          <button
            onClick={handleAdd}
            className="w-full bg-primary hover:bg-primary-container hover:text-on-primary-container text-on-primary font-semibold font-sans text-sm tracking-wide py-4.5 rounded-full flex justify-center items-center gap-2 mt-6 cursor-pointer shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Basket • ${(currentPrice * quantity).toFixed(2)}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
