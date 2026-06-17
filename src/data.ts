import { Product, CafeMenuItem, Workshop } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'blend-morning-mist',
    name: 'Morning Mist',
    roast: 'Light Roast',
    notes: 'Notes of Citrus & Honey',
    description: 'A vibrant, uplifting blend sourced from the rich Ethiopian highlands, perfect for starting your day with clarity. Offers sparkling brightness with a delicate sweet finish.',
    price: 24.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3MyPz2_gu5xg3ggsizgDz--_INStVlOfGce4cpBnV-5SkotH6ZzHjh7YZFVY3vvver58I6wvoDUbY_ij-qU3fi1U9DvzcCARx2lmaSzYIPMbdAwSFutT3cdVDMHaY6B1Ph2gX4_vq4tyBME0aGj8UX9OH-QBR5_G19Sa8K0MsUdhlyPXuFtfZRDjEu2Ete2snkMqw8s_CpY8F4AFrndMNkR-liqVBRAaSowdbH5zESB3svK0IwLEkj4nd3BfsZ28G49msBQ4D_Yyj',
    origin: 'Ethiopia (Yirgacheffe & Sidamo)',
    altitude: '1,800m - 2,100m',
    process: 'Washed',
    roastLevel: 1,
    recommendedBrew: 'Pour-Over (V60) or Chemex',
    badge: 'Origin Gold'
  },
  {
    id: 'blend-midnight-gather',
    name: 'Midnight Gather',
    roast: 'Dark Roast',
    notes: 'Notes of Cacao & Smoke',
    description: 'Our boldest blend, inspired by late-night conversations. Rich, full-bodied, and deeply satisfying with a comforting, warm bitter-sweet cacao profile and velvet texture.',
    price: 22.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCj8aZ6LjS0JNbzwSjGNKsUFXoR9ITAdJaCNAt_E0b2fmMOboThM_JvE-5Guk5KAHGYwF2EyGkA6qTrN4YKwRlZuerhYJkEsdaQEkVWx_kCNbZXDWtAZa5qa7SO7Zy0noh0O2WtPabYb6hhW_pbR0djITOYLBQ1UIkitdYhqfv2XAhBBmShrcy0gq5w_BSs506Qi6v4Gy5z4hVGGsOf-p-Rha5YJ570Ef0eZvyYBOXG6yFj5srs-10StyWeIWXVQgfh7UHN9qNc5P6w',
    origin: 'Sumatra Mandheling & Brazil Cerrado',
    altitude: '1,100m - 1,400m',
    process: 'Wet Hulled & Natural',
    roastLevel: 5,
    recommendedBrew: 'Espresso or French Press',
    badge: 'Popular Choice'
  },
  {
    id: 'blend-velvet-harvest',
    name: 'Velvet Harvest',
    roast: 'Medium Roast',
    notes: 'Notes of Caramel & Plum',
    description: 'A smooth, balanced cup with a silky finish. A celebration of the season\'s finest single-origin beans, perfectly roasted to balance acidity, sweetness, and complex body.',
    price: 26.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqaqTwV6OeS02SUkZJCci8kpaJZq2sEgGdpJVtsVmwW_Y_PBISY8XN_uDHuZXazH8qwwb2qv_yIU0Cpi_X13VeAfCRsvKLIPS1ZyxgtW46mnAQ4q5B2V09lvyeOhWuzr6lpiPEtBwbhmmQ-oNruI5K55m7Pp21-Tq-E9u55Xx0VEV8u0yJGMTyG-BjJfuy8etnbMwpDfJRyYA3bycMkrGCWh702wcLK-JCv0jwfF2zYjkxQU9MpeZJDwdRdB5sJgJ8dsmKkTNvjT9T',
    origin: 'Colombia Huila & Guatemala Antigua',
    altitude: '1,500m - 1,750m',
    process: 'Fully Washed',
    roastLevel: 3,
    recommendedBrew: 'AeroPress, Drip Coffee, or Cold Brew',
    badge: 'Seasonal Reserve'
  },
  {
    id: 'blend-horizon-glow',
    name: 'Horizon Glow',
    roast: 'Medium Roast',
    notes: 'Notes of Roasted Almond & Toffee',
    description: 'A gentle, everyday favorite combining sweetness with moderate nuttiness. Sourced ethically from the volcanic hillsides of Central America.',
    price: 25.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByjQt96gACHrCfC_HDCUmXeKrW3GcrEjDWA_HOi2foITfmxh-qsHGB_zwh2nWPWoOoYs_ZcJrbxpvau9PxtXfWWDGesR1y1DKit8G-ZqulzYJIXrqXngJHrxPpOvOPtyta8IvDRGwM6eosm1EEI4PuesQgm25DmqLBplPZTUfWy4Xa7PlB1Oc7U4UUh0hGwb0hci_00Q5qiATABANkbAaCThDWvCAj2s0MNnuCrY8y_ZpF39BU5HtwqMtdfxz_gyQN6nQiEtNSW-Ue',
    origin: 'Costa Rica Tarrazú',
    altitude: '1,400m - 1,600m',
    process: 'Honey Processed',
    roastLevel: 2.5,
    recommendedBrew: 'Hario V60 or Drip Machine',
    badge: 'Limited Edition'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote: "The Midnight Gather blend is the only coffee that truly makes me want to wake up earlier. It's more than a drink; it's a ritual that centers my day.",
    author: "Sarah Jenkins",
    role: "Local Member since 2019",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuASsoYMUt28oSLPaXnRy4i9PJOoL8K2GViSlZn2Z8DbuIIx3x8d9TR9uMiKW5ohkt6M5MuKXBAqKiLrdL9oCPhYkQdG7V9NVTm-cOaRhyFDn-zCXBib9zwiwkt8wHyVidprx9F0468rNdGCDzsbhecPgyDIDrdgvn2QbIwXYaM5z9gpiiBIFHKYV3uwd1H9IEiKNW_SUN4Mpu6bF0-abtcSqrqez7v5PW2PaZ2iXtCDZGVXVNKDVSXm86IvQwWL72LNlQYkwJFdwY0X"
  },
  {
    id: 2,
    quote: "Brew & Gather isn't just about coffee; it's a sanctuary. Their space at Artisan Alley is my favorite place in the city to work, read, and exist.",
    author: "Marcus Vance",
    role: "Writer & Creative Director",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNFJfsHc7G9J3g67htcnlZ9zz7tKzxG_7_dINeBhxf48sv6UKRGRhMpka0cbbg0weYKpc0lYBY-qwUwQO-vhq3pVctU4zfpZq4oQ_8xLJYo51YUGRQ68tFc_4sfLFJ_0wlz6G_wh-I4yGmltqgcIyfo731D0orjhVC7xDt5d_KBiWExqx452_pfpHRGkvWrS-bOhVj0AezUnkGxyvEWKKvyYYAk8e6QhkgNleEgTcFBHMgAgubieNaA6s31jecna3cYowTxqIU3D75"
  },
  {
    id: 3,
    quote: "Their Light Roast, Morning Mist, feels like an absolute celebration of citrus and floral jasmine. Truly spectacular craft in every roast.",
    author: "Dr. Elena Rostova",
    role: "Sensory Analyst & regular guest",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuASsoYMUt28oSLPaXnRy4i9PJOoL8K2GViSlZn2Z8DbuIIx3x8d9TR9uMiKW5ohkt6M5MuKXBAqKiLrdL9oCPhYkQdG7V9NVTm-cOaRhyFDn-zCXBib9zwiwkt8wHyVidprx9F0468rNdGCDzsbhecPgyDIDrdgvn2QbIwXYaM5z9gpiiBIFHKYV3uwd1H9IEiKNW_SUN4Mpu6bF0-abtcSqrqez7v5PW2PaZ2iXtCDZGVXVNKDVSXm86IvQwWL72LNlQYkwJFdwY0X"
  }
];

