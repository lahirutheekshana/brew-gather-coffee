import { useState } from 'react';
import { Compass, Flame, Leaf, Award, Globe, Users, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function StoryView() {
  const [roastDegree, setRoastDegree] = useState<number>(3); // 1 = Green, 2 = Cinnamon, 3 = Medium, 4 = Full City, 5 = Burnt

  const roastingStages = [
    {
      level: 1,
      name: 'Unroasted Green Bean',
      temp: '68°F (Ambient)',
      color: 'bg-[#a3bfa2]',
      text: 'Raw organic beans from washing mills. High moisture, grassy aroma, smells of peas and morning vines.',
      profile: '0% caramels, 100% organic moisture, woody herbal structure.'
    },
    {
      level: 2,
      name: 'Light Yellow (Cinnamon Roast)',
      temp: '385°F (Drying Phase)',
      color: 'bg-[#cfab70]',
      text: 'Bean expands, bread-like aromas emerge as sugars begin to chain. The surface is golden with prominent acidity.',
      profile: 'Highly sparkling floral notes, citric sharpness, light grassy undertones.'
    },
    {
      level: 3,
      name: 'Medium Roast (First Crack)',
      temp: '410°F (Maillard Reaction)',
      color: 'bg-[#8c6239]',
      text: 'Exothermic moisture steam releases with a loud popcorn "crack". Sugars oxidize into rich caramel and fruit ketones.',
      profile: 'Perfect balance of sparkling acidity, high caramel sugars, notes of honey and berries.'
    },
    {
      level: 4,
      name: 'Dark Roast (Full City)',
      temp: '445°F (Development Phase)',
      color: 'bg-[#5c3a21]',
      text: 'Secondary oils rise to the bean skin. Caramelization deepens toward dark cocoa, smoke, and full-bodied wood notes.',
      profile: 'Velvet texture, high dark chocolate bitterness, hints of smoke, low fruit acidity.'
    },
    {
      level: 5,
      name: 'Burnt (Italian Roast)',
      temp: '475°F (Carbonization)',
      color: 'bg-[#29170e]',
      text: 'Extreme roasting past second crack. Fiber content carbonizes, oils oxidize heavily. Tastes like ash and sharp coal.',
      profile: 'Burnt wood bitters, flat flavor body, fully degraded organic acidity.'
    }
  ];

  const timelineSteps = [
    {
      year: '2012',
      title: 'The Seed is Planted',
      desc: 'Our founder travels to Huila, Colombia, forming our very first direct-trade alliance with three small family coffee farms.'
    },
    {
      year: '2015',
      title: 'Crafting the Cluster',
      desc: 'We open our first physical space in "Artisan Alley", designing a minimalist cafe centering around community conversations.'
    },
    {
      year: '2019',
      title: 'Micro-Roasting Expansion',
      desc: 'We purchase a custom 12kg San Franciscan drum roaster, transferring all baking profiles in-house to secure absolute quality.'
    },
    {
      year: '2023',
      title: 'Net-Zero Sourcing Reach',
      desc: 'All packaging becomes fully bio-degradable under unbleached paper fibers. We extend partnerships to seven global countries.'
    }
  ];

  return (
    <div className="py-16 bg-background space-y-24">
      {/* 1. Sourcing Introduction Banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-surface-tint font-sans text-xs uppercase tracking-widest font-bold block">
            The Cluster Concept
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-primary font-bold leading-tight">
            Coffee is a Narrative, <span className="italic">Not a Commodity</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-secondary leading-relaxed">
            Brew & Gather was founded with a singular conviction: that the modern coffee chain is missing its soul. To us, coffee is not a quick caffeine fix. It is a slow, grounding ritual that connects the hand of the grower on equatorial volcanic scale with the hand holding the mug.
          </p>
          <p className="font-sans text-sm md:text-base text-secondary leading-relaxed">
            We call our community 'The Cluster' because humans, much like coffee beans, are designed to gather. When you sit in our cafés, you sit as part of a collective.
          </p>
        </div>
        
        <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-lg border border-outline-variant/30 bg-surface-container-low">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNFJfsHc7G9J3g67htcnlZ9zz7tKzxG_7_dINeBhxf48sv6UKRGRhMpka0cbbg0weYKpc0lYBY-qwUwQO-vhq3pVctU4zfpZq4oQ_8xLJYo51YUGRQ68tFc_4sfLFJ_0wlz6G_wh-I4yGmltqgcIyfo731D0orjhVC7xDt5d_KBiWExqx452_pfpHRGkvWrS-bOhVj0AezUnkGxyvEWKKvyYYAk8e6QhkgNleEgTcFBHMgAgubieNaA6s31jecna3cYowTxqIU3D75"
            alt="Handcrafted pour over brewing process"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. Interactive Roaster Curve Simulator */}
      <section className="bg-surface-container-low border-y border-outline-variant/10 py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-20 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Flame className="w-8 h-8 text-surface-tint mx-auto" />
            <h3 className="font-serif text-2xl md:text-3xl text-primary font-semibold">
              The Science of Scent: Roasting Curve Simulator
            </h3>
            <p className="font-sans text-xs md:text-sm text-secondary leading-relaxed">
              Drag the thermal selector below to see how bean physical cell properties evolve throughout our artisanal temperature curves.
            </p>
          </div>

          {/* Interactive slider curve */}
          <div className="bg-white rounded-3xl p-6 md:p-10 border border-outline-variant/30 shadow-xs max-w-4xl mx-auto grid md:grid-cols-12 gap-8 items-center">
            {/* Visual bean preview pane */}
            <div className="md:col-span-5 flex flex-col items-center space-y-4">
              <div className="text-xs uppercase tracking-widest text-[#6c5c44] font-sans font-bold flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-surface-tint animate-spin-slow" />
                <span>Bean Cell Color</span>
              </div>
              
              <motion.div
                animate={{ scale: [0.98, 1, 0.98] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className={`w-40 h-52 rounded-full relative flex items-center justify-center shadow-lg border-4 border-background overflow-hidden ${roastingStages[roastDegree - 1].color} transition-colors duration-700`}
                id="bean-simulator-preview"
              >
                {/* Visual bean crease dividing line */}
                <div className="absolute top-0 bottom-0 left-1/2 w-1.5 bg-black/20 -translate-x-1/2 rounded-full scale-y-90 shadow-inner" />
              </motion.div>
              
              <div className="text-center">
                <h4 className="font-serif text-lg font-bold text-primary">
                  {roastingStages[roastDegree - 1].name}
                </h4>
                <p className="font-sans text-xs text-surface-tint font-bold mt-0.5">
                  Internal Roast Temp: {roastingStages[roastDegree - 1].temp}
                </p>
              </div>
            </div>

            {/* Explanation pane */}
            <div className="md:col-span-7 space-y-6">
              <div className="p-5 rounded-2xl bg-surface-container-low space-y-3">
                <p className="font-sans text-xs md:text-sm text-primary leading-relaxed">
                  {roastingStages[roastDegree - 1].text}
                </p>
                <p className="text-[11px] text-secondary border-t border-outline-variant/20 pt-2 font-mono">
                  <span className="font-semibold text-primary font-sans uppercase">Flavor Matrix:</span> {roastingStages[roastDegree - 1].profile}
                </p>
              </div>

              {/* Slider selector control */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-semibold text-secondary">
                  <span>Green Grass</span>
                  <span>Light Cinnamon</span>
                  <span>Perfect Medium</span>
                  <span>City Dark</span>
                  <span>Carbonized Bitter</span>
                </div>
                
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={roastDegree}
                  onChange={(e) => setRoastDegree(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer mt-1"
                />
                
                <div className="flex justify-between text-[10px] text-surface-tint font-bold uppercase tracking-widest font-sans pt-1">
                  <span>Stage 1 (Raw)</span>
                  <span>Stage 3 (Recommended Peak Sweetness)</span>
                  <span>Stage 5 (Overdone)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Timeline of Sourcing Travels */}
      <section className="max-w-5xl mx-auto px-6 md:px-20 space-y-12">
        <div className="text-center space-y-2">
          <Globe className="w-8 h-8 text-surface-tint mx-auto" />
          <h3 className="font-serif text-2xl md:text-3xl text-primary font-semibold">
            Chronology of the Cluster Sourcing
          </h3>
          <p className="font-sans text-sm text-secondary">
            Follow our twelve-year timeline of travels, partnerships, and spatial development.
          </p>
        </div>

        <div className="relative border-l-2 border-outline-variant/30 pl-6 md:pl-10 space-y-12 ml-4">
          {timelineSteps.map((step, idx) => (
            <div key={idx} className="relative space-y-2">
              {/* Point on timeline */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-xs" />
              
              <span className="text-surface-tint font-sans font-bold text-sm bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full">
                {step.year}
              </span>
              <h4 className="font-serif text-lg font-bold text-primary pt-1.5">{step.title}</h4>
              <p className="font-sans text-xs md:text-sm text-secondary leading-relaxed max-w-2xl">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Sourcing Pillars Banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 grid md:grid-cols-3 gap-8 py-4">
        <div className="p-8 rounded-3xl bg-surface-container border border-outline-variant/20 flex flex-col justify-between">
          <Leaf className="w-10 h-10 text-primary mb-6" />
          <h4 className="font-serif text-lg font-bold text-primary mb-2">Preserving Ecosystems</h4>
          <p className="text-xs text-secondary leading-relaxed">
            We prioritize coffee grown under natural forest canopies, ensuring bird habitats and native soil flora are protected from harsh corporate clear-cutting.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-surface-container border border-outline-variant/20 flex flex-col justify-between">
          <Award className="w-10 h-10 text-primary mb-6" />
          <h4 className="font-serif text-lg font-bold text-primary mb-2">Cupping Excellence</h4>
          <p className="text-xs text-[#6c5c44] leading-relaxed">
            Our lots pass blind evaluation, scoring a minimum of 86.5 points on Specialty Coffee Association scales. It is top 2% tier global quality coffee.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-surface-container border border-outline-variant/20 flex flex-col justify-between">
          <Users className="w-10 h-10 text-primary mb-6" />
          <h4 className="font-serif text-lg font-bold text-primary mb-2">Collective Equity</h4>
          <p className="text-xs text-secondary leading-relaxed">
            Profits fund dry milling apparatus and school water infrastructure at origin estates, translating quality coffee directly into local quality of life.
          </p>
        </div>
      </section>
    </div>
  );
}
