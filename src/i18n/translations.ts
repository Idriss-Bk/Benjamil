export type Lang = 'fr' | 'en'

export interface Dish {
  name: string
  desc: string
  price: number
  tag?: string
}

export interface MenuCategory {
  id: string
  label: string
  arabic: string
  dishes: Dish[]
}

const fr = {
  nav: {
    home: 'Accueil',
    about: 'Notre Histoire',
    menu: 'Menu',
    gallery: 'Galerie',
    contact: 'Contact',
    reserve: 'Réserver',
  },
  hero: {
    arabic: 'بن جميل',
    eyebrow: 'Restaurant Marocain · Marrakech',
    titleA: "L'art de la table",
    titleB: 'marocaine',
    subtitle:
      "Au cœur de la médina de Marrakech, Benjamil célèbre les recettes héritées de nos grand-mères, les épices du souk et l'hospitalité qui fait la légende du Maroc.",
    ctaMenu: 'Découvrir le menu',
    ctaReserve: 'Réserver une table',
    scroll: 'Faites défiler',
    badge: 'Depuis Marrakech, avec amour',
  },
  marquee: ['ضيافة', 'Hospitalité', 'طاجين', 'Tajine', 'كسكس', 'Couscous', 'أتاي', 'Thé à la menthe', 'بسطيلة', 'Pastilla', 'زعفران', 'Safran'],
  about: {
    eyebrow: 'Notre Histoire',
    arabic: 'حكايتنا',
    title: 'Une maison, une famille, une mémoire du goût',
    p1: "Benjamil est né d'une conviction simple : la cuisine marocaine est un patrimoine vivant. Chaque matin, nos chefs parcourent les souks de la médina pour choisir les légumes du jour, les herbes fraîches et les épices les plus parfumées.",
    p2: "Tajines mijotés lentement, couscous roulé à la main chaque vendredi, pastilla dorée au four traditionnel… Ici, rien n'est précipité. Le temps est notre premier ingrédient.",
    signature: '— La famille Benjamil',
    stats: [
      { value: 25, suffix: '+', label: "Années d'hospitalité" },
      { value: 40, suffix: '+', label: 'Recettes traditionnelles' },
      { value: 12, suffix: '', label: 'Épices du souk, chaque jour' },
      { value: 98, suffix: '%', label: 'Clients qui reviennent' },
    ],
  },
  signatures: {
    eyebrow: 'Les Signatures',
    arabic: 'أطباقنا',
    title: 'Les plats qui font notre réputation',
    items: [
      {
        img: 'images/tagine.jpg',
        name: 'Tajine d’agneau aux pruneaux',
        desc: 'Agneau fondant, pruneaux caramélisés, amandes grillées et cannelle. Le plat emblème de la maison.',
        price: 145,
      },
      {
        img: 'images/pastilla.jpg',
        name: 'Pastilla au poulet & amandes',
        desc: 'Feuilles de brick croustillantes, poulet fermier, amandes, cannelle et sucre glace.',
        price: 120,
      },
      {
        img: 'images/couscous.jpg',
        name: 'Couscous royal Benjamil',
        desc: 'Semoule fine roulée à la main, légumes du marché, agneau, poulet et bouillon parfumé au ras el hanout.',
        price: 160,
      },
    ],
    currency: 'MAD',
  },
  menu: {
    eyebrow: 'La Carte',
    arabic: 'القائمة',
    title: 'Un voyage à travers le Maroc',
    note: 'Prix en dirhams (MAD). Nos plats sont préparés à la commande — merci de nous signaler toute allergie.',
    categories: [
      {
        id: 'entrees',
        label: 'Entrées',
        arabic: 'مقبلات',
        dishes: [
          { name: 'Harira traditionnelle', desc: 'Soupe de tomates, lentilles, pois chiches et coriandre, servie avec dattes et chebakia', price: 55 },
          { name: 'Zaalouk d’aubergines', desc: 'Aubergines fumées, tomates, ail et cumin, pain maison grillé', price: 60 },
          { name: 'Briouates au fromage de chèvre', desc: 'Triangles croustillants, miel d’oranger et thym frais', price: 75, tag: 'Populaire' },
          { name: 'Salade marocaine', desc: 'Tomates, concombres, oignons doux, olives de Marrakech et huile d’argan', price: 50 },
          { name: 'Assortiment de salades cuites', desc: 'Taktouka, carottes à la chermoula, betteraves à l’orange', price: 70 },
        ],
      },
      {
        id: 'plats',
        label: 'Plats',
        arabic: 'أطباق رئيسية',
        dishes: [
          { name: 'Tajine d’agneau aux pruneaux', desc: 'Pruneaux, amandes grillées, sésame et cannelle', price: 145, tag: 'Signature' },
          { name: 'Tajine de poulet au citron confit', desc: 'Poulet fermier, olives violettes, citron confit et gingembre', price: 125 },
          { name: 'Tajine de bœuf aux légumes', desc: 'Bœuf mijoté, légumes du marché et épices douces', price: 135 },
          { name: 'Couscous royal Benjamil', desc: 'Agneau, poulet, merguez maison et légumes de saison', price: 160, tag: 'Signature' },
          { name: 'Pastilla au poulet & amandes', desc: 'Brick dorée, cannelle et sucre glace', price: 120 },
          { name: 'Tanjia marrakchia', desc: 'Bœuf confit lentement aux épices, spécialité de Marrakech (sur commande)', price: 155 },
          { name: 'Tajine végétarien', desc: 'Légumes du souk, pois chiches et safran de Taliouine', price: 95 },
        ],
      },
      {
        id: 'desserts',
        label: 'Desserts',
        arabic: 'حلويات',
        dishes: [
          { name: 'Pastilla au lait & fleurs d’oranger', desc: 'Feuilles croustillantes, crème légère à la fleur d’oranger', price: 65 },
          { name: 'Cornes de gazelle', desc: 'Pâte d’amandes à la fleur d’oranger, faites maison', price: 55 },
          { name: 'Oranges à la cannelle', desc: 'Oranges fraîches, cannelle et eau de fleur d’oranger', price: 45 },
          { name: 'Chebakia au miel', desc: 'Fleurs de sésame enrobées de miel, servies avec le thé', price: 40 },
        ],
      },
      {
        id: 'boissons',
        label: 'Boissons',
        arabic: 'مشروبات',
        dishes: [
          { name: 'Thé à la menthe traditionnel', desc: 'Versé de haut, comme il se doit', price: 30, tag: 'Incontournable' },
          { name: 'Jus d’orange frais', desc: 'Oranges pressées à la commande', price: 40 },
          { name: 'Jus d’avocat aux amandes', desc: 'Avocat, lait d’amande et miel', price: 55 },
          { name: 'Café épicé à la marocaine', desc: 'Café noir, cardamome et cannelle', price: 35 },
          { name: 'Eau minérale', desc: 'Plate ou pétillante, 75cl', price: 25 },
        ],
      },
    ] as MenuCategory[],
  },
  gallery: {
    eyebrow: 'Galerie',
    arabic: 'معرض',
    title: 'L’atmosphère Benjamil',
    captions: ['La salle aux lanternes', 'Le salon marocain', 'Le tajine, à table', 'Le rituel du thé'],
  },
  testimonials: {
    eyebrow: 'Ils nous aiment',
    title: 'Les mots de nos invités',
    items: [
      {
        quote: 'Le meilleur tajine de notre séjour à Marrakech. On sent la cuisine de famille, généreuse et précise. Le cadre, avec ses lanternes, est magnifique.',
        name: 'Claire M.',
        from: 'Paris, France',
      },
      {
        quote: 'A hidden gem in the medina. The pastilla was unforgettable and the mint tea ceremony at the end is pure theatre. Book ahead!',
        name: 'James W.',
        from: 'London, UK',
      },
      {
        quote: 'Service aux petits soins, couscous roulé à la main comme à la maison. Benjamil est devenu notre adresse à chaque passage à Marrakech.',
        name: 'Yasmine B.',
        from: 'Casablanca, Maroc',
      },
    ],
  },
  reservation: {
    eyebrow: 'Réservation',
    arabic: 'حجز',
    title: 'Réservez votre moment',
    subtitle: 'Déjeuner en terrasse ou dîner aux lanternes — dites-nous quand, nous nous occupons du reste.',
    name: 'Votre nom',
    phone: 'Téléphone / WhatsApp',
    date: 'Date',
    time: 'Heure',
    guests: 'Convives',
    guestsSuffix: 'personne(s)',
    notes: 'Demandes particulières (optionnel)',
    submit: 'Confirmer via WhatsApp',
    successTitle: 'Merci !',
    successText: 'Votre demande est prête. WhatsApp va s’ouvrir pour l’envoyer directement à notre équipe. Nous confirmons sous quelques minutes pendant les heures d’ouverture.',
    again: 'Nouvelle réservation',
    orCall: 'Ou appelez-nous directement',
  },
  contact: {
    eyebrow: 'Nous Trouver',
    arabic: 'العنوان',
    title: 'Au cœur de la médina',
    addressLabel: 'Adresse',
    address: 'Médina de Marrakech, Maroc',
    hoursLabel: 'Horaires',
    hours: 'Tous les jours · 12h00 – 23h00',
    phoneLabel: 'Téléphone',
    emailLabel: 'Email',
    directions: 'Itinéraire Google Maps',
  },
  footer: {
    tagline: 'Cuisine marocaine & hospitalité authentique, au cœur de Marrakech.',
    rights: 'Tous droits réservés.',
    madeWith: 'Fait avec amour à Marrakech',
  },
}