export const CAFE_DRINK_ITEMS: CafeMenuItem[] = [
  {
    name: 'Espresso Double Shot',
    price: '$4.50',
    description: 'Our signature Midnight Gather house blend. Intense sweetness, notes of roasted nuts & cocoa.',
    type: 'drink',
    badge: 'House Blend'
  },
  {
    name: 'Pour-Over (V60)',
    price: '$6.50',
    description: 'Meticulously crafted single-origin bean rotating weekly. Inquire for today\'s profile.',
    type: 'drink',
    badge: 'Artisanal'
  },
  {
    name: 'Flat White',
    price: '$5.50',
    description: 'Expertly steamed velvet microphone lather poured over our sweet ristretto espresso shot.',
    type: 'drink'
  },
  {
    name: 'Cascara Tonic',
    price: '$6.75',
    description: 'A sparkling, refreshing infusion of sun-dried organic coffee cherries with tonic and fresh lime.',
    type: 'drink',
    badge: 'Signature'
  },
  {
    name: 'Matcha Blossom Latte',
    price: '$6.25',
    description: 'Ceremonial-grade Japanese stone-ground green tea infused with light elderflower & oat milk.',
    type: 'drink'
  }
];

export const CAFE_PASTRY_ITEMS: CafeMenuItem[] = [
  {
    name: 'Traditional Butter Croissant',
    price: '$4.75',
    description: 'Flaky, masterfully laminated French butter pastry baked fresh here every single morning.',
    type: 'pastry',
    badge: 'Fresh Baked'
  },
  {
    name: 'Pistachio Cardamom Bun',
    price: '$5.50',
    description: 'Cozy, aromatic cardamom dough twisted with caramelized ground organic pistachios.',
    type: 'pastry',
    badge: 'Seasonal Special'
  },
  {
    name: 'Rich Dark Chocolate Muffin',
    price: '$4.50',
    description: 'Decadent crumb muffin loaded with Venezuelan 72% cocoa single-origin chocolate chunks.',
    type: 'pastry'
  },
  {
    name: 'Lemon Thyme Tart',
    price: '$5.25',
    description: 'A delicate organic pastry shell filled with zesty lemon curd under fresh garden thyme.',
    type: 'pastry'
  }
];

