import { GalleryPhoto, MenuCategory, SignatureDrink } from '../types';

export const BUSINESS_INFO = {
  name: 'Shukery Coffee & Matcha',
  shortName: 'SHUKERY',
  address: "18 Avenue de l'Opéra",
  postalCity: '75001 Paris, France',
  fullAddress: "18 Avenue de l'Opéra, 75001 Paris, France",
  phoneDisplay: '+33 1 53 40 83 64',
  phoneHref: 'tel:+33153408364',
  rating: '4.8',
  reviewCount: '1 483',
  reviewCountEn: '1,483',
  priceRange: '€1–10',
  instagramUrl: 'https://www.instagram.com/shukerycoffee/',
  instagramHandle: '@shukerycoffee',
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shukery+Coffee+Matcha+18+Avenue+de+l%27Opera+Paris",
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Shukery+Coffee+Matcha+18+Avenue+de+l%27Opera+75001+Paris&output=embed',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'CAFE',
    label: 'CAFÉ',
    badge: {
      fr: 'HOT / ICED',
      en: 'HOT / ICED',
    },
    subtitle: {
      fr: 'Grains de spécialité extraits sur notre La Marzocco jaune.',
      en: 'Specialty beans pulled fresh on our signature yellow La Marzocco.',
    },
    items: [
      { id: 'espresso', name: 'Espresso', price: 3.0 },
      { id: 'espresso-allonge', name: 'Espresso allongé', price: 3.5 },
      { id: 'espresso-macchiato', name: 'Espresso macchiato', price: 3.5 },
      { id: 'cafe-filtre', name: 'Café filtre', price: 4.0 },
      { id: 'cortado', name: 'Cortado', price: 4.0 },
      { id: 'latte', name: 'Latte', price: 5.5 },
      { id: 'cappuccino', name: 'Cappuccino', price: 5.5 },
      { id: 'flat-white', name: 'Flat white', price: 6.0 },
      { id: 'mochaccino', name: 'Mochaccino', price: 6.0 },
    ],
  },
  {
    id: 'MATCHA',
    label: 'MATCHA',
    badge: {
      fr: 'SIGNATURE',
      en: 'SIGNATURE',
    },
    subtitle: {
      fr: 'Matcha cérémoniel fouetté à la commande, chaud ou glacé.',
      en: 'Ceremonial-grade matcha whisked to order, served hot or iced.',
    },
    items: [
      { id: 'matcha-hot', name: 'Matcha latte (hot)', price: 6.0 },
      { id: 'matcha-iced', name: 'Matcha latte (iced)', price: 6.5 },
      { id: 'matcha-fraise', name: 'Matcha latte fraise', price: 6.8 },
      { id: 'matcha-mangue', name: 'Matcha latte mangue', price: 6.8 },
    ],
  },
  {
    id: 'FRUITE',
    label: 'FRUITÉ',
    subtitle: {
      fr: 'Créations pétillantes et fruitées pour les journées parisiennes.',
      en: 'Bright, refreshing fruit lemonades made for sunny Paris strolls.',
    },
    items: [
      { id: 'lemonade-fraise', name: 'Lemon-Ade fraise', price: 5.5 },
      { id: 'lemonade-mangue', name: 'Lemon-Ade mangue', price: 5.5 },
    ],
  },
  {
    id: 'AUTRES',
    label: 'AUTRES',
    subtitle: {
      fr: 'Douceurs réconfortantes et jus frais pressés.',
      en: 'Comforting café classics and fresh-pressed juice.',
    },
    items: [
      { id: 'chocolat-chaud', name: 'Chocolat chaud', price: 5.5 },
      { id: 'chai-latte', name: 'Chai latte', price: 6.0 },
      { id: 'jus-orange', name: "Jus d'orange", price: 6.0 },
    ],
  },
  {
    id: 'SALE',
    label: 'SALÉ',
    subtitle: {
      fr: 'Sandos généreux préparés chaque matin sur pain moelleux.',
      en: 'Generous Japanese-style milk bread sandos prepared fresh daily.',
    },
    footerNote: {
      fr: 'Menu déjeuner à partir de 15€',
      en: 'Lunch menu available from €15',
    },
    items: [
      { id: 'sando-tamago', name: 'Sando oeuf tamago', price: 10.0 },
      { id: 'sando-saumon', name: 'Sando saumon', price: 12.0 },
      { id: 'sando-thon', name: 'Sando thon', price: 12.0 },
      { id: 'sando-poulet', name: 'Sando poulet', price: 13.0 },
    ],
  },
  {
    id: 'DESSERTS',
    label: 'DESSERTS',
    subtitle: {
      fr: 'Cookies fourrés, cakes maison et cinnamon rolls sortis du four.',
      en: 'Filled cookies, homemade loaf cakes, and warm cinnamon rolls.',
    },
    footerNote: {
      fr: '*Options vegan disponibles',
      en: '*Vegan options available',
    },
    items: [
      { id: 'barre-cereales', name: 'Barre de céréales', price: 3.5 },
      { id: 'fondant-chocolat', name: 'Fondant chocolat', price: 3.5 },
      { id: 'cake-citron', name: 'Cake citron', price: 4.0 },
      { id: 'cake-carotte', name: 'Cake carotte', price: 4.0 },
      { id: 'cake-banane', name: 'Cake banane', price: 4.0 },
      { id: 'cookie-noir-sel', name: 'Cookie chocolat noir fleur de sel', price: 4.0, vegan: true },
      { id: 'cookie-blanc-macadamia', name: 'Cookie blanc et macadamia', price: 4.0 },
      { id: 'cookie-nocciolata', name: 'Cookie fourré nocciolata', price: 5.0, vegan: true },
      { id: 'cookie-speculoos', name: 'Cookie fourré speculoos', price: 5.0, vegan: true },
      { id: 'cinnamon-roll', name: 'Cinnamon roll', price: 5.0 },
    ],
  },
];

