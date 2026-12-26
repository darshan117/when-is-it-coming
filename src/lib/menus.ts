export interface MenuPhoto {
  src: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  note?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  kind: 'signature' | 'exclusive' | 'local-twist' | 'seasonal';
  notes: string;
  sourceLabel: string;
  sourceUrl: string;
  photo?: MenuPhoto;
  photoNote?: string;
}

export interface MenuAbsence {
  name: string;
  notes: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface MenuDietaryCallout {
  label: string;
  notes: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface MenuMarket {
  code: string;
  country: string;
  items: MenuItem[];
  missing: MenuAbsence[];
  dietary?: MenuDietaryCallout[];
}

export interface MenuDuel {
  left: string;
  right: string;
  tease: string;
}

export interface MenuBrandGuide {
  slug: string;
  name: string;
  hook: string;
  logo: string;
  color: string;
  markets: MenuMarket[];
  duels: MenuDuel[];
}

const US_MCD_MENU = {
  sourceLabel: "McDonald's US full menu",
  sourceUrl: 'https://www.mcdonalds.com/us/en-us/full-menu.html',
};

export const menuBrands: MenuBrandGuide[] = [
  {
    slug: 'mcdonalds',
    name: "McDonald's",
    hook: "The same golden arches do not mean the same order. India lists potato-tikki and chicken Maharaja Macs. Canada lists poutine. Japan lists a Teriyaki McBurger.",
    logo: '/logos/mcdonalds.svg',
    color: '#DA291C',
    markets: [
      {
        code: 'US',
        country: 'United States',
        items: [
          {
            id: 'us-big-mac',
            name: 'Big Mac',
            kind: 'signature',
            notes: 'Official US full menu lists the Big Mac under Featured Favorites and Burgers: two beef patties, Big Mac sauce, lettuce, cheese, pickles, onions, and a three-tier sesame bun.',
            sourceLabel: "McDonald's US Big Mac",
            sourceUrl: 'https://www.mcdonalds.com/us/en-us/product/big-mac.html',
            photo: {
              src: '/menus/big-mac.jpg',
              alt: "A McDonald's Big Mac hamburger purchased in the United States",
              credit: 'Evan-Amos / Wikimedia Commons, CC0',
              sourceUrl: 'https://commons.wikimedia.org/wiki/File:Big_Mac_hamburger.jpg',
            },
          },
        ],
        missing: [
          {
            name: 'Poutine',
            notes: 'The official US full menu lists World Famous Fries and apple slices. It does not list poutine.',
            ...US_MCD_MENU,
          },
          {
            name: 'McAloo Tikki or Chicken Maharaja Mac',
            notes: 'The official US burger list is built around beef items such as the Big Mac and Quarter Pounder. It does not list McAloo Tikki or a Maharaja Mac.',
            ...US_MCD_MENU,
          },
          {
            name: 'Teriyaki McBurger',
            notes: 'The official US full menu does not list a Teriyaki McBurger.',
            ...US_MCD_MENU,
          },
        ],
      },
      {
        code: 'IN',
        country: 'India',
        items: [
          {
            id: 'in-maharaja',
            name: 'Chicken Maharaja Mac',
            kind: 'local-twist',
            notes: 'Official India site describes a double-decker Maharaja bun with two flame-grilled chicken patties, lettuce, onion, cheese, tomato, jalapeños, and habanero sauce. This is the India stacked burger, not a beef Big Mac.',
            sourceLabel: "McDonald's India",
            sourceUrl: 'https://mcdindia.com/',
            photo: {
              src: '/menus/maharaja-mac.jpg',
              alt: 'Chicken Maharaja Mac photographed in 2009',
              credit: 'Keisuke SHIMANE / Wikimedia Commons, CC BY 2.0',
              sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chicken_Maharaja_Mac_(4125020806).jpg',
              note: 'Photo from 2009. The current official India listing still uses the Chicken Maharaja Mac name.',
            },
          },
          {
            id: 'in-mcaloo',
            name: 'McAloo Tikki Burger',
            kind: 'exclusive',
            notes: 'Official India site: a golden fried vegetarian patty of peas and potato with spices, tomato mayo, onion, and tomato in a toasted bun.',
            sourceLabel: "McDonald's India",
            sourceUrl: 'https://mcdindia.com/',
            photo: {
              src: '/menus/mcaloo-tikki.jpg',
              alt: 'McAloo Tikki burger photographed in India',
              credit: 'Ian Brown / Wikimedia Commons, CC BY 2.0',
              sourceUrl: 'https://commons.wikimedia.org/wiki/File:McAloo_Tikki.jpg',
            },
          },
        ],
        missing: [
          {
            name: 'Beef Big Mac',
            notes: 'The official India site lists McAloo Tikki, Veg Maharaja Mac, and Chicken Maharaja Mac. A beef Big Mac is not among those listed burgers.',
            sourceLabel: "McDonald's India",
            sourceUrl: 'https://mcdindia.com/',
          },
        ],
        dietary: [
          {
            label: 'Vegetarian and beef-free India menu',
            notes: 'Official India pages list McAloo Tikki and Veg Maharaja Mac as vegetarian burgers, plus Chicken Maharaja Mac. Those pages do not list a beef Big Mac.',
            sourceLabel: "McDonald's India",
            sourceUrl: 'https://mcdindia.com/',
          },
        ],
      },
      {
        code: 'JP',
        country: 'Japan',
        items: [
          {
            id: 'jp-teriyaki',
            name: 'Teriyaki McBurger',
            kind: 'exclusive',
            notes: 'Official Japan menu lists the Teriyaki McBurger as a regular item. Japan also lists a Big Mac, so the local twist sits beside the global burger.',
            sourceLabel: "McDonald's Japan Teriyaki McBurger",
            sourceUrl: 'https://www.mcdonalds.co.jp/en/products/1070/',
            photo: {
              src: '/menus/teriyaki.jpg',
              alt: "McDonald's Japan MEGA Teriyaki burger photographed in 2007",
              credit: 'Kici / Wikimedia Commons, CC BY-SA 2.1 JP',
              sourceUrl: 'https://commons.wikimedia.org/wiki/File:McDonald%27s_MEGA_Teriyaki_2007.jpg',
              note: 'This is a 2007 MEGA Teriyaki, a related teriyaki burger, not a current plated Teriyaki McBurger.',
            },
          },
          {
            id: 'jp-big-mac',
            name: 'Big Mac',
            kind: 'signature',
            notes: 'Official Japan burger menu lists the Big Mac alongside the Teriyaki McBurger.',
            sourceLabel: "McDonald's Japan burgers",
            sourceUrl: 'https://www.mcdonalds.co.jp/en/menu/burger/',
            photoNote: 'No separate verified Japan Big Mac photo is used here, so this card stays with the official menu listing.',
          },
        ],
        missing: [
          {
            name: 'McAloo Tikki',
            notes: 'The official Japan burger menu lists items such as the Big Mac and Teriyaki McBurger. It does not list McAloo Tikki.',
            sourceLabel: "McDonald's Japan burgers",
            sourceUrl: 'https://www.mcdonalds.co.jp/en/menu/burger/',
          },
        ],
      },
      {
        code: 'CA',
        country: 'Canada',
        items: [
          {
            id: 'ca-poutine',
            name: 'Poutine',
            kind: 'exclusive',
            notes: 'Official Canada product page: World Famous Fries topped with cheese curds and gravy. The Canada snacks and sides menu also lists poutine.',
            sourceLabel: "McDonald's Canada poutine",
            sourceUrl: 'https://www.mcdonalds.com/ca/en-ca/product/poutine.html',
            photo: {
              src: '/menus/poutine.jpg',
              alt: "McDonald's poutine photographed in Halifax, Canada",
              credit: 'Paulo O / Wikimedia Commons, CC BY 2.0',
              sourceUrl: 'https://commons.wikimedia.org/wiki/File:McDonald%E2%80%99s_Poutine_(47271532861).jpg',
            },
          },
          {
            id: 'ca-big-mac',
            name: 'Big Mac',
            kind: 'signature',
            notes: 'Official Canada full menu lists the Big Mac in the beef section, so poutine is an extra local side rather than a replacement.',
            sourceLabel: "McDonald's Canada full menu",
            sourceUrl: 'https://www.mcdonalds.com/ca/en-ca/full-menu.html',
            photoNote: 'The Canada listing is sourced from the official menu. The US Big Mac photo is not reused here.',
          },
        ],
        missing: [
          {
            name: 'McAloo Tikki',
            notes: 'The official Canada full menu lists beef burgers, chicken, and poutine. It does not list McAloo Tikki.',
            sourceLabel: "McDonald's Canada full menu",
            sourceUrl: 'https://www.mcdonalds.com/ca/en-ca/full-menu.html',
          },
        ],
      },
      {
        code: 'GB',
        country: 'United Kingdom',
        items: [
          {
            id: 'gb-big-mac',
            name: 'Big Mac',
            kind: 'signature',
            notes: 'Official UK Big Mac page: two 100% beef patties, cheese, lettuce, onion, pickles, and Big Mac sauce. The UK burgers menu also lists Big Mac.',
            sourceLabel: "McDonald's UK Big Mac",
            sourceUrl: 'https://www.mcdonalds.com/gb/en-gb/product/big-mac.html',
            photoNote: 'No verified UK Big Mac photo is used, so this card stays with the official UK listing.',
          },
          {
            id: 'gb-mayo-chicken',
            name: 'Mayo Chicken',
            kind: 'exclusive',
            notes: 'Official UK burgers and chicken menus list Mayo Chicken. The official US full menu lists McChicken and McCrispy sandwiches, not Mayo Chicken.',
            sourceLabel: "McDonald's UK burgers",
            sourceUrl: 'https://www.mcdonalds.com/gb/en-gb/menu/burgers.html',
            photoNote: 'No verified photo of the UK Mayo Chicken was available.',
          },
          {
            id: 'gb-mcplant',
            name: 'McPlant',
            kind: 'local-twist',
            notes: 'Official UK burgers menu lists McPlant. The official US full menu fetched for this comparison does not list McPlant.',
            sourceLabel: "McDonald's UK burgers",
            sourceUrl: 'https://www.mcdonalds.com/gb/en-gb/menu/burgers.html',
            photoNote: 'No verified photo of the UK McPlant was available.',
          },
        ],
        missing: [
          {
            name: 'Poutine',
            notes: 'The official UK burgers and chicken menus do not list poutine.',
            sourceLabel: "McDonald's UK menu",
            sourceUrl: 'https://www.mcdonalds.com/gb/en-gb/menu.html',
          },
        ],
      },
    ],
    duels: [
      { left: 'US', right: 'IN', tease: 'Beef Big Mac versus a menu with no beef Big Mac' },
      { left: 'US', right: 'CA', tease: 'US fries versus Canada poutine' },
      { left: 'US', right: 'JP', tease: 'Big Mac country versus Teriyaki McBurger country' },
      { left: 'GB', right: 'IN', tease: 'UK Big Mac and Mayo Chicken versus India Maharaja Mac' },
    ],
  },
  {
    slug: 'taco-bell',
    name: 'Taco Bell',
    hook: 'The US Crunchwrap Supreme is a beef fold. The UK version can be chicken or black beans. India lists a star-shaped paneer Crunch Wrap.',
    logo: '/logos/taco-bell.svg',
    color: '#6B2D91',
    markets: [
      {
        code: 'US',
        country: 'United States',
        items: [
          {
            id: 'us-crunchwrap',
            name: 'Crunchwrap Supreme',
            kind: 'signature',
            notes: 'Official US page: seasoned beef, nacho cheese sauce, tostada shell, lettuce, tomatoes, and reduced-fat sour cream in a grilled flour tortilla.',
            sourceLabel: 'Taco Bell US',
            sourceUrl: 'https://www.tacobell.com/food/specialties/crunchwrap-supreme',
            photo: {
              src: '/menus/crunchwrap-supreme.jpg',
              alt: 'Crunchwrap Supreme meal photographed at a Taco Bell in Helsinki',
              credit: 'JIP / Wikimedia Commons, CC BY-SA 4.0',
              sourceUrl: 'https://commons.wikimedia.org/wiki/File:Taco_Bell_Crunchwrap_Supreme.jpg',
              note: 'Photographed in Helsinki, not in the United States. Used only on the US card.',
            },
          },
        ],
        missing: [
          {
            name: 'Paneer Classic Crunch Wrap',
            notes: 'The official US Crunchwrap Supreme listing is the seasoned-beef fold. It does not describe a paneer star wrap.',
            sourceLabel: 'Taco Bell US',
            sourceUrl: 'https://www.tacobell.com/food/specialties/crunchwrap-supreme',
          },
        ],
      },
      {
        code: 'GB',
        country: 'United Kingdom',
        items: [
          {
            id: 'gb-crunchwrap',
            name: 'Crunchwrap Supreme',
            kind: 'local-twist',
            notes: 'Official UK page lists three fillings: seasoned beef, grilled chicken, or black beans, with nacho cheese sauce, lettuce, tomatoes, and sour cream.',
            sourceLabel: 'Taco Bell UK',
            sourceUrl: 'https://www.tacobell.co.uk/products/crunchwrap-supreme/',
            photoNote: 'No verified UK Crunchwrap photo was available. The Helsinki photo is not reused here.',
          },
        ],
        missing: [
          {
            name: 'US-only beef default',
            notes: 'The UK page treats beef as one filling among three. Chicken and black beans are listed as official UK options.',
            sourceLabel: 'Taco Bell UK',
            sourceUrl: 'https://www.tacobell.co.uk/products/crunchwrap-supreme/',
          },
        ],
        dietary: [
          {
            label: 'UK vegetarian filling option',
            notes: 'Official UK Crunchwrap Supreme page lists black beans as one of three fillings, alongside seasoned beef and grilled chicken.',
            sourceLabel: 'Taco Bell UK',
            sourceUrl: 'https://www.tacobell.co.uk/products/crunchwrap-supreme/',
          },
        ],
      },
      {
        code: 'IN',
        country: 'India',
        items: [
          {
            id: 'in-paneer-wrap',
            name: 'Classic Crunch Wrap Veg',
            kind: 'local-twist',
            notes: 'Official India page: a star-shaped warm wrap with diced paneer, lettuce, pico de gallo, seasoned nachos, spicy lava sauce, and hot cheesy sauce.',
            sourceLabel: 'Taco Bell India Classic Crunch Wrap Veg',
            sourceUrl: 'https://www.tacobell.co.in/classic-vegstar-wrap.html',
            photoNote: 'No verified photo of this paneer wrap was available. A chicken taco photo is not used as a stand-in.',
          },
          {
            id: 'in-pinto-taco',
            name: 'Crunchy Taco Wheat Pinto Bean',
            kind: 'exclusive',
            notes: 'Official India tacos page lists Crunchy Taco Wheat Pinto Bean as a vegetarian taco. Nutrition notes describe pinto bean filling with spicy ranch sauce.',
            sourceLabel: 'Taco Bell India tacos',
            sourceUrl: 'https://www.tacobell.co.in/tacos-and-chlupa.html',
            photoNote: 'No verified photo of the pinto-bean taco was available.',
          },
        ],
        missing: [
          {
            name: 'US Crunchwrap Supreme with seasoned beef',
            notes: 'India lists Classic Crunch Wrap Veg and chicken versions, plus vegetarian pinto-bean tacos. Those official India pages do not describe the US seasoned-beef Crunchwrap Supreme.',
            sourceLabel: 'Taco Bell India',
            sourceUrl: 'https://www.tacobell.co.in/classic-vegstar-wrap.html',
          },
        ],
        dietary: [
          {
            label: 'Paneer and vegetarian India options',
            notes: 'Official India pages list Classic Crunch Wrap Veg with diced paneer, and Crunchy Taco Wheat Pinto Bean as a vegetarian taco.',
            sourceLabel: 'Taco Bell India Classic Crunch Wrap Veg',
            sourceUrl: 'https://www.tacobell.co.in/classic-vegstar-wrap.html',
          },
        ],
      },
    ],
    duels: [
      { left: 'US', right: 'IN', tease: 'Beef Crunchwrap versus a paneer star wrap' },
      { left: 'US', right: 'GB', tease: 'Same name, extra UK fillings' },
      { left: 'GB', right: 'IN', tease: 'UK black-bean option versus India paneer wrap' },
    ],
  },
  {
    slug: 'kfc',
    name: 'KFC',
    hook: 'The US still sells Original Recipe chicken by the piece. India lists a Veg Zinger. Japan turns Christmas into a reserved Party Barrel.',
    logo: '/logos/kfc.svg',
    color: '#E4002B',
    markets: [
      {
        code: 'US',
        country: 'United States',
        items: [
          {
            id: 'us-original',
            name: 'Original Recipe chicken',
            kind: 'signature',
            notes: 'Official US page: a la carte fried chicken breast in Original Recipe or Extra Crispy.',
            sourceLabel: 'KFC US Original Recipe',
            sourceUrl: 'https://www.kfc.com/menu/fried-chicken/a-la-carte-breast',
            photo: {
              src: '/menus/kfc-chicken.jpg',
              alt: 'Fried chicken breasts described as original KFC recipe, photographed in Fresno, California',
              credit: 'NeoBatfreak / Wikimedia Commons, CC BY-SA 4.0',
              sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fried_Chicken_Breasts_(original_KFC_recipe).jpg',
            },
          },
        ],
        missing: [
          {
            name: 'Veg Zinger Burger',
            notes: 'The official US chicken-breast page is Original Recipe or Extra Crispy chicken. It does not list a Veg Zinger.',
            sourceLabel: 'KFC US',
            sourceUrl: 'https://www.kfc.com/menu/fried-chicken/a-la-carte-breast',
          },
        ],
      },
      {
        code: 'IN',
        country: 'India',
        items: [
          {
            id: 'in-veg-zinger',
            name: 'Veg Zinger Burger',
            kind: 'exclusive',
            notes: 'Official India veg menu lists the Veg Zinger Burger as “OG Veg Zinger – burgered to perfection,” with wheat, soy, and milk allergens.',
            sourceLabel: 'KFC India veg menu',
            sourceUrl: 'https://online.kfc.co.in/menu/veg',
            photoNote: 'No verified photo of the Veg Zinger was available.',
          },
        ],
        missing: [
          {
            name: 'US Original Recipe chicken breast listing',
            notes: 'India’s official veg menu lists the Veg Zinger Burger. That page is a vegetarian menu, not the US a la carte Original Recipe breast page.',
            sourceLabel: 'KFC India veg menu',
            sourceUrl: 'https://online.kfc.co.in/menu/veg',
          },
        ],
        dietary: [
          {
            label: 'India vegetarian Zinger',
            notes: 'Official India veg menu lists the Veg Zinger Burger as “OG Veg Zinger – burgered to perfection.”',
            sourceLabel: 'KFC India veg menu',
            sourceUrl: 'https://online.kfc.co.in/menu/veg',
          },
        ],
      },
      {
        code: 'JP',
        country: 'Japan',
        items: [
          {
            id: 'jp-party-barrel',
            name: 'Christmas Party Barrel Original',
            kind: 'seasonal',
            notes: 'KFC Japan’s 11 November 2026 release: Party Barrel Original with 8 Original Chicken pieces, mac and cheese gratin, and chocolate mousse cake. Pickup ran 19–25 December 2026, so that 2026 window has ended.',
            sourceLabel: 'KFC Japan news release',
            sourceUrl: 'https://japan.kfc.co.jp/news_release/8191',
            photoNote: 'No verified photo of the 2026 Party Barrel was available.',
          },
        ],
        missing: [
          {
            name: 'A year-round US-style Original Recipe breast listing as the Christmas story',
            notes: 'Japan’s official Christmas release is a reserved holiday barrel built around Original Chicken, not a copy of the US a la carte breast page.',
            sourceLabel: 'KFC Japan news release',
            sourceUrl: 'https://japan.kfc.co.jp/news_release/8191',
          },
        ],
      },
    ],
    duels: [
      { left: 'US', right: 'IN', tease: 'Original Recipe chicken versus a Veg Zinger' },
      { left: 'US', right: 'JP', tease: 'Everyday US chicken versus Japan’s Christmas barrel' },
      { left: 'IN', right: 'JP', tease: 'India veg burger versus Japan holiday chicken' },
    ],
  },
  {
    slug: 'starbucks',
    name: 'Starbucks',
    hook: 'Japan’s official menu currently lists a Potato Soupuccino and a Matcha Tiramisu Frappuccino. The US chai list is a different set of drinks.',
    logo: '/logos/starbucks.svg',
    color: '#00704A',
    markets: [
      {
        code: 'US',
        country: 'United States',
        items: [
          {
            id: 'us-chai',
            name: 'Chai Latte',
            kind: 'signature',
            notes: 'Official US chai menu lists Chai Latte, Iced Chai Latte, and seasonal chai drinks such as Gingerbread Chai. It does not list Potato Soupuccino.',
            sourceLabel: 'Starbucks US chai',
            sourceUrl: 'https://www.starbucks.com/menu/tea/chai',
            photoNote: 'No verified photo of the US Chai Latte was available.',
          },
          {
            id: 'us-matcha-creme',
            name: 'Matcha Crème Frappuccino',
            kind: 'signature',
            notes: 'Official US Crème Frappuccino list includes Matcha Crème Frappuccino. The US holiday featured menu lists a Tiramisu Velvet Latte, not a Matcha Tiramisu Frappuccino.',
            sourceLabel: 'Starbucks US Crème Frappuccino',
            sourceUrl: 'https://www.starbucks.com/menu/frappuccino-blended-beverage/creme-frappuccino',
            photoNote: 'No verified photo of this US drink was available.',
          },
        ],
        missing: [
          {
            name: 'Potato Soupuccino',
            notes: 'The official US menu categories include coffee, chai, matcha, and Frappuccino. They do not list Potato Soupuccino.',
            sourceLabel: 'Starbucks US menu',
            sourceUrl: 'https://www.starbucks.com/menu',
          },
          {
            name: 'Matcha Tiramisu Frappuccino',
            notes: 'US holiday drinks currently highlighted include Merry Berry Frappuccino and Tiramisu Velvet Latte. Matcha Tiramisu Frappuccino is not on that US featured list.',
            sourceLabel: 'Starbucks US featured menu',
            sourceUrl: 'https://www.starbucks.com/discover/featured-menu',
          },
        ],
      },
      {
        code: 'JP',
        country: 'Japan',
        items: [
          {
            id: 'jp-soupuccino',
            name: 'Potato Soupuccino',
            kind: 'exclusive',
            notes: 'Official Japan menu lists ポテト スープチーノ, Potato Soupuccino, among current beverages.',
            sourceLabel: 'Starbucks Japan menu',
            sourceUrl: 'https://product.starbucks.co.jp/',
            photoNote: 'No verified photo of Potato Soupuccino was available.',
          },
          {
            id: 'jp-matcha-tiramisu',
            name: 'Matcha Tiramisu Frappuccino',
            kind: 'seasonal',
            notes: 'Official Japan product page: matcha sauce, matcha Frappuccino, mascarpone cream, and matcha powder. Listed as a current Japan beverage.',
            sourceLabel: 'Starbucks Japan Matcha Tiramisu Frappuccino',
            sourceUrl: 'https://menu.starbucks.co.jp/4524785657373',
            photoNote: 'No verified photo of this Japan drink was available.',
          },
        ],
        missing: [
          {
            name: 'US Gingerbread Chai as the Japan headline',
            notes: 'Japan’s official current beverage list leads with items such as Potato Soupuccino and Matcha Tiramisu Frappuccino.',
            sourceLabel: 'Starbucks Japan menu',
            sourceUrl: 'https://product.starbucks.co.jp/',
          },
        ],
      },
    ],
    duels: [
      { left: 'US', right: 'JP', tease: 'US chai versus Japan Potato Soupuccino' },
    ],
  },
  {
    slug: 'jollibee',
    name: 'Jollibee',
    hook: 'Chickenjoy and Jolly Spaghetti travel with the brand. The UK menu also lists a Jolly Hotdog, which the US menu categories do not.',
    logo: '/logos/jollibee.svg',
    color: '#E31837',
    markets: [
      {
        code: 'PH',
        country: 'Philippines',
        items: [
          {
            id: 'ph-chickenjoy',
            name: 'Chickenjoy',
            kind: 'signature',
            notes: 'Official Philippines page: Chickenjoy is seasoned fried chicken, crispy outside and juicy inside.',
            sourceLabel: 'Jollibee Philippines Chickenjoy',
            sourceUrl: 'https://www.jollibee.com.ph/menu/chickenjoy/1636-1pc-chickenjoy-solo',
            photo: {
              src: '/menus/chickenjoy.jpg',
              alt: 'Jollibee Chickenjoy with rice, photographed in the Philippines',
              credit: 'Wide Awake! / Wikimedia Commons, CC BY 4.0',
              sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jollibee_chickenjoy_and_rice_(2024-01-19).jpg',
            },
          },
          {
            id: 'ph-spaghetti',
            name: 'Jolly Spaghetti',
            kind: 'signature',
            notes: 'Official Philippines menu lists Jolly Spaghetti. A July 2026 Jollibee Philippines note describes the sweet-style sauce as a signature of the dish.',
            sourceLabel: 'Jollibee Philippines Jolly Spaghetti',
            sourceUrl: 'https://www.jollibee.com.ph/menu/jolly-spaghetti-n-palabok/1643-jolly-spaghetti-solo',
            photoNote: 'No verified standalone Jolly Spaghetti photo was available.',
          },
        ],
        missing: [],
      },
      {
        code: 'US',
        country: 'United States',
        items: [
          {
            id: 'us-chickenjoy',
            name: 'Chickenjoy',
            kind: 'signature',
            notes: 'Official US menu lists Chickenjoy Fried Chicken in Original or Spicy, with gravy.',
            sourceLabel: 'Jollibee US Chickenjoy',
            sourceUrl: 'https://www.jollibeefoods.com/menu/chickenjoy-fried-chicken',
            photoNote: 'The Philippines Chickenjoy photo is not reused on the US card.',
          },
          {
            id: 'us-spaghetti',
            name: 'Jolly Spaghetti',
            kind: 'signature',
            notes: 'Official US page: sweet tomato sauce with ground beef, sliced hotdogs, and shredded cheese.',
            sourceLabel: 'Jollibee US Jolly Spaghetti',
            sourceUrl: 'https://www.jollibeefoods.com/menu/jolly-spaghetti',
            photoNote: 'No verified US Jolly Spaghetti photo was available.',
          },
        ],
        missing: [
          {
            name: 'Jolly Hotdog',
            notes: 'The official US menu categories list Chickenjoy, Jolly Spaghetti, Palabok Fiesta, and Burger Steak. They do not list a Jolly Hotdog.',
            sourceLabel: 'Jollibee US menu',
            sourceUrl: 'https://www.jollibeefoods.com/menu',
          },
        ],
      },
      {
        code: 'GB',
        country: 'United Kingdom',
        items: [
          {
            id: 'gb-chickenjoy',
            name: 'Chickenjoy',
            kind: 'signature',
            notes: 'Official UK menu lists Chickenjoy in Original or Spicy, including pieces with gravy and Chickenjoy with Jolly Spaghetti.',
            sourceLabel: 'Jollibee UK menu',
            sourceUrl: 'https://www.jollibee.uk/menu',
            photoNote: 'The Philippines Chickenjoy photo is not reused on the UK card.',
          },
          {
            id: 'gb-hotdog',
            name: 'Jolly Hotdog',
            kind: 'exclusive',
            notes: 'Official UK menu lists Jolly Hotdog topped with house-made special sauce and melted cheese.',
            sourceLabel: 'Jollibee UK menu',
            sourceUrl: 'https://www.jollibee.uk/menu',
            photoNote: 'No verified photo of the UK Jolly Hotdog was available.',
          },
        ],
        missing: [
          {
            name: 'Palabok Fiesta',
            notes: 'The official US menu lists Palabok Fiesta. The official UK menu fetched for this comparison lists Chickenjoy, Jolly Spaghetti, Yumburger, and Jolly Hotdog, and does not list Palabok.',
            sourceLabel: 'Jollibee UK menu',
            sourceUrl: 'https://www.jollibee.uk/menu',
          },
        ],
      },
    ],
    duels: [
      { left: 'PH', right: 'US', tease: 'Home-market Chickenjoy versus the US menu' },
      { left: 'US', right: 'GB', tease: 'US Palabok listing versus UK Jolly Hotdog' },
    ],
  },
  {
    slug: 'burger-king',
    name: 'Burger King',
    hook: 'The US Whopper is a flame-grilled beef sandwich. The UK lists a Plant-Based Whopper. Official India restaurant pages promote a Veg Whopper.',
    logo: '/logos/burger-king.svg',
    color: '#D62300',
    markets: [
      {
        code: 'US',
        country: 'United States',
        items: [
          {
            id: 'us-whopper',
            name: 'Whopper',
            kind: 'signature',
            notes: 'Official Burger King US burgers page: the flagship Whopper Sandwich uses 1/4 lb of savory flame-grilled beef, with onions, tomatoes, pickles, and mayonnaise. Prepared to order.',
            sourceLabel: 'Burger King US Our Burgers',
            sourceUrl: 'https://www.bk.com/our-burgers',
            photoNote: 'No verified US Whopper photo is used here, so this card stays with the official listing.',
          },
        ],
        missing: [
          {
            name: 'Plant-Based Whopper or Veg Whopper',
            notes: 'The official US burgers page describes the Whopper as a flame-grilled beef sandwich. It does not list the UK Plant-Based Whopper or the India Veg Whopper.',
            sourceLabel: 'Burger King US Our Burgers',
            sourceUrl: 'https://www.bk.com/our-burgers',
          },
        ],
      },
      {
        code: 'GB',
        country: 'United Kingdom',
        items: [
          {
            id: 'gb-plant-whopper',
            name: 'Plant-Based Whopper',
            kind: 'local-twist',
            notes: 'Official UK plant-based page: a flame-grilled soy-based patty topped with tomatoes, lettuce, vegan mayo, pickles, ketchup, and onions on a sesame seed bun. It is cooked on the same broiler as the beef Whopper.',
            sourceLabel: 'Burger King UK plant-based menu',
            sourceUrl: 'https://www.burgerking.co.uk/vegan-and-vegetarian',
            photoNote: 'No verified UK Plant-Based Whopper photo was available.',
          },
          {
            id: 'gb-bean-burger',
            name: 'Ultimate Bean Burger',
            kind: 'exclusive',
            notes: 'Official UK plant-based page lists The Ultimate Bean Burger as vegetarian: a black bean patty with vegetables, cheese, mayo, fried onions, lettuce, tomatoes, and ketchup. It can be ordered without dairy cheese.',
            sourceLabel: 'Burger King UK plant-based menu',
            sourceUrl: 'https://www.burgerking.co.uk/vegan-and-vegetarian',
            photoNote: 'No verified photo of the UK Ultimate Bean Burger was available.',
          },
        ],
        missing: [
          {
            name: 'India Veg Whopper as the UK headline',
            notes: 'The official UK plant-based page leads with Plant-Based Whopper, Vegan Royale, and Ultimate Bean Burger. It does not list an India-style Veg Whopper.',
            sourceLabel: 'Burger King UK plant-based menu',
            sourceUrl: 'https://www.burgerking.co.uk/vegan-and-vegetarian',
          },
        ],
        dietary: [
          {
            label: 'UK plant-based and vegetarian burgers',
            notes: 'Official UK pages list Plant-Based Whopper, Vegan Royale, and Ultimate Bean Burger. The Plant-Based Whopper is cooked on the same broiler as the beef Whopper, so it is not Vegan Society certified.',
            sourceLabel: 'Burger King UK plant-based menu',
            sourceUrl: 'https://www.burgerking.co.uk/vegan-and-vegetarian',
          },
        ],
      },
      {
        code: 'IN',
        country: 'India',
        items: [
          {
            id: 'in-veg-whopper',
            name: 'Veg Whopper',
            kind: 'local-twist',
            notes: 'Official Burger King India restaurant pages promote the Veg Whopper as an India menu item, including store posts that say “Grab Veg Whopper at your nearest BK store.” Those official India pages do not describe the US beef Whopper as the India default.',
            sourceLabel: 'Burger King India official restaurant page',
            sourceUrl: 'https://stores.burgerking.in/burger-king-fast-food-restaurant-wcr-road-bengaluru-179275/TimelineDetails/316211',
            photoNote: 'No verified photo of the India Veg Whopper was available.',
          },
        ],
        missing: [
          {
            name: 'US beef Whopper as the India default listing',
            notes: 'Official Burger King India restaurant pages promote Veg Whopper and Chicken Whopper. Those pages used here do not present the US beef Whopper as the India headline sandwich.',
            sourceLabel: 'Burger King India official restaurant timeline',
            sourceUrl: 'https://stores.burgerking.in/burger-king-fast-food-restaurant-swami-vivekananda-road-bengaluru-179441/Timeline?page=38',
          },
        ],
        dietary: [
          {
            label: 'India Veg Whopper',
            notes: 'Official Burger King India restaurant pages advertise Veg Whopper alongside Chicken Whopper. This comparison uses those official India pages rather than a third-party menu reprint.',
            sourceLabel: 'Burger King India official restaurant timeline',
            sourceUrl: 'https://stores.burgerking.in/burger-king-fast-food-restaurant-swami-vivekananda-road-bengaluru-179441/Timeline?page=38',
          },
        ],
      },
    ],
    duels: [
      { left: 'US', right: 'IN', tease: 'US beef Whopper versus India Veg Whopper' },
      { left: 'US', right: 'GB', tease: 'US beef Whopper versus UK Plant-Based Whopper' },
      { left: 'GB', right: 'IN', tease: 'UK plant-based Whopper versus India Veg Whopper' },
    ],
  },
  {
    slug: 'popeyes',
    name: 'Popeyes',
    hook: 'The US menu is built around the Classic Chicken Sandwich. India lists a Cajun Veg Burger and says veg and non-veg use separate workstations.',
    logo: '/logos/popeyes.svg',
    color: '#F15A22',
    markets: [
      {
        code: 'US',
        country: 'United States',
        items: [
          {
            id: 'us-chicken-sandwich',
            name: 'Classic Chicken Sandwich',
            kind: 'signature',
            notes: 'Official US sandwiches list: Classic crispy chicken fillet on brioche, with pickles and mayo.',
            sourceLabel: 'Popeyes US menu',
            sourceUrl: 'https://www.popeyes.com/menu/section/',
            photoNote: 'No verified photo of the US Classic Chicken Sandwich was available.',
          },
        ],
        missing: [
          {
            name: 'Cajun Veg Burger',
            notes: 'The official US menu fetched for this comparison lists chicken sandwiches, signature chicken, tenders, and sides. It does not list a Cajun Veg Burger.',
            sourceLabel: 'Popeyes US menu',
            sourceUrl: 'https://www.popeyes.com/menu/section/',
          },
        ],
      },
      {
        code: 'IN',
        country: 'India',
        items: [
          {
            id: 'in-cajun-veg',
            name: 'Cajun Veg Burger',
            kind: 'exclusive',
            notes: 'Official Popeyes India homepage lists the Cajun Veg Burger: “Our crispy and utterly delicious Cajun Veg Burger is what dreams are made of.” The same homepage also lists The Chicken Sandwich and Popeyes Signature Chicken.',
            sourceLabel: 'Popeyes India',
            sourceUrl: 'https://www.popeyes.in/',
            photoNote: 'No verified photo of the India Cajun Veg Burger was available.',
          },
          {
            id: 'in-chicken-sandwich',
            name: 'The Chicken Sandwich',
            kind: 'signature',
            notes: 'Official Popeyes India homepage lists The Chicken Sandwich as a featured product.',
            sourceLabel: 'Popeyes India',
            sourceUrl: 'https://www.popeyes.in/',
            photoNote: 'No verified India Chicken Sandwich photo was available. The US listing is not reused here.',
          },
        ],
        missing: [
          {
            name: 'US Classic Chicken Sandwich name as the India homepage headline',
            notes: 'Popeyes India highlights The Chicken Sandwich, Signature Chicken, and Cajun Veg Burger. The US menu names the sandwich Classic Chicken Sandwich.',
            sourceLabel: 'Popeyes India',
            sourceUrl: 'https://www.popeyes.in/',
          },
        ],
        dietary: [
          {
            label: 'India vegetarian burger and separate workstations',
            notes: 'Official Popeyes India lists a Cajun Veg Burger. The official India FAQ says veg and non-veg products are not made in the same workstation.',
            sourceLabel: 'Popeyes India FAQ',
            sourceUrl: 'https://www.popeyes.in/info/faq',
          },
        ],
      },
    ],
    duels: [
      { left: 'US', right: 'IN', tease: 'US chicken sandwich versus India Cajun Veg Burger' },
    ],
  },
  {
    slug: 'dominos',
    name: "Domino's",
    hook: 'The US specialty list is built around pizzas such as Ultimate Pepperoni. India lists Peppy Paneer as a veg pizza with paneer, capsicum, and red paprika.',
    logo: '/logos/dominos.svg',
    color: '#0B6BA8',
    markets: [
      {
        code: 'US',
        country: 'United States',
        items: [
          {
            id: 'us-ultimate-pepperoni',
            name: 'Ultimate Pepperoni',
            kind: 'signature',
            notes: 'Official US specialty pizza list: two layers of pepperoni sandwiched between provolone, Parmesan-Asiago, and mozzarella, then sprinkled with oregano.',
            sourceLabel: "Domino's US specialty pizzas",
            sourceUrl: 'https://www.dominos.com/en/menu/specialty',
            photoNote: 'No verified US Ultimate Pepperoni photo was available.',
          },
          {
            id: 'us-pacific-veggie',
            name: 'Pacific Veggie',
            kind: 'signature',
            notes: 'Official US specialty list: spinach, onions, mushrooms, tomatoes, black olives, feta, provolone, mozzarella, and garlic herb seasoning.',
            sourceLabel: "Domino's US specialty pizzas",
            sourceUrl: 'https://www.dominos.com/en/menu/specialty',
            photoNote: 'No verified US Pacific Veggie photo was available.',
          },
        ],
        missing: [
          {
            name: 'Peppy Paneer',
            notes: 'The official US specialty pizza list fetched for this comparison does not list Peppy Paneer or paneer as a topping.',
            sourceLabel: "Domino's US specialty pizzas",
            sourceUrl: 'https://www.dominos.com/en/menu/specialty',
          },
        ],
        dietary: [
          {
            label: 'US vegetarian specialty pizza',
            notes: 'Official US specialty list includes Pacific Veggie, Wisconsin 6-Cheese, and Spinach & Feta. Those US listings do not use paneer.',
            sourceLabel: "Domino's US specialty pizzas",
            sourceUrl: 'https://www.dominos.com/en/menu/specialty',
          },
        ],
      },
      {
        code: 'IN',
        country: 'India',
        items: [
          {
            id: 'in-peppy-paneer',
            name: 'Peppy Paneer',
            kind: 'exclusive',
            notes: 'Official Domino’s India product page for Peppy Paneer. Official India store menus describe it as a veg pizza with paneer, capsicum, and red paprika.',
            sourceLabel: "Domino's India Peppy Paneer",
            sourceUrl: 'https://www.dominos.co.in/menu/veg-pizzas/peppy-paneer',
            photoNote: 'No verified photo of Peppy Paneer was available.',
          },
        ],
        missing: [
          {
            name: 'Ultimate Pepperoni',
            notes: 'The official India Peppy Paneer page is a veg pizza listing. It is not the US Ultimate Pepperoni specialty pizza.',
            sourceLabel: "Domino's India Peppy Paneer",
            sourceUrl: 'https://www.dominos.co.in/menu/veg-pizzas/peppy-paneer',
          },
        ],
        dietary: [
          {
            label: 'India paneer veg pizza',
            notes: 'Official Domino’s India lists Peppy Paneer under veg pizzas. That is a local paneer adaptation, not a US specialty pizza.',
            sourceLabel: "Domino's India Peppy Paneer",
            sourceUrl: 'https://www.dominos.co.in/menu/veg-pizzas/peppy-paneer',
          },
        ],
      },
    ],
    duels: [
      { left: 'US', right: 'IN', tease: 'US Ultimate Pepperoni versus India Peppy Paneer' },
    ],
  },
];

export function getMenuBrand(slug?: string) {
  if (!slug) return menuBrands[0];
  return menuBrands.find((brand) => brand.slug === slug) ?? menuBrands[0];
}

export function getMenuMarket(brand: MenuBrandGuide, code?: string) {
  if (!code) return brand.markets[0];
  return brand.markets.find((market) => market.code === code.toUpperCase()) ?? brand.markets[0];
}

export function menuComparePath(brand: string, left: string, right: string) {
  return `/menus?brand=${encodeURIComponent(brand)}&left=${encodeURIComponent(left)}&right=${encodeURIComponent(right)}`;
}

export function getMenuComparisons(brandSlug?: string) {
  const brands = brandSlug ? menuBrands.filter((brand) => brand.slug === brandSlug) : menuBrands;
  return brands.map((brand) => ({
    id: brand.slug,
    brandSlug: brand.slug,
    brand: brand.name,
    title: brand.hook,
    summary: brand.hook,
    entries: brand.markets.map((market) => ({
      code: market.code,
      country: market.country,
      available: true,
      itemName: market.items[0]?.name ?? brand.name,
      notes: market.items[0]?.notes ?? brand.hook,
      sourceLabel: market.items[0]?.sourceLabel ?? brand.name,
      sourceUrl: market.items[0]?.sourceUrl ?? '/',
      photo: market.items[0]?.photo,
    })),
  }));
}