export const WORKSHOPS: Workshop[] = [
  {
    id: 'ws-pour-over',
    title: 'Precision Pour-Over Mastery',
    date: 'Saturday, June 20',
    time: '10:00 AM - 11:30 AM',
    price: 45,
    description: 'Unlock the secret to brewing a pure, complex cup at home. We will cover water chemistry, grind refinement, and the standard gravity spiral pour technique.',
    capacity: 6,
    bookedSpots: 4
  },
  {
    id: 'ws-latte-art',
    title: 'Intro to Microfoam & Latte Art',
    date: 'Sunday, June 21',
    time: '2:00 PM - 4:00 PM',
    price: 65,
    description: 'Work with our master baristas directly on La Marzocco steam controllers. Perfect your milk stretching and learn to design hearts, tulips, and rosettas.',
    capacity: 4,
    bookedSpots: 3
  },
  {
    id: 'ws-roasting-origin',
    title: 'Cupping & Green Beans Cupping Journey',
    date: 'Tuesday, June 23',
    time: '6:30 PM - 8:00 PM',
    price: 35,
    description: 'Train your sensory palette. Taste six distinct coffee varieties across global origins and learn about wet versus dry fermentation processing.',
    capacity: 10,
    bookedSpots: 9
  }
];

export const FAQS = [
  {
    question: "Do you ship your coffee beans internationally?",
    answer: "Yes, we ship our freshly roasted coffee beans worldwide! Orders are shipped within 24 hours of roasting to ensure they arrive at your doorstep in peak freshness. Normal delivery takes 3-7 business days."
  },
  {
    question: "How do I subscribe to regular roasted deliveries?",
    answer: "You can click 'Order Online' or choose a signature blend and check the 'Subscribe & Save' option in the product details to receive auto-deliveries weekly or monthly with an exclusive 15% discount."
  },
  {
    question: "Can I host private community events or meetings in your space?",
    answer: "Absolutely! Our physical spaces are designed as centers of community. We host writer clusters, private workshops, and small gatherings. Submit details via the Form on our Contact page, and we'll help orchestrate it."
  },
  {
    question: "Are all your green beans ethically sourced?",
    answer: "Yes. 100% of our beans are ethically sourced, prioritizing direct trade partnerships with estates and small grower collectives that empower farmers, provide fair wages, and practice sustainable soil conservation."
  }
];
