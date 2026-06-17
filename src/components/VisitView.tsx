import { useState } from 'react';
import { Clock, MapPin, Coffee, Calendar, Info, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CAFE_DRINK_ITEMS, CAFE_PASTRY_ITEMS, WORKSHOPS } from '../data';
import { Workshop } from '../types';

export default function VisitView() {
  const [menuActiveCategory, setMenuActiveCategory] = useState<'drinks' | 'pastries'>('drinks');
  const [workshops, setWorkshops] = useState<Workshop[]>(WORKSHOPS);
  const [successBookingId, setSuccessBookingId] = useState<string | null>(null);

  const handleBookSpot = (workshopId: string) => {
    setWorkshops((prevWorkshops) =>
      prevWorkshops.map((ws) => {
        if (ws.id === workshopId && ws.bookedSpots < ws.capacity) {
          return { ...ws, bookedSpots: ws.bookedSpots + 1 };
        }
        return ws;
      })
    );
    setSuccessBookingId(workshopId);
    setTimeout(() => {
      setSuccessBookingId(null);
    }, 4000);
  };

  return (
    <div className="py-16 bg-background space-y-24">
      {/* 1. Spatial Locations Overview */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-surface-tint font-sans text-xs uppercase tracking-widest font-bold block">
            Visit Our Houses
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-primary font-bold">
            Gather in Person
          </h2>
          <p className="font-sans text-sm text-secondary leading-relaxed">
            Every square inch of our physical locations is calibrated for comfort. Enjoy high ceilings, fast stable network nodes, soft acoustics, and local flora.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Location 1 */}
          <div className="bg-white rounded-3xl overflow-hidden border border-outline-variant/30 shadow-xs p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-surface-tint">
                <MapPin className="w-5 h-5" />
                <span className="text-xs uppercase tracking-widest font-bold font-sans">The Main Alley Shed</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary">123 Artisan Alley</h3>
              <p className="text-xs md:text-sm text-secondary leading-relaxed">
                Located inside the old renovated iron foundry. High concrete ceilings, exposed timber pillars, and natural skylights creating a warm architectural sanctuary.
              </p>
              
              <div className="space-y-1.5 text-xs text-on-surface-variant font-medium pt-2">
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-secondary shrink-0" />
                  <span>Mon - Fri: 7:00 AM - 6:00 PM</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-secondary shrink-0" />
                  <span>Sat - Sun: 8:00 AM - 5:00 PM</span>
                </p>
              </div>
            </div>

            <div className="border-t border-outline-variant/20 pt-4 flex justify-between items-center text-xs">
              <span className="text-surface-tint font-semibold font-sans">Featuring Full Roastery</span>
              <span className="bg-tertiary-container text-tertiary-fixed px-2.5 py-1 rounded-full uppercase tracking-widest font-bold font-sans scale-90">
                Main headquarters
              </span>
            </div>
          </div>

          {/* Location 2 */}
          <div className="bg-white rounded-3xl overflow-hidden border border-outline-variant/30 shadow-xs p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-surface-tint">
                <MapPin className="w-5 h-5" />
                <span className="text-xs uppercase tracking-widest font-bold font-sans">The Glasshouse</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary">88 Botanic Boulevard</h3>
              <p className="text-xs md:text-sm text-secondary leading-relaxed">
                Framed by an entirely steel and glass structure nestled against local botanic gardens. Flooded with natural light and surrounding tree lines. A paradise for deep work.
              </p>

              <div className="space-y-1.5 text-xs text-on-surface-variant font-medium pt-2">
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-secondary shrink-0" />
                  <span>Everyday: 8:00 AM - 4:00 PM</span>
                </p>
              </div>
            </div>

            <div className="border-t border-outline-variant/20 pt-4 flex justify-between items-center text-xs">
              <span className="text-surface-tint font-semibold font-sans">Slow Espresso bar only</span>
              <span className="bg-secondary-container text-on-secondary-container px-2.5 py-1 rounded-full uppercase tracking-widest font-bold font-sans scale-90">
                Botanic Gardens
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Dining menu */}
      <section className="bg-surface-container-low border-y border-outline-variant/10 py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-20 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <Coffee className="w-8 h-8 text-surface-tint mx-auto" />
            <h3 className="font-serif text-2xl md:text-3xl text-primary font-semibold">
              The Spatial Slow Menu
            </h3>
            <p className="font-sans text-xs md:text-sm text-secondary">
              Everything in our café counter is sourced within 50 miles or baked onsite each morning.
            </p>
          </div>

          {/* Toggles */}
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setMenuActiveCategory('drinks')}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                menuActiveCategory === 'drinks'
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'bg-white text-secondary border-outline-variant/40 hover:bg-neutral-50'
              }`}
            >
              Beverages & Coffee
            </button>
            <button
              onClick={() => setMenuActiveCategory('pastries')}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                menuActiveCategory === 'pastries'
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'bg-white text-secondary border-outline-variant/40 hover:bg-neutral-50'
              }`}
            >
              Fresh Artisan Pastries
            </button>
          </div>

          {/* Menu items display list */}
          <div className="max-w-3xl mx-auto space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={menuActiveCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid gap-6"
              >
                {(menuActiveCategory === 'drinks' ? CAFE_DRINK_ITEMS : CAFE_PASTRY_ITEMS).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row justify-between items-start gap-4 p-5 rounded-2xl bg-white border border-outline-variant/20 hover:border-outline-variant/60 transition-shadow hover:shadow-xs"
                  >
                    <div className="space-y-1.5 flex-grow">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-serif text-base font-bold text-primary">{item.name}</h4>
                        {item.badge && (
                          <span className="bg-secondary-container text-[#726249] text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-sans text-xs text-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <span className="font-serif font-bold text-base text-primary shrink-0 sm:pt-0.5">
                      {item.price}
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. Workshops Schedule Calendar */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <Calendar className="w-8 h-8 text-surface-tint mx-auto" />
          <h3 className="font-serif text-2xl md:text-3xl text-primary font-bold">
            Brewing Workshops & Masterclasses
          </h3>
          <p className="font-sans text-sm text-secondary">
            Perfect your extraction. Slay bitterness, learn milk steaming, or master the sensory cupping process in small interactive classes.
          </p>
        </div>

        <div className="grid gap-6 max-w-4xl mx-auto">
          {workshops.map((ws) => {
            const seatsLeft = ws.capacity - ws.bookedSpots;
            const isFull = seatsLeft <= 0;
            const isSuccessfullyBooked = successBookingId === ws.id;

            return (
              <div
                key={ws.id}
                className="bg-white border border-outline-variant/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xs relative overflow-hidden"
              >
                {/* Success Feedback banner overlay */}
                {isSuccessfullyBooked && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="absolute inset-0 bg-[#d5e9c5]/95 backdrop-blur-xs flex items-center justify-center p-6 text-center z-10 text-tertiary"
                  >
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-6 h-6 animate-bounce" />
                      <p className="font-sans font-bold text-sm">
                        Reservation Registered! Check details simulated to your profile.
                      </p>
                    </div>
                  </motion.div>
                )}

                <div className="space-y-3 max-w-xl text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-surface-tint">
                      {ws.date} • {ws.time}
                    </span>
                    <span className="font-serif font-bold text-sm text-primary">• ${ws.price} per seat</span>
                  </div>
                  <h4 className="font-serif text-lg md:text-xl font-bold text-primary">{ws.title}</h4>
                  <p className="font-sans text-xs text-secondary leading-relaxed">
                    {ws.description}
                  </p>
                  
                  {/* Vacancy tag */}
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    {isFull ? (
                      <span className="text-error flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> Fully Booked
                      </span>
                    ) : (
                      <span className={`${seatsLeft <= 2 ? 'text-surface-tint' : 'text-on-tertiary-container'} flex items-center gap-1 font-sans`}>
                        💡 Only {seatsLeft} out of {ws.capacity} spaces remaining!
                      </span>
                    )}
                  </div>
                </div>

                <div className="shrink-0 w-full md:w-auto">
                  <button
                    disabled={isFull}
                    onClick={() => handleBookSpot(ws.id)}
                    className={`w-full md:w-auto px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer text-center ${
                      isFull
                        ? 'bg-surface-container text-outline/50 border border-outline-variant/20 cursor-not-allowed'
                        : 'bg-primary hover:bg-primary-container hover:text-on-primary-container text-[#fcf9f8]'
                    }`}
                  >
                    {isFull ? 'Sold Out' : 'Reserve Seat'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-secondary text-center italic max-w-sm mx-auto flex items-center gap-1 justify-center bg-surface-container-low px-4 py-2.5 rounded-2xl">
          <Info className="w-3.5 h-3.5 text-surface-tint" />
          Equipment is provided. Sessions hosted deep in our Main Roastery Foundry.
        </p>
      </section>
    </div>
  );
}