export const SIGNATURE_DRINKS: SignatureDrink[] = [
  {
    id: 'iced-matcha-latte',
    name: {
      fr: 'Iced Matcha Latte',
      en: 'Iced Matcha Latte',
    },
    tag: {
      fr: 'BEST-SELLER',
      en: 'BESTSELLER',
    },
    description: {
      fr: 'Matcha cérémoniel fouetté à la main, versé sur glace et lait velouté au choix.',
      en: 'Hand-whisked ceremonial matcha poured over crystal ice and silky milk.',
    },
    price: 6.5,
    image: '/images/drinks/iced-matcha-latte.webp',
    accent: 'matcha',
  },
  {
    id: 'strawberry-matcha',
    name: {
      fr: 'Matcha Fraise',
      en: 'Strawberry Matcha',
    },
    tag: {
      fr: 'FRUITÉ & MATCHA',
      en: 'HOUSE FAVOURITE',
    },
    description: {
      fr: 'Purée de fraise fraîche, lait onctueux et matcha vert vibrant en trois strates.',
      en: 'Fresh crushed strawberry puree, chilled milk, and vibrant ceremonial matcha.',
    },
    price: 6.8,
    image: '/images/drinks/strawberry-matcha.webp',
    accent: 'strawberry',
  },
  {
    id: 'mango-matcha',
    name: {
      fr: 'Matcha Mangue',
      en: 'Mango Matcha',
    },
    tag: {
      fr: 'SOLAIRE',
      en: 'SUNNY PICK',
    },
    description: {
      fr: 'Mangue dorée et onctueuse mariée à la fraîcheur végétale de notre matcha.',
      en: 'Velvety golden mango puree balanced by crisp ceremonial-grade matcha.',
    },
    price: 6.8,
    image: '/images/drinks/mango-matcha.webp',
    accent: 'mango',
  },
  {
    id: 'classic-cappuccino',
    name: {
      fr: 'Cappuccino Classique',
      en: 'Classic Cappuccino',
    },
    tag: {
      fr: 'SPÉCIALITÉ',
      en: 'ESPRESSO BAR',
    },
    description: {
      fr: 'Double espresso équilibré et micromousse soyeuse servi dans nos tasses jaunes.',
      en: 'Balanced specialty espresso crowned with silky microfoam in our yellow cups.',
    },
    price: 5.5,
    image: '/images/drinks/classic-cappuccino.webp',
    accent: 'espresso',
  },
  {
    id: 'flat-white',
    name: {
      fr: 'Flat White',
      en: 'Flat White',
    },
    tag: {
      fr: 'INTENSE',
      en: 'BARISTA PICK',
    },
    description: {
      fr: 'Extraction courte et riche, texture micro-émulsionnée fine aux notes caramel.',
      en: 'Rich double ristretto folded into velvety milk with delicate latte art.',
    },
    price: 6.0,
    image: '/images/drinks/flat-white.webp',
    accent: 'espresso',
  },
  {
    id: 'iced-coffee',
    name: {
      fr: 'Café Glacé',
      en: 'Iced Coffee',
    },
    tag: {
      fr: 'HOT / ICED',
      en: 'HOT / ICED',
    },
    description: {
      fr: 'Nos classiques espresso ou latte préparés sur glace à la demande au comptoir.',
      en: 'Your favourite espresso and milk classics brewed fresh over ice to order.',
    },
    price: null,
    priceLabel: {
      fr: 'Voir carte Café',
      en: 'On Café menu',
    },
    image: '/images/drinks/iced-coffee.webp',
    accent: 'espresso',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'storefront',
    src: '/images/cafe/storefront.webp',
    alt: {
      fr: "Façade jaune Shukery Coffee & Matcha au 18 Avenue de l'Opéra à Paris",
      en: "Shukery Coffee & Matcha yellow storefront at 18 Avenue de l'Opéra in Paris",
    },
    caption: {
      fr: "Notre façade jaune emblématique au 18 Avenue de l'Opéra.",
      en: "Our iconic sunlit yellow facade at 18 Avenue de l'Opéra.",
    },
    tag: {
      fr: 'DEVANTURE',
      en: 'STOREFRONT',
    },
    spanClass: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'branded-cup',
    src: '/images/cafe/branded-cup.webp',
    alt: {
      fr: 'Gobelet jaune signature Shukery Coffee devant le comptoir',
      en: 'Signature yellow Shukery Coffee takeaway cup in front of the bar',
    },
    caption: {
      fr: 'Le gobelet jaune signature prêt à emporter dans Paris.',
      en: 'The signature mustard-yellow takeaway cup ready for a Paris walk.',
    },
    tag: {
      fr: 'À EMPORTER',
      en: 'TAKEAWAY CUP',
    },
    spanClass: 'md:col-span-5 md:row-span-1',
  },
  {
    id: 'espresso-machine',
    src: '/images/cafe/espresso-machine.webp',
    alt: {
      fr: 'Machine espresso La Marzocco jaune et tasses céramique au bar',
      en: 'Yellow La Marzocco espresso machine and yellow ceramic cups behind the bar',
    },
    caption: {
      fr: 'Notre La Marzocco jaune sur mesure et nos tasses assorties.',
      en: 'Custom yellow La Marzocco espresso machine and matching ceramic cups.',
    },
    tag: {
      fr: 'MACHINE ESPRESSO',
      en: 'LA MARZOCCO',
    },
    spanClass: 'md:col-span-5 md:row-span-1',
  },
  {
    id: 'counter-interior',
    src: '/images/cafe/counter-interior.webp',
    alt: {
      fr: 'Comptoir intérieur cannelé blanc et vitrine à pâtisseries',
      en: 'Fluted white interior coffee counter and pastry display',
    },
    caption: {
      fr: 'Comptoir épuré, vitrine de cookies et accueil chaleureux.',
      en: 'Clean fluted counter, fresh pastry case, and welcoming team.',
    },
    tag: {
      fr: 'LE COMPTOIR',
      en: 'INTERIOR COUNTER',
    },
    spanClass: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'terrace-window',
    src: '/images/cafe/terrace-window.webp',
    alt: {
      fr: 'Terrasse extérieure avec chaises jaunes et néons Coffee & Matcha',
      en: 'Outdoor terrace with yellow chairs and Coffee & Matcha neon window signs',
    },
    caption: {
      fr: 'Terrasse parisienne avec néons Coffee & Matcha en vitrine.',
      en: 'Parisian terrace seating beneath our Coffee & Matcha neon signs.',
    },
    tag: {
      fr: 'TERRASSE',
      en: 'OUTDOOR SEATING',
    },
    spanClass: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'interior-view',
    src: '/images/cafe/interior-view.webp',
    alt: {
      fr: "Vue depuis l'intérieur sur l'Avenue de l'Opéra et les immeubles haussmanniens",
      en: "Interior view looking out onto Avenue de l'Opéra Haussmann architecture",
    },
    caption: {
      fr: "Lumière parisienne donnant directement sur l'Avenue de l'Opéra.",
      en: "Daylight pouring in directly from Avenue de l'Opéra.",
    },
    tag: {
      fr: 'OPÉRA PARIS',
      en: 'PARIS VIEW',
    },
    spanClass: 'md:col-span-4 md:row-span-1',
  },
];

