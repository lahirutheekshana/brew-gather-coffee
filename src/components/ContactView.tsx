import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, Check, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';

export default function ContactView() {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Accordion active index
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formName && formEmail && formMessage) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormName('');
        setFormEmail('');
        setFormSubject('');
        setFormMessage('');
      }, 5000);
    }
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="py-16 bg-background space-y-24">
      {/* 1. Header Intro */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 text-center space-y-3">
        <span className="text-surface-tint font-sans text-xs uppercase tracking-widest font-bold block">
          Support & Contact
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-primary font-bold">
          Get in Touch
        </h2>
        <p className="font-sans text-xs md:text-sm text-secondary max-w-lg mx-auto">
          Have an inquiry regarding wholesale coffee accounts, spatial rentals, private workshop orchestration, or bean sourcing credentials? Drop us a line.
        </p>
      </section>

      {/* 2. Contact form + sidecards */}
      <section className="max-w-6xl mx-auto px-6 md:px-20 grid md:grid-cols-12 gap-12">
        {/* Left Side: Contact Cards */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-surface-container rounded-3xl p-8 space-y-6 border border-outline-variant/30 text-left">
            <h3 className="font-serif text-xl font-bold text-primary">Direct Lines</h3>
            <p className="text-xs text-secondary leading-relaxed">
              Prefer writing direct emails or jumping on quick calls? Our human helpdesk is open everyday from 9:00 AM to 5:00 PM EST.
            </p>

            <div className="space-y-4 pt-4 border-t border-outline-variant/20 text-xs text-primary font-medium">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-surface-tint" />
                </div>
                <span>hello@brewgather.com</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-surface-tint" />
                </div>
                <span>+1 (555) 012-3456</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-surface-tint" />
                </div>
                <span>123 Artisan Alley, Roast District</span>
              </div>
            </div>
          </div>

          <div className="bg-[#f6dfc0]/30 rounded-3xl p-8 border border-[#f6dfc0] text-left space-y-3">
            <h4 className="font-serif text-base font-bold text-primary flex items-center gap-1.5">
              <Sparkles className="w-4.5 h-4.5 text-surface-tint" /> Wholesale Accounts
            </h4>
            <p className="text-xs text-secondary leading-relaxed">
              Upgrade your office workspace, boutique hotel, or independent restaurant with our rotating seasonal roasts. We supply custom scales, grinders, and team trainings.
            </p>
          </div>
        </div>

        {/* Right Side: Message form */}
        <div className="md:col-span-7 bg-white rounded-3xl border border-outline-variant/30 p-8 shadow-xs relative overflow-hidden">
          {/* Submission Success Toast Header inside Card */}
          <AnimatePresence>
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#d5e9c5]/95 backdrop-blur-xs flex flex-col items-center justify-center p-8 text-center z-10 text-tertiary space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-tertiary text-[#d5e9c5] flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg font-bold">Inquiry Dispatched!</h4>
                <p className="text-xs text-secondary/90 leading-relaxed max-w-sm">
                  Thank you for gathering your thoughts, <span className="font-bold">{formName}</span>. A copy has been simulated. We usually replies back on emails within 4 hours.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            <h3 className="font-serif text-xl font-bold text-primary mb-2">Send an Inquiry</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-secondary">Your Name</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-primary text-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-secondary">Email Address</label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="e.g. sarah@cluster.com"
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-primary text-primary"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-secondary">Subject (Optional)</label>
              <input
                type="text"
                value={formSubject}
                onChange={(e) => setFormSubject(e.target.value)}
                placeholder="e.g. Wholesale bean query"
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-primary text-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-secondary">Your Message</label>
              <textarea
                required
                rows={4}
                value={formMessage}
                onChange={(e) => setFormMessage(e.target.value)}
                placeholder="Write your custom notes, questions, or rental reservation queries here..."
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-primary text-primary resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-container text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              Dispatch Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* 3. QA Accordion Folder */}
      <section className="bg-surface-container-low border-t border-outline-variant/10 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
          <div className="space-y-2">
            <HelpCircle className="w-8 h-8 text-surface-tint mx-auto" />
            <h3 className="font-serif text-2xl md:text-3xl text-primary font-bold">Frequently Asked Clarifications</h3>
            <p className="font-sans text-xs md:text-sm text-secondary">
              Click individual folders below for concise details regarding sourcing, shipping, and setups.
            </p>
          </div>

          <div className="space-y-4 max-w-2xl mx-auto text-left">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;

              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-outline-variant/30 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-4 flex justify-between items-center text-left cursor-pointer hover:bg-surface-container-low/40 transition-colors gap-4"
                  >
                    <span className="font-serif font-bold text-sm text-primary">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-outline shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-xs text-secondary leading-relaxed border-t border-outline-variant/10">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
