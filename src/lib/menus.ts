export interface MenuPhoto {
  src: string;
  alt: string;
  credit: string;
  sourceUrl: string;
}

export interface MenuCountryEntry {
  code: string;
  country: string;
  available: boolean;
  itemName: string;
  notes: string;
  sourceLabel: string;
  sourceUrl: string;
  photo?: MenuPhoto;
}

export interface MenuComparison {
  id: string;
  brandSlug: string;
  brand: string;
  title: string;
  summary: string;
  entries: MenuCountryEntry[];
}

export const menuComparisons: MenuComparison[] = [
  {
    id: 'mcdonalds-signature',
    brandSlug: 'mcdonalds',
    brand: "McDonald's",
    title: 'Signature burgers by country',
    summary: 'The US menu leads with the Big Mac. India lists the McAloo Tikki. Japan lists the Teriyaki McBurger.',
    entries: [
      {
        code: 'US',
        country: 'United States',
        available: true,
        itemName: 'Big Mac',
        notes: 'Listed on the official US full menu under Featured Favorites and Burgers.',
        sourceLabel: "McDonald's US menu",
        sourceUrl: 'https://www.mcdonalds.com/us/en-us/full-menu.html',
        photo: {
          src: '/menus/big-mac.jpg',
          alt: "A McDonald's Big Mac hamburger purchased in the United States",
          credit: 'Evan-Amos / Wikimedia Commons, CC0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Big_Mac_hamburger.jpg',
        },
      },
      {
        code: 'IN',
        country: 'India',
        available: true,
        itemName: 'McAloo Tikki Burger',
        notes: 'Official India site describes a potato-and-pea patty with tomato mayo, onion, and tomato. No beef Big Mac equivalent is listed as the local signature.',
        sourceLabel: "McDonald's India",
        sourceUrl: 'https://mcdindia.com/',
        photo: {
          src: '/menus/mcaloo-tikki.jpg',
          alt: 'McAloo Tikki burger photographed in India',
          credit: 'Ian Brown / Wikimedia Commons, CC BY 2.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:McAloo_Tikki.jpg',
        },
      },
      {
        code: 'JP',
        country: 'Japan',
        available: true,
        itemName: 'Teriyaki McBurger',
        notes: 'Official Japan menu lists the Teriyaki McBurger as a regular item. The photo is a 2007 McDonald\'s Japan MEGA Teriyaki, a related teriyaki burger, not a current plated Teriyaki McBurger.',
        sourceLabel: "McDonald's Japan",
        sourceUrl: 'https://www.mcdonalds.co.jp/en/products/1070/',
        photo: {
          src: '/menus/teriyaki.jpg',
          alt: "McDonald's Japan MEGA Teriyaki burger photographed in 2007",
          credit: 'Kici / Wikimedia Commons, CC BY-SA 2.1 JP',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:McDonald%27s_MEGA_Teriyaki_2007.jpg',
        },
      },
    ],
  },
  {
    id: 'taco-bell-signatures',
    brandSlug: 'taco-bell',
    brand: 'Taco Bell',
    title: 'Crunchwrap and crunchy tacos',
    summary: 'The US and UK both sell the Crunchwrap Supreme. India lists vegetarian crunchy tacos built around pinto beans.',
    entries: [
      {
        code: 'US',
        country: 'United States',
        available: true,
        itemName: 'Crunchwrap Supreme',
        notes: 'Official US page: seasoned beef, nacho cheese sauce, tostada shell, lettuce, tomatoes, and reduced-fat sour cream in a grilled flour tortilla.',
        sourceLabel: 'Taco Bell US',
        sourceUrl: 'https://www.tacobell.com/food/specialties/crunchwrap-supreme',
        photo: {
          src: '/menus/crunchwrap-supreme.jpg',
          alt: 'Crunchwrap Supreme meal photographed at a Taco Bell in Helsinki',
          credit: 'JIP / Wikimedia Commons, CC BY-SA 4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Taco_Bell_Crunchwrap_Supreme.jpg',
        },
      },
      {
        code: 'GB',
        country: 'United Kingdom',
        available: true,
        itemName: 'Crunchwrap Supreme',
        notes: 'Official UK page lists seasoned beef, grilled chicken, or black beans, with nacho cheese sauce, lettuce, tomatoes, and sour cream.',
        sourceLabel: 'Taco Bell UK',
        sourceUrl: 'https://www.tacobell.co.uk/products/crunchwrap-supreme/',
        photo: {
          src: '/menus/crunchwrap-supreme.jpg',
          alt: 'Crunchwrap Supreme meal photographed at a Taco Bell in Helsinki',
          credit: 'JIP / Wikimedia Commons, CC BY-SA 4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Taco_Bell_Crunchwrap_Supreme.jpg',
        },
      },
      {
        code: 'IN',
        country: 'India',
        available: true,
        itemName: 'Crunchy Taco Wheat Pinto Bean',
        notes: 'Official India menu lists Crunchy Taco Wheat Pinto Bean as a vegetarian taco. Nutrition notes describe pinto bean filling with spicy ranch sauce. The photo is a crunchy chicken taco from Ahmedabad, not the pinto-bean taco.',
        sourceLabel: 'Taco Bell India',
        sourceUrl: 'https://www.tacobell.co.in/tacos-and-chlupa.html',
        photo: {
          src: '/menus/india-crunchy-taco.jpg',
          alt: 'Crunchy chicken taco photographed at Taco Bell in Ahmedabad, India',
          credit: 'AakritiGupta2 / Wikimedia Commons, CC BY-SA 4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Crunchy_Chicken_Taco-TacoBell-Ahmedabad-Gujarat-WA0061.jpg',
        },
      },
    ],
  },
  {
    id: 'kfc-chicken',
    brandSlug: 'kfc',
    brand: 'KFC',
    title: 'Original Recipe and local signatures',
    summary: 'The US menu still sells Original Recipe chicken. India lists a Veg Zinger. Japan runs a seasonal Christmas menu built around Original Recipe barrels.',
    entries: [
      {
        code: 'US',
        country: 'United States',
        available: true,
        itemName: 'Original Recipe chicken',
        notes: 'Official US pages list Original Recipe or Extra Crispy chicken pieces and buckets.',
        sourceLabel: 'KFC US',
        sourceUrl: 'https://www.kfc.com/menu/fried-chicken/a-la-carte-breast',
        photo: {
          src: '/menus/kfc-chicken.jpg',
          alt: 'Fried chicken breasts described as original KFC recipe, photographed in Fresno, California',
          credit: 'NeoBatfreak / Wikimedia Commons, CC BY-SA 4.0',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fried_Chicken_Breasts_(original_KFC_recipe).jpg',
        },
      },
      {
        code: 'IN',
        country: 'India',
        available: true,
        itemName: 'Veg Zinger Burger',
        notes: 'Official India veg menu lists the Veg Zinger Burger with a veg patty. No verified photo of that specific burger was available, so the image slot stays empty.',
        sourceLabel: 'KFC India veg menu',
        sourceUrl: 'https://online.kfc.co.in/menu/veg',
      },
      {
        code: 'JP',
        country: 'Japan',
        available: true,
        itemName: 'Christmas Party Barrel Original',
        notes: 'KFC Japan published a 2026 Christmas menu with Party Barrel Original: Original Recipe chicken plus seasonal sides. No verified photo of that barrel was available.',
        sourceLabel: 'KFC Japan news release',
        sourceUrl: 'https://japan.kfc.co.jp/news_release/8191',
      },
    ],
  },
];

export function getMenuComparisons(brandSlug?: string) {
  if (!brandSlug) return menuComparisons;
  return menuComparisons.filter((item) => item.brandSlug === brandSlug);
}
