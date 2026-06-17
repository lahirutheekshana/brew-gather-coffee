import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronRight, Quote, ShoppingCart, Mail, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, TESTIMONIALS } from '../data';
import { Product } from '../types';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
  onSelectProduct: (product: Product) => void;
}

export default function HomeView({ onNavigate, onSelectProduct }: HomeViewProps) {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Rotating testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="w-full">
      {/* 1. Full-Screen Hero Banner */}
      <section className="relative h-[85vh] min-h-[600px] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmqBhKmk-hzZWwAFT0cBxA9dt2FGp6TjLzaN4_QCeXLr4D1ss5eOcWvFpQvwcjU7lxojOC21S4SfELCFn62FZWGV-U_qg-NN255Ghn_qzOQYEfYzfOupLyU-2_S9jiMXp8Qq_p_Tc0anUzvTdgkbZHksxOu7G8l-X_Rk-RbW0uS-WGF4CLnogplvI2EppSp52tiKaU_2Lar_Z-BIKifWFWhN3E7PcCTmllESxa80kutYOv6amdpE-qWl48WTTGzCiNL-5AcVnG46fy"
            alt="Warm inviting specialty coffee house"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-20 w-full text-white">
          <div className="max-w-2xl space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-serif text-5xl md:text-6xl font-bold mb-6 leading-tight"
            >
              Gather Around <span className="italic">Great Coffee</span>.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-sans text-base md:text-lg text-white/90 leading-relaxed max-w-lg"
            >
              Beyond the bean lies a story of meticulous craft and genuine community. We invite you to slow down, savor the ritual, and find your place in our cluster.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={() => onNavigate('blends')}
                className="bg-white text-primary px-8 py-4 rounded-full font-sans font-bold text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg cursor-pointer text-center"
              >
                Explore Our Blends
              </button>
              <button
                onClick={() => onNavigate('visit')}
                className="border border-white/60 text-white bg-transparent hover:bg-white/10 px-8 py-4 rounded-full font-sans font-bold text-xs uppercase tracking-widest active:scale-95 transition-all cursor-pointer text-center"
              >
                Visit Our Café
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Brand Story Teaser */}
      <section className="py-24 md:py-32 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-20 grid md:grid-cols-2 gap-16 md:gap-24 items-center animate-fade-in">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuByjQt96gACHrCfC_HDCUmXeKrW3GcrEjDWA_HOi2foITfmxh-qsHGB_zwh2nWPWoOoYs_ZcJrbxpvau9PxtXfWWDGesR1y1DKit8G-ZqulzYJIXrqXngJHrxPpOvOPtyta8IvDRGwM6eosm1EEI4PuesQgm25DmqLBplPZTUfWy4Xa7PlB1Oc7U4UUh0hGwb0hci_00Q5qiATABANkbAaCThDWvCAj2s0MNnuCrY8y_ZpF39BU5HtwqMtdfxz_gyQN6nQiEtNSW-Ue"
                alt="Roasted coffee beans held by roasting master"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* Sourced badge sticker from brand guidelines */}
            <div className="absolute -bottom-8 -right-4 md:-right-8 w-44 h-44 bg-on-tertiary-container rounded-full flex items-center justify-center p-6 text-center text-on-tertiary-fixed border-8 border-background shadow-lg select-none">
              <span className="font-sans text-[11px] font-bold leading-tight tracking-widest uppercase text-[#3b4b31]">
                Ethically Sourced Since 2012
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <span className="text-surface-tint font-sans text-xs uppercase tracking-widest font-bold block">
              Our Origin Story
            </span>
            <h2 className="font-serif text-3xl md:text-4px text-primary font-bold leading-tight">
              Crafting Moments of Connection
            </h2>
            <p className="font-sans text-sm md:text-base text-secondary leading-relaxed">
              Brew & Gather started with a simple belief: that the best coffee is shared. We travel to small, family-owned estates to find beans that tell a story of their land.
            </p>
            <p className="font-sans text-sm md:text-base text-secondary leading-relaxed">
              Every roast is a delicate balance of science and intuition, perfected in small batches at our local roastery to ensure your morning ritual is nothing short of extraordinary.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('story')}
                className="inline-flex items-center gap-1.5 text-primary hover:text-surface-tint font-sans font-bold text-sm transition-all group underline underline-offset-4 decoration-surface-tint decoration-2 cursor-pointer"
              >
                Learn about the Cluster Story
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Signature Coffee Blend Cards */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 md:px-20">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-surface-tint font-sans text-xs uppercase tracking-widest font-bold block mb-2">
                Seasonal Selection
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold">
                Signature Blends
              </h2>
            </div>
            <button
              onClick={() => onNavigate('blends')}
              className="flex items-center gap-1 text-secondary hover:text-primary font-sans text-sm font-semibold cursor-pointer transition-colors"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.slice(0, 3).map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 flex flex-col h-full relative border border-outline-variant/20 hover:border-outline-variant group cursor-pointer"
                onClick={() => onSelectProduct(product)}
              >
                {/* Specific origin badge flag */}
                {product.badge && (
                  <div className="absolute top-5 right-5 z-10 bg-primary/90 text-[9px] text-[#fcf9f8] px-2.5 py-1 rounded-full uppercase tracking-widest font-bold select-none shadow-sm">
                    {product.badge}
                  </div>
                )}
                
                <div className="aspect-[4/5] overflow-hidden bg-surface-container-low">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="p-8 flex flex-col flex-grow space-y-3">
                  <h3 className="font-serif text-2xl font-bold text-primary">{product.name}</h3>
                  <p className="text-surface-tint font-sans text-xs font-semibold uppercase tracking-wider italic">
                    {product.roast} • {product.notes}
                  </p>
                  <p className="font-sans text-sm text-secondary line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="pt-4 mt-auto flex justify-between items-center border-t border-outline-variant/10">
                    <span className="text-primary font-bold text-lg font-serif">${product.price.toFixed(2)}</span>
                    <button
                      className="w-11 h-11 bg-secondary-container hover:bg-primary text-on-secondary-container hover:text-on-primary rounded-full flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
                      onClick={(e) => {
                        e.stopPropagation(); // Avoid triggering open card selection
                        onSelectProduct(product);
                      }}
                      aria-label={`Buy ${product.name}`}
                    >
                      <ShoppingCart className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Customer Testimonials Slider */}
      <section className="py-24 bg-background overflow-hidden relative border-y border-outline-variant/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-surface-tint font-sans text-xs uppercase tracking-widest font-bold block mb-3">
            The Community Says
          </span>
          <h2 className="font-serif text-3xl font-bold text-primary mb-12">
            Voices of the Cluster
          </h2>

          <div className="relative min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="flex justify-center text-[#ffdad6]">
                  <Quote className="w-12 h-12 rotate-180 fill-[#ffdad6]/20" />
                </div>
                <blockquote className="font-serif text-lg md:text-xl text-primary italic leading-relaxed max-w-3xl mx-auto">
                  "{TESTIMONIALS[currentTestimonial].quote}"
                </blockquote>
                <div className="flex items-center justify-center gap-3 pt-4">
                  <img
                    src={TESTIMONIALS[currentTestimonial].avatar}
                    alt={TESTIMONIALS[currentTestimonial].author}
                    className="w-12 h-12 rounded-full border-2 border-outline-variant/40 object-cover"
                  />
                  <div className="text-left leading-tight">
                    <p className="font-sans font-bold text-sm text-primary">
                      {TESTIMONIALS[currentTestimonial].author}
                    </p>
                    <p className="font-sans text-[11px] text-secondary">
                      {TESTIMONIALS[currentTestimonial].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentTestimonial(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  currentTestimonial === idx ? 'bg-primary scale-110 w-6' : 'bg-outline-variant/50 hover:bg-outline-variant'
                }`}
                aria-label={`Show testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ambient Café Gallery */}
      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 md:px-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
            <div className="max-w-xl space-y-2">
              <span className="text-surface-tint font-sans text-xs uppercase tracking-widest font-bold block">
                Our Spaces
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold">
                A Place to Linger
              </h2>
              <p className="text-secondary font-sans text-sm md:text-base leading-relaxed">
                Designed for slow mornings and focused afternoons. Our spaces are an extension of our craft.
              </p>
            </div>
            <button
              onClick={() => onNavigate('visit')}
              className="mt-4 md:mt-0 bg-primary/5 hover:bg-primary/10 text-primary border border-primary/20 px-6 py-3 rounded-full font-sans text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Explore Spatial Café Menu
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
            {/* Bento Grid layout matching picture mapping */}
            <div className="col-span-2 row-span-2 rounded-3xl overflow-hidden group shadow-md relative">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKUIU4_rTVKF9Nqh5zCxH5B38DPtXSsUxFxXXbZiZlPssqkHO5_70t8ZLwSBAFy1NeOAVlnn1ZlCR29MM7-9Yo3WBC0fx1zuWazJGCImmtdZfFWMF7YTo-xvxq4v_KS9ZDWTKDM14LeDQFV6nAzvCH1cMIEEC7xg2y-WdROba_JBdRMJRjBOsN_NP7UuOm5sEaaM2M5BHmKIeDwffqzZ-X6kdVR2FPrN7UTjjEli5OqN-Z3CLdrvAMDd8UK98bQkKX1rUotlzLohuQ"
                alt="Modern minimalist interior"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
            </div>

            <div className="col-span-1 rounded-3xl overflow-hidden group shadow-xs relative">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNFJfsHc7G9J3g67htcnlZ9zz7tKzxG_7_dINeBhxf48sv6UKRGRhMpka0cbbg0weYKpc0lYBY-qwUwQO-vhq3pVctU4zfpZq4oQ_8xLJYo51YUGRQ68tFc_4sfLFJ_0wlz6G_wh-I4yGmltqgcIyfo731D0orjhVC7xDt5d_KBiWExqx452_pfpHRGkvWrS-bOhVj0AezUnkGxyvEWKKvyYYAk8e6QhkgNleEgTcFBHMgAgubieNaA6s31jecna3cYowTxqIU3D75"
                alt="Barista pouring steamed microfoam"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </div>

            <div className="col-span-1 rounded-3xl overflow-hidden group shadow-xs relative">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnQ8EY_bha-WqBwzf7HAaZtGGfdtbCH7ZuLu60-7V4_c3T3T06v3Eqol9ua9-uTftigbLuHxHmFN1wa-kqvL_qOWOYdRNPDspCGPn2hMueJlK1g3KaPLS7DGvWb_y7yuhzxt2BCwk9X-IAGetJ55gek6BgTfT30g21wACTO-0-aJy-O2_4Rc_eHOwrIWpnBPeqmFIHleZpSv3njMYeWhwX7kfqNOVLf78ta9sr1US3pDzrixrNOEmzRu6IuHax9zvpBJKEhtsEmdON"
                alt="Atmospheric wooden chair corner"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </div>

            <div className="col-span-2 rounded-3xl overflow-hidden group shadow-md relative">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJPjkVDGT8jSbPEc5LoscKOPBnzTKy0UFnPT3bu_-1lQtOVEbo2LHGX4zctoyNfKxDib4PHMhonibap7lGA5iHiza0m2FiIBObv5dn5KsQF-s3WDHpiH3ewQ5moDp2cYVTPI4HxeGjmR64Pu3isMNE18T4k3dA8hQyUCgmjVwrOfuvkRfzs8BT0pvz3JSUpzRC5yBxdu2B9nlma6dUWR_guoybongnvvl6D05Qt-x48MAE5lzCnybGk1VTNnC7Fy_a7gjpdW8eE4gM"
                alt="Baked croissants and cinnamon rolls"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Newsletter Signup */}
      <section className="py-24 bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl text-center md:text-left space-y-3">
            <h2 className="font-serif text-3xl md:text-4xl font-bold">Join the Cluster</h2>
            <p className="font-sans text-sm md:text-base text-white/80 leading-relaxed">
              Stay connected with exclusive roast releases, brewing tips, and community events from our cafe.
            </p>
          </div>

          <div className="w-full max-w-md">
            <AnimatePresence mode="wait">
              {!newsletterSubscribed ? (
                <motion.form
                  key="form"
                  onSubmit={handleNewsletterSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-grow bg-white/10 border border-white/20 text-white rounded-full px-6 py-4 focus:ring-2 focus:ring-on-tertiary-container outline-none placeholder:text-white/40 text-sm transition-all text-left"
                  />
                  <button
                    type="submit"
                    className="bg-[#fcf9f8] text-[#331917] px-8 py-4 rounded-full font-sans font-bold text-xs uppercase tracking-widest hover:bg-neutral-100 transition-colors shrink-0 cursor-pointer text-center"
                  >
                    Subscribe
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 bg-white/10 border border-white/20 p-5 rounded-3xl"
                >
                  <CheckCircle2 className="w-10 h-10 text-on-tertiary-container shrink-0" />
                  <div className="text-left">
                    <p className="font-sans font-bold text-sm text-white">Registered Successfully!</p>
                    <p className="font-sans text-[11.5px] text-white/70">
                      We've added you to our weekly newsletter dispatch. Welcome to the cluster!
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
