import { useState } from 'react';
import { Search, SlidersHorizontal, Sparkles, Filter, ShieldCheck, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../data';
import { Product } from '../types';

interface BlendsViewProps {
  onSelectProduct: (product: Product) => void;
}

export default function BlendsView({ onSelectProduct }: BlendsViewProps) {
  const [filter, setFilter] = useState<'All' | 'Light Roast' | 'Medium Roast' | 'Dark Roast'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Sift products
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesFilter = filter === 'All' || product.roast === filter;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.notes.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.origin.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-20 space-y-12">
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-surface-tint font-sans text-xs uppercase tracking-widest font-bold block">
            Craft Roastery Selection
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-primary font-bold">
            Explore Our Blends
          </h2>
          <p className="font-sans text-sm md:text-base text-secondary leading-relaxed">
            Ethically sourced from small coffee cooperatives around the equator, we roast in small batches on our custom-tailored 12kg roaster to preserve their natural sugars.
          </p>
        </div>

        {/* Searching & Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-outline-variant/30 pb-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {(['All', 'Light Roast', 'Medium Roast', 'Dark Roast'] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                className={`py-2 px-5 text-xs font-semibold rounded-full border transition-all cursor-pointer relative ${
                  filter === opt
                    ? 'border-primary text-white bg-primary font-bold shadow-xs'
                    : 'border-outline-variant/50 text-secondary hover:border-outline hover:bg-surface-container-low'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-80 shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
            <input
              type="text"
              placeholder="Search origin, notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-full pl-11 pr-4 py-2.5 text-xs focus:outline-none focus:border-primary text-primary placeholder:text-outline/70 transition-colors"
            />
          </div>
        </div>

        {/* Products Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-surface-container mx-auto flex items-center justify-center text-secondary">
                <SlidersHorizontal className="w-5 h-5 animate-pulse" />
              </div>
              <h4 className="font-serif text-lg font-bold text-primary">No unique blends matched</h4>
              <p className="text-xs text-secondary max-w-xs mx-auto">
                Try adjusting your search filters or browse our 'All' category for general selection.
              </p>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-3xl overflow-hidden border border-outline-variant/20 hover:border-outline transition-all duration-500 hover:shadow-lg flex flex-col h-full group"
                >
                  <div className="aspect-[4/5] relative bg-surface-container-low overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Organic sticker badge */}
                    {product.badge && (
                      <span className="absolute top-5 right-5 bg-tertiary-container text-tertiary-fixed text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                        {product.badge}
                      </span>
                    )}

                    {/* Quick add overlay text */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => onSelectProduct(product)}
                        className="bg-background text-primary text-xs font-bold font-sans uppercase tracking-widest px-6 py-3 rounded-full hover:scale-105 transition-all cursor-pointer shadow-md"
                      >
                        Customize & Purchase
                      </button>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-grow space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="text-surface-tint font-sans text-[10px] uppercase tracking-widest font-bold">
                          {product.roast}
                        </span>
                        <h3 className="font-serif text-xl font-bold text-primary mt-1">{product.name}</h3>
                      </div>
                      <span className="font-serif font-black text-lg text-primary">${product.price.toFixed(2)}</span>
                    </div>

                    <p className="font-sans italic text-secondary text-xs">{product.notes}</p>
                    
                    <p className="font-sans text-xs text-secondary-container text-[#6c5c44] leading-relaxed line-clamp-3">
                      {product.description}
                    </p>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-outline-variant/10 text-[11px] text-secondary font-medium">
                      <p>☕ {product.origin}</p>
                      <p>🏔️ {product.altitude}</p>
                      <p>💧 {product.process} processed</p>
                      <p>📊 Roast level {product.roastLevel}/5</p>
                    </div>

                    <div className="pt-4 mt-auto">
                      <button
                        onClick={() => onSelectProduct(product)}
                        className="w-full bg-primary hover:bg-primary-container text-white py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer text-center"
                      >
                        Select Options
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sourcing Core Quality Values */}
        <section className="bg-surface-container rounded-3xl p-8 md:p-12 grid md:grid-cols-3 gap-8 mt-16 text-left relative">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-on-tertiary-container/30 text-[#3b4b31] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-tertiary" />
            </div>
            <h4 className="font-serif text-base font-bold text-primary">Direct Trade Guarantee</h4>
            <p className="text-xs text-secondary leading-relaxed">
              We coordinate face-to-face with independent origin producers, paying averages of 40% above fair trade minimums straight to the planters.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-secondary-container/60 text-[#726249] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-surface-tint" />
            </div>
            <h4 className="font-serif text-base font-bold text-primary">Small Batch Roasting</h4>
            <p className="text-xs text-secondary leading-relaxed">
              Roasting is a narrative. We craft in 12kg micro lots, adjusting profiles in real-time to highlight delicate citrus notes and caramel structures.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-primary-fixed/50 text-[#be9590] flex items-center justify-center">
              <HeartPulse className="w-5 h-5 text-primary" />
            </div>
            <h4 className="font-serif text-base font-bold text-primary">Roast-to-Order Shipping</h4>
            <p className="text-xs text-secondary leading-relaxed">
              Every bag is hand-packaged, nitrogen sealed, and shipped. Enjoy your beans exactly 5 to 14 days post-roast, their sensory absolute peak.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