const en: typeof fr = {
  nav: {
    home: 'Home',
    about: 'Our Story',
    menu: 'Menu',
    gallery: 'Gallery',
    contact: 'Contact',
    reserve: 'Book a Table',
  },
  hero: {
    arabic: 'بن جميل',
    eyebrow: 'Moroccan Restaurant · Marrakech',
    titleA: 'The art of the',
    titleB: 'Moroccan table',
    subtitle:
      'In the heart of the Marrakech medina, Benjamil celebrates recipes inherited from our grandmothers, spices from the souk, and the hospitality Morocco is legendary for.',
    ctaMenu: 'Explore the menu',
    ctaReserve: 'Book a table',
    scroll: 'Scroll down',
    badge: 'From Marrakech, with love',
  },
  marquee: ['ضيافة', 'Hospitality', 'طاجين', 'Tajine', 'كسكس', 'Couscous', 'أتاي', 'Mint Tea', 'بسطيلة', 'Pastilla', 'زعفران', 'Saffron'],
  about: {
    eyebrow: 'Our Story',
    arabic: 'حكايتنا',
    title: 'One house, one family, a memory of taste',
    p1: 'Benjamil was born from a simple belief: Moroccan cuisine is a living heritage. Every morning, our chefs walk the medina souks to choose the day’s vegetables, fresh herbs and the most fragrant spices.',
    p2: 'Slow-simmered tajines, couscous hand-rolled every Friday, pastilla golden from the traditional oven… Here, nothing is rushed. Time is our first ingredient.',
    signature: '— The Benjamil family',
    stats: [
      { value: 25, suffix: '+', label: 'Years of hospitality' },
      { value: 40, suffix: '+', label: 'Traditional recipes' },
      { value: 12, suffix: '', label: 'Souk spices, every day' },
      { value: 98, suffix: '%', label: 'Guests who return' },
    ],
  },
  signatures: {
    eyebrow: 'Signatures',
    arabic: 'أطباقنا',
    title: 'The dishes behind our reputation',
    items: [
      {
        img: 'images/tagine.jpg',
        name: 'Lamb tajine with prunes',
        desc: 'Melt-in-the-mouth lamb, caramelised prunes, toasted almonds and cinnamon. The emblem of the house.',
        price: 145,
      },
      {
        img: 'images/pastilla.jpg',
        name: 'Chicken & almond pastilla',
        desc: 'Crisp brick pastry, free-range chicken, almonds, cinnamon and icing sugar.',
        price: 120,
      },
      {
        img: 'images/couscous.jpg',
        name: 'Benjamil royal couscous',
        desc: 'Fine hand-rolled semolina, market vegetables, lamb, chicken and ras el hanout broth.',
        price: 160,
      },
    ],
    currency: 'MAD',
  },
  menu: {
    eyebrow: 'The Menu',
    arabic: 'القائمة',
    title: 'A journey across Morocco',
    note: 'Prices in Moroccan dirhams (MAD). Dishes are prepared to order — please tell us about any allergies.',
    categories: [
      {
        id: 'entrees',
        label: 'Starters',
        arabic: 'مقبلات',
        dishes: [
          { name: 'Traditional harira', desc: 'Tomato soup, lentils, chickpeas and coriander, served with dates and chebakia', price: 55 },
          { name: 'Aubergine zaalouk', desc: 'Smoked aubergine, tomato, garlic and cumin, toasted house bread', price: 60 },
          { name: 'Goat cheese briouates', desc: 'Crisp triangles, orange-blossom honey and fresh thyme', price: 75, tag: 'Popular' },
          { name: 'Moroccan salad', desc: 'Tomato, cucumber, sweet onion, Marrakech olives and argan oil', price: 50 },
          { name: 'Cooked salad selection', desc: 'Taktouka, chermoula carrots, beetroot with orange', price: 70 },
        ],
      },
      {
        id: 'plats',
        label: 'Mains',
        arabic: 'أطباق رئيسية',
        dishes: [
          { name: 'Lamb tajine with prunes', desc: 'Prunes, toasted almonds, sesame and cinnamon', price: 145, tag: 'Signature' },
          { name: 'Chicken tajine, preserved lemon', desc: 'Free-range chicken, violet olives, preserved lemon and ginger', price: 125 },
          { name: 'Beef tajine with vegetables', desc: 'Slow-cooked beef, market vegetables and gentle spices', price: 135 },
          { name: 'Benjamil royal couscous', desc: 'Lamb, chicken, house merguez and seasonal vegetables', price: 160, tag: 'Signature' },
          { name: 'Chicken & almond pastilla', desc: 'Golden brick pastry, cinnamon and icing sugar', price: 120 },
          { name: 'Marrakchia tanjia', desc: 'Beef confit slowly with spices, a Marrakech speciality (to order)', price: 155 },
          { name: 'Vegetarian tajine', desc: 'Souk vegetables, chickpeas and Taliouine saffron', price: 95 },
        ],
      },
      {
        id: 'desserts',
        label: 'Desserts',
        arabic: 'حلويات',
        dishes: [
          { name: 'Milk & orange-blossom pastilla', desc: 'Crisp pastry layers, light orange-blossom cream', price: 65 },
          { name: 'Gazelle horns', desc: 'Almond paste with orange-blossom water, made in house', price: 55 },
          { name: 'Cinnamon oranges', desc: 'Fresh oranges, cinnamon and orange-blossom water', price: 45 },
          { name: 'Honey chebakia', desc: 'Sesame flowers coated in honey, served with tea', price: 40 },
        ],
      },
      {
        id: 'boissons',
        label: 'Drinks',
        arabic: 'مشروبات',
        dishes: [
          { name: 'Traditional mint tea', desc: 'Poured from a height, as it should be', price: 30, tag: 'Must try' },
          { name: 'Fresh orange juice', desc: 'Oranges squeezed to order', price: 40 },
          { name: 'Avocado & almond juice', desc: 'Avocado, almond milk and honey', price: 55 },
          { name: 'Moroccan spiced coffee', desc: 'Black coffee, cardamom and cinnamon', price: 35 },
          { name: 'Mineral water', desc: 'Still or sparkling, 75cl', price: 25 },
        ],
      },
    ] as MenuCategory[],
  },
  gallery: {
    eyebrow: 'Gallery',
    arabic: 'معرض',
    title: 'The Benjamil atmosphere',
    captions: ['The lantern room', 'The Moroccan salon', 'Tajine, at the table', 'The tea ritual'],
  },
  testimonials: {
    eyebrow: 'Guest Book',
    title: 'Words from our guests',
    items: [
      {
        quote: 'The best tajine of our stay in Marrakech. Generous, precise family cooking — and the lantern-lit room is simply beautiful.',
        name: 'Claire M.',
        from: 'Paris, France',
      },
      {
        quote: 'A hidden gem in the medina. The pastilla was unforgettable and the mint tea ceremony at the end is pure theatre. Book ahead!',
        name: 'James W.',
        from: 'London, UK',
      },
      {
        quote: 'Attentive service, couscous hand-rolled like at home. Benjamil has become our address on every trip to Marrakech.',
        name: 'Yasmine B.',
        from: 'Casablanca, Morocco',
      },
    ],
  },
  reservation: {
    eyebrow: 'Reservation',
    arabic: 'حجز',
    title: 'Book your moment',
    subtitle: 'Lunch on the terrace or dinner by lantern light — tell us when, we will take care of the rest.',
    name: 'Your name',
    phone: 'Phone / WhatsApp',
    date: 'Date',
    time: 'Time',
    guests: 'Guests',
    guestsSuffix: 'guest(s)',
    notes: 'Special requests (optional)',
    submit: 'Confirm via WhatsApp',
    successTitle: 'Thank you!',
    successText: 'Your request is ready. WhatsApp will open so you can send it straight to our team. We confirm within minutes during opening hours.',
    again: 'New reservation',
    orCall: 'Or call us directly',
  },
  contact: {
    eyebrow: 'Find Us',
    arabic: 'العنوان',
    title: 'In the heart of the medina',
    addressLabel: 'Address',
    address: 'Medina of Marrakech, Morocco',
    hoursLabel: 'Opening hours',
    hours: 'Every day · 12:00 PM – 11:00 PM',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    directions: 'Google Maps directions',
  },
  footer: {
    tagline: 'Moroccan cuisine & authentic hospitality, in the heart of Marrakech.',
    rights: 'All rights reserved.',
    madeWith: 'Made with love in Marrakech',
  },
}

export const translations: Record<Lang, typeof fr> = { fr, en }
export type Content = typeof fr

// ⚠️ PLACEHOLDER CONTACT DETAILS — replace with the client's real info
export const CONTACT = {
  phoneDisplay: '+212 6 00 00 00 00',
  phoneHref: 'tel:+212600000000',
  whatsapp: '212600000000',
  email: 'reservation@benjamil.ma',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=restaurant+medina+Marrakech',
}