export const COPY = {
  fr: {
    nav: {
      home: 'Accueil',
      story: 'Notre Histoire',
      menu: 'La Carte',
      gallery: 'Galerie',
      contact: 'Contact',
      cta: 'DÉCOUVRIR LA CARTE',
    },
    hero: {
      eyebrow: "18 Avenue de l'Opéra · Paris 75001",
      ratingBadge: '4.8 / 5 · 1 483 avis Google',
      headlineLine1: 'VOTRE DOSE QUOTIDIENNE',
      headlineLine2: 'DE BONNES ONDES.',
      subtitleQuote: 'Your daily dose of good vibes.',
      description:
        "Café de spécialité, matcha vibrant et douceurs fraîchement préparées. Un petit moment de bonheur au cœur de Paris.",
      ctaPrimary: 'EXPLORER LA CARTE',
      ctaSecondary: 'NOUS TROUVER À PARIS',
      hoursLabel: 'Ouvert aujourd’hui',
      hoursValue: 'Lun–Ven 07:30–21:00 · Sam–Dim 10:00–21:00',
      cupCaption: 'Café de spécialité & Matcha',
      storefrontCaption: "Avenue de l'Opéra, Paris 1er",
    },
    story: {
      eyebrow: 'NOTRE HISTOIRE',
      heading: 'BIEN PLUS QU’UN SIMPLE CAFÉ.',
      description:
        "Chez Shukery, chaque tasse mérite une attention particulière. Du café de spécialité extrait avec précision aux créations au matcha vibrant, découvrez votre nouveau repaire favori au cœur de Paris.",
      highlights: [
        {
          num: '01',
          title: 'Café de Spécialité',
          text: 'Grains torréfiés avec soin et extraits sur notre La Marzocco jaune signature.',
        },
        {
          num: '02',
          title: 'Instants Matcha',
          text: 'Matcha cérémoniel fouetté à la main, nature, glacé, fraise ou mangue.',
        },
        {
          num: '03',
          title: 'Douceurs Maison',
          text: 'Cookies fourrés, cinnamon rolls, cakes du jour et sandos frais chaque matin.',
        },
      ],
      photoBadge: 'BARISTA & LA MARZOCCO',
    },
    drinks: {
      eyebrow: 'BOISSONS SIGNATURES',
      heading: 'DE BELLES CHOSES INFUSENT.',
      subtitle:
        'Nos créations les plus demandées au comptoir, préparées à la minute avec des ingrédients soigneusement sélectionnés.',
      viewAllMenu: 'Voir toute la carte',
    },
    menu: {
      eyebrow: 'LA CARTE DU COMPTOIR',
      heading: 'NOTRE CARTE.',
      subtitle:
        'Des classiques espresso aux matcha fruités, sandos du midi et pâtisseries gourmandes.',
      personalisationTitle: 'PERSONNALISATION',
      personalisationText: 'Lait alternatif / Extra shot / Sirop',
      personalisationPrice: '+€0.50',
      disclaimer:
        'La disponibilité des produits et les tarifs peuvent évoluer selon la saison et les fournées du jour.',
      veganLegend: '* Options vegan disponibles',
    },
    gallery: {
      eyebrow: 'EXPÉRIENCE SHUKERY',
      heading: 'UN PETIT COIN DE PARIS.',
      subtitle:
        'Un aperçu authentique de notre adresse parisienne : façade solaire, machine espresso jaune, gobelets signature et terrasse sur l’Avenue de l’Opéra.',
      zoomHint: 'Agrandir',
    },
    location: {
      eyebrow: 'NOUS RENDRE VISITE',
      heading: 'NOUS TROUVER À PARIS.',
      description:
        "En plein cœur du 1er arrondissement, à deux pas de l’Opéra Garnier et du Palais-Royal. Passez prendre votre pause café ou matcha du jour.",
      addressLabel: 'Adresse',
      phoneLabel: 'Téléphone',
      hoursLabel: 'Horaires d’ouverture',
      weekdays: 'Lundi – Vendredi',
      weekdaysHours: '07:30 – 21:00',
      weekends: 'Samedi – Dimanche',
      weekendsHours: '10:00 – 21:00',
      directionsBtn: 'ITINÉRAIRE GOOGLE MAPS',
      callBtn: 'NOUS APPELER',
      priceLabel: 'Budget moyen · €1–10 / pers.',
    },
    instagram: {
      eyebrow: 'COMMUNAUTÉ',
      heading: 'SUIVEZ NOS INSTANTS CAFÉ.',
      description:
        'Rendez-vous café, pauses matcha et vie de quartier avenue de l’Opéra.',
      button: 'SUIVRE @SHUKERYCOFFEE',
      note: 'Sélection visuelle de l’univers Shukery à Paris',
    },
    footer: {
      tagline: 'GOOD COFFEE. GOOD MATCHA. GOOD DAYS.',
      description:
        "Café de spécialité, matcha cérémoniel, sandos et pâtisseries maison au 18 Avenue de l'Opéra, Paris.",
      navTitle: 'Navigation',
      visitTitle: 'Adresse & Horaires',
      followTitle: 'Réseaux',
      rights: 'Tous droits réservés.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      story: 'Our Story',
      menu: 'Menu',
      gallery: 'Gallery',
      contact: 'Contact',
      cta: 'DISCOVER OUR MENU',
    },
    hero: {
      eyebrow: "18 Avenue de l'Opéra · Paris 75001",
      ratingBadge: '4.8 / 5 · 1,483 Google reviews',
      headlineLine1: 'YOUR DAILY DOSE',
      headlineLine2: 'OF GOOD VIBES.',
      subtitleQuote: 'Un rayon de soleil au cœur de Paris.',
      description:
        'Specialty coffee, vibrant matcha and freshly baked treats. A little moment of happiness in the heart of Paris.',
      ctaPrimary: 'EXPLORE OUR MENU',
      ctaSecondary: 'FIND US IN PARIS',
      hoursLabel: 'Open daily',
      hoursValue: 'Mon–Fri 07:30–21:00 · Sat–Sun 10:00–21:00',
      cupCaption: 'Specialty Coffee & Matcha',
      storefrontCaption: "Avenue de l'Opéra, Paris 1st",
    },
    story: {
      eyebrow: 'OUR STORY',
      heading: 'MORE THAN JUST COFFEE.',
      description:
        'At Shukery, we believe every cup deserves a little extra love. From carefully crafted specialty coffee to vibrant matcha creations, discover your new favourite spot in Paris.',
      highlights: [
        {
          num: '01',
          title: 'Specialty Coffee',
          text: 'Carefully sourced specialty beans pulled on our signature yellow La Marzocco.',
        },
        {
          num: '02',
          title: 'Matcha Moments',
          text: 'Ceremonial matcha whisked fresh to order—hot, iced, strawberry, or mango.',
        },
        {
          num: '03',
          title: 'Freshly Baked Happiness',
          text: 'Filled cookies, cinnamon rolls, loaf cakes, and fresh sandos made daily.',
        },
      ],
      photoBadge: 'BARISTA & LA MARZOCCO',
    },
    drinks: {
      eyebrow: 'SIGNATURE DRINKS',
      heading: 'GOOD THINGS ARE BREWING.',
      subtitle:
        'Our most-loved pours at the bar, crafted fresh to order from specialty espresso and ceremonial matcha.',
      viewAllMenu: 'Explore full menu',
    },
    menu: {
      eyebrow: 'AT THE COUNTER',
      heading: 'OUR MENU.',
      subtitle:
        'From crisp espresso classics to fruit-layered matcha, Japanese-style sandos, and freshly baked treats.',
      personalisationTitle: 'CUSTOMISE YOUR DRINK',
      personalisationText: 'Alternative milk / extra shot / syrup',
      personalisationPrice: '+€0.50',
      disclaimer:
        'Menu availability and prices may change depending on daily batches and seasonal selections.',
      veganLegend: '* Vegan options available',
    },
    gallery: {
      eyebrow: 'THE SHUKERY EXPERIENCE',
      heading: 'A LITTLE CORNER OF PARIS.',
      subtitle:
        "Real moments from our Avenue de l'Opéra café—sunlit yellow storefront, custom La Marzocco bar, signature cups, and Parisian terrace.",
      zoomHint: 'Expand',
    },
    location: {
      eyebrow: 'VISIT US',
      heading: 'FIND YOUR WAY TO US.',
      description:
        "Right in the heart of Paris, just moments away from the city's iconic streets. Stop by for your daily coffee or matcha break.",
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      hoursLabel: 'Opening Hours',
      weekdays: 'Monday–Friday',
      weekdaysHours: '07:30–21:00',
      weekends: 'Saturday–Sunday',
      weekendsHours: '10:00–21:00',
      directionsBtn: 'GET DIRECTIONS',
      callBtn: 'CALL US',
      priceLabel: 'Average spend · €1–10 / person',
    },
    instagram: {
      eyebrow: 'COMMUNITY',
      heading: 'FOLLOW THE GOOD STUFF.',
      description: 'Coffee dates, matcha moments and everything in between.',
      button: 'FOLLOW @SHUKERYCOFFEE',
      note: 'Visual highlights from our Avenue de l’Opéra café',
    },
    footer: {
      tagline: 'GOOD COFFEE. GOOD MATCHA. GOOD DAYS.',
      description:
        "Specialty coffee, ceremonial matcha, fresh sandos and pastries at 18 Avenue de l'Opéra, Paris.",
      navTitle: 'Navigation',
      visitTitle: 'Visit & Hours',
      followTitle: 'Social',
      rights: 'All rights reserved.',
    },
  },
} as const;
