// ============================================================================
// PERSONALIZATION & MENU CONFIG — Edit these values to customize your café!
// ============================================================================
const GAME_CONFIG = {
  playerName: "My Love",
  cafeName: "Cozy Whiskers & Café",
  currencySymbol: "$",
  startingMoney: 25,
  menuItems: [
    // --- DRINKS & BOBA ---
    {
      id: "berry_sweetheart",
      category: "drinks",
      displayName: "Berry Sweetheart",
      price: 12,
      unlockCost: 0,
      ingredients: ["boba_cup", "strawberry_milk", "pearls", "straw"],
    },
    {
      id: "matcha_magic",
      category: "drinks",
      displayName: "Matcha Magic",
      price: 14,
      unlockCost: 0,
      ingredients: ["boba_cup", "matcha_latte", "ice", "whipped_cream"],
    },
    {
      id: "brown_sugar_hug",
      category: "drinks",
      displayName: "Brown Sugar Hug",
      price: 17,
      unlockCost: 30,
      ingredients: ["boba_cup", "classic_tea", "brown_sugar", "pearls", "straw"],
    },
    {
      id: "midnight_study_fuel",
      category: "drinks",
      displayName: "Midnight Study Fuel",
      price: 21,
      unlockCost: 55,
      ingredients: ["boba_cup", "iced_latte", "ice", "whipped_cream", "cookie_crumble"],
    },

    // --- PANCAKES ---
    {
      id: "honey_cloud_hotcakes",
      category: "pancakes",
      displayName: "Honey Cloud Hotcakes",
      price: 14,
      unlockCost: 0,
      ingredients: ["buttermilk_stack", "honey_butter", "maple_syrup"],
    },
    {
      id: "berry_bliss_stack",
      category: "pancakes",
      displayName: "Strawberry Fluffy Stack",
      price: 18,
      unlockCost: 35,
      ingredients: ["buttermilk_stack", "berry_compote", "whipped_cream", "powdered_sugar"],
    },
    {
      id: "matcha_garden_pancakes",
      category: "pancakes",
      displayName: "Matcha Cream Pancakes",
      price: 22,
      unlockCost: 65,
      ingredients: ["matcha_stack", "whipped_cream", "berry_compote"],
    },
    {
      id: "choco_banana_tower",
      category: "pancakes",
      displayName: "Choco-Banana Tower",
      price: 26,
      unlockCost: 90,
      ingredients: ["choco_stack", "banana_slices", "whipped_cream", "maple_syrup"],
    },

    // --- CAKES & BAKERY ---
    {
      id: "kawaii_shortcake",
      category: "cakes",
      displayName: "Kawaii Berry Shortcake",
      price: 15,
      unlockCost: 0,
      ingredients: ["vanilla_sponge", "strawberry_frosting", "fresh_strawberry"],
    },
    {
      id: "blush_velvet_slice",
      category: "cakes",
      displayName: "Blush Velvet Slice",
      price: 20,
      unlockCost: 40,
      ingredients: ["red_velvet", "vanilla_glaze", "gold_sprinkles"],
    },
    {
      id: "matcha_cloud_chiffon",
      category: "cakes",
      displayName: "Matcha Cloud Chiffon",
      price: 24,
      unlockCost: 75,
      ingredients: ["matcha_chiffon", "vanilla_glaze", "fresh_strawberry", "gold_sprinkles"],
    },
    {
      id: "midnight_velvet_tart",
      category: "cakes",
      displayName: "Midnight Velvet Tart",
      price: 29,
      unlockCost: 100,
      ingredients: ["choco_tart", "ganache", "choco_curl", "gold_sprinkles"],
    },
  ],
  vipOrder: {
    category: "drinks",
    name: "The Forever Special",
    price: 40,
    ingredients: ["boba_cup", "strawberry_milk", "pearls", "whipped_cream", "straw"],
  },
  vipSecretMessage:
    "You make every single day sweeter! Redeem this screen for 1 real-life café & treat date on me ❤️",
};

// ============================================================================
// INGREDIENT CATALOG & STATION LAYOUT
// ============================================================================
const INGREDIENTS = {
  // Drinks
  boba_cup: { id: "boba_cup", name: "Boba Cup", short: "Cup", role: "container", sound: "pop" },
  pearls: { id: "pearls", name: "Tapioca Pearls", short: "Pearls", role: "topping", sound: "pop" },
  popping_boba: { id: "popping_boba", name: "Popping Boba", short: "Pop Boba", role: "topping", sound: "pop" },
  brown_sugar: { id: "brown_sugar", name: "Brown Sugar", short: "Brown Sugar", role: "topping", sound: "pop" },
  strawberry_milk: {
    id: "strawberry_milk",
    name: "Strawberry Milk",
    short: "Berry Milk",
    role: "drink_base",
    color: "#FFB7C5",
    waveColor: "#FFD2DC",
    sound: "whoosh",
  },
  matcha_latte: {
    id: "matcha_latte",
    name: "Matcha Latte",
    short: "Matcha",
    role: "drink_base",
    color: "#A8D5BA",
    waveColor: "#C5E8D3",
    sound: "whoosh",
  },
  classic_tea: {
    id: "classic_tea",
    name: "Classic Milk Tea",
    short: "Milk Tea",
    role: "drink_base",
    color: "#DFBA98",
    waveColor: "#EED2B8",
    sound: "whoosh",
  },
  iced_latte: {
    id: "iced_latte",
    name: "Iced Latte",
    short: "Iced Latte",
    role: "drink_base",
    color: "#B68467",
    waveColor: "#D1A388",
    sound: "whoosh",
  },
  ice: { id: "ice", name: "Ice Cubes", short: "Ice", role: "finish", sound: "ice" },
  whipped_cream: { id: "whipped_cream", name: "Whipped Cream", short: "Cream", role: "finish", sound: "cream" },
  cookie_crumble: { id: "cookie_crumble", name: "Cookie Crumble", short: "Crumble", role: "finish", sound: "pop" },
  straw: { id: "straw", name: "Cute Straw", short: "Straw", role: "finish", sound: "pop" },

  // Pancakes
  buttermilk_stack: {
    id: "buttermilk_stack",
    name: "Fluffy Stack",
    short: "Fluffy",
    role: "pancake_base",
    color: "#F3C37A",
    edgeColor: "#D5954A",
    sound: "sizzle",
  },
  matcha_stack: {
    id: "matcha_stack",
    name: "Matcha Stack",
    short: "Matcha",
    role: "pancake_base",
    color: "#9FD1B1",
    edgeColor: "#6BA782",
    sound: "sizzle",
  },
  choco_stack: {
    id: "choco_stack",
    name: "Cocoa Stack",
    short: "Cocoa",
    role: "pancake_base",
    color: "#8D5B4C",
    edgeColor: "#653C30",
    sound: "sizzle",
  },
  maple_syrup: { id: "maple_syrup", name: "Maple Syrup", short: "Syrup", role: "syrup", sound: "whoosh" },
  berry_compote: { id: "berry_compote", name: "Fresh Berries", short: "Berries", role: "syrup", sound: "pop" },
  honey_butter: { id: "honey_butter", name: "Honey Butter", short: "Butter", role: "syrup", sound: "cream" },
  banana_slices: { id: "banana_slices", name: "Banana Slices", short: "Banana", role: "finish", sound: "pop" },
  powdered_sugar: { id: "powdered_sugar", name: "Sugar Dust", short: "Sugar", role: "finish", sound: "cream" },

  // Cakes
  vanilla_sponge: {
    id: "vanilla_sponge",
    name: "Vanilla Sponge",
    short: "Vanilla",
    role: "cake_base",
    topColor: "#FCE5B8",
    sideColor: "#F2CE8A",
    sound: "pop",
  },
  red_velvet: {
    id: "red_velvet",
    name: "Pink Velvet",
    short: "Velvet",
    role: "cake_base",
    topColor: "#F28BA3",
    sideColor: "#D66580",
    sound: "pop",
  },
  matcha_chiffon: {
    id: "matcha_chiffon",
    name: "Matcha Chiffon",
    short: "Matcha",
    role: "cake_base",
    topColor: "#A8D5BA",
    sideColor: "#7EB894",
    sound: "pop",
  },
  choco_tart: {
    id: "choco_tart",
    name: "Cocoa Tart",
    short: "Cocoa Tart",
    role: "cake_base",
    topColor: "#7E4F3E",
    sideColor: "#5C372A",
    sound: "pop",
  },
  strawberry_frosting: { id: "strawberry_frosting", name: "Berry Cream", short: "Berry Cream", role: "frosting", sound: "cream" },
  vanilla_glaze: { id: "vanilla_glaze", name: "Cream Glaze", short: "Glaze", role: "frosting", sound: "cream" },
  ganache: { id: "ganache", name: "Choco Ganache", short: "Ganache", role: "frosting", sound: "whoosh" },
  fresh_strawberry: { id: "fresh_strawberry", name: "Strawberry", short: "Berry", role: "finish", sound: "pop" },
  choco_curl: { id: "choco_curl", name: "Choco Curls", short: "Curls", role: "finish", sound: "pop" },
  gold_sprinkles: { id: "gold_sprinkles", name: "Gold Sparkles", short: "Sparkles", role: "finish", sound: "ice" },
};

const STATION_CONFIG = {
  drinks: {
    left1Title: "1. Cup & Toppings",
    left1Ids: ["boba_cup", "pearls", "popping_boba", "brown_sugar"],
    left2Title: "2. Milks & Tea Bases",
    left2Ids: ["strawberry_milk", "matcha_latte", "classic_tea", "iced_latte"],
    rightTitle: "3. Finishing Touches",
    rightIds: ["ice", "whipped_cream", "cookie_crumble", "straw"],
    tip: "Don't forget the Boba Cup! Click any customer seat to target their order.",
  },
  pancakes: {
    left1Title: "1. Pancake Stacks",
    left1Ids: ["buttermilk_stack", "matcha_stack", "choco_stack"],
    left2Title: "2. Syrups & Fruits",
    left2Ids: ["maple_syrup", "berry_compote", "honey_butter"],
    rightTitle: "3. Sweet Toppings",
    rightIds: ["banana_slices", "whipped_cream", "powdered_sugar"],
    tip: "Stack a warm pancake base, drizzle syrup or butter, and crown with sweet toppings!",
  },
  cakes: {
    left1Title: "1. Cake & Tart Bases",
    left1Ids: ["vanilla_sponge", "red_velvet", "matcha_chiffon", "choco_tart"],
    left2Title: "2. Frostings & Glazes",
    left2Ids: ["strawberry_frosting", "vanilla_glaze", "ganache"],
    rightTitle: "3. Bakery Garnishes",
    rightIds: ["fresh_strawberry", "choco_curl", "gold_sprinkles"],
    tip: "Pick a sponge or tart base, smooth on frosting, and finish with bakery sparkles!",
  },
};

const CAFE_UPGRADES = [
  {
    id: "tipJar",
    name: "Golden Tip Jar",
    icon: "🫙",
    cost: 35,
    desc: `Adds +${GAME_CONFIG.currencySymbol}3 bonus tip on every customer served.`,
  },
  {
    id: "fairyMusic",
    name: "Cozy Fairy Music",
    icon: "🎵",
    cost: 45,
    desc: "Customers relax 25% longer before losing patience.",
  },
  {
    id: "artisanWhisk",
    name: "Artisan Whisk & Blender",
    icon: "✨",
    cost: 60,
    desc: `Boosts every served item's base payout by +${GAME_CONFIG.currencySymbol}5.`,
  },
];

const DAY_CONFIG = {
  1: { goal: 5, maxConcurrent: 2, spawnInterval: 2.3, patience: 48 },
  2: { goal: 6, maxConcurrent: 3, spawnInterval: 1.9, patience: 38 },
  3: { goal: 6, maxConcurrent: 3, spawnInterval: 1.5, patience: 32 },
};

const AVATAR_LIST = ["cat", "bunny", "bear", "shiba"];

// ============================================================================
// CRISP INLINE SVG ART GENERATORS
// ============================================================================
function getIngredientSVG(id) {
  switch (id) {
    case "boba_cup":
      return `<svg viewBox="0 0 40 40"><path d="M10,10 L30,10 L27,34 Q26.5,36 24,36 L16,36 Q13.5,36 13,34 Z" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.4"/><rect x="8" y="7" width="24" height="4.5" rx="2.2" fill="#FFE4EA" stroke="#8D5B4C" stroke-width="2"/><circle cx="17" cy="22" r="1.3" fill="#5C3A2E"/><circle cx="23" cy="22" r="1.3" fill="#5C3A2E"/><path d="M18,24 Q20,26 22,24" fill="none" stroke="#5C3A2E" stroke-width="1.3" stroke-linecap="round"/></svg>`;
    case "pearls":
      return `<svg viewBox="0 0 40 40"><rect x="9" y="11" width="22" height="23" rx="6" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.2"/><rect x="12" y="6" width="16" height="6" rx="3" fill="#FFD166" stroke="#8D5B4C" stroke-width="2"/><circle cx="16" cy="28" r="3.4" fill="#3B231A"/><circle cx="24" cy="28" r="3.4" fill="#2E1A12"/><circle cx="20" cy="23" r="3.4" fill="#3B231A"/><circle cx="15" cy="21" r="3" fill="#2E1A12"/><circle cx="25" cy="21" r="3" fill="#3B231A"/></svg>`;
    case "popping_boba":
      return `<svg viewBox="0 0 40 40"><rect x="9" y="11" width="22" height="23" rx="6" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.2"/><rect x="12" y="6" width="16" height="6" rx="3" fill="#FFB7C5" stroke="#8D5B4C" stroke-width="2"/><circle cx="16" cy="28" r="3.5" fill="#FF758F"/><circle cx="24" cy="28" r="3.5" fill="#FFB703"/><circle cx="20" cy="22" r="3.5" fill="#FB8500"/><circle cx="15" cy="20" r="2.8" fill="#FFB703"/><circle cx="25" cy="20" r="2.8" fill="#FF758F"/></svg>`;
    case "brown_sugar":
      return `<svg viewBox="0 0 40 40"><path d="M14,12 L26,12 L28,33 Q28,36 24,36 L16,36 Q12,36 12,33 Z" fill="#C98A5B" stroke="#8D5B4C" stroke-width="2.2"/><path d="M17,12 L19,6 L21,6 L23,12 Z" fill="#8D5B4C"/><path d="M14,20 Q20,25 26,19" fill="none" stroke="#5C3A2E" stroke-width="2.6" stroke-linecap="round"/><path d="M15,27 Q20,31 25,26" fill="none" stroke="#5C3A2E" stroke-width="2.6" stroke-linecap="round"/></svg>`;
    case "strawberry_milk":
      return `<svg viewBox="0 0 40 40"><rect x="11" y="12" width="18" height="23" rx="4" fill="#FFB7C5" stroke="#8D5B4C" stroke-width="2.2"/><path d="M11,12 L15,6 L25,6 L29,12 Z" fill="#FFF8F0" stroke="#8D5B4C" stroke-width="2"/><circle cx="20" cy="24" r="5" fill="#FF6B8B"/><path d="M17,19 Q20,17 23,19" fill="none" stroke="#5AA47B" stroke-width="2" stroke-linecap="round"/></svg>`;
    case "matcha_latte":
      return `<svg viewBox="0 0 40 40"><rect x="10" y="13" width="20" height="21" rx="5" fill="#A8D5BA" stroke="#8D5B4C" stroke-width="2.2"/><rect x="12" y="7" width="16" height="6" rx="3" fill="#FFF8F0" stroke="#8D5B4C" stroke-width="2"/><path d="M15,23 Q20,17 25,23 Q20,29 15,23 Z" fill="#5AA47B"/></svg>`;
    case "classic_tea":
      return `<svg viewBox="0 0 40 40"><rect x="10" y="12" width="20" height="22" rx="5" fill="#DFBA98" stroke="#8D5B4C" stroke-width="2.2"/><rect x="12" y="7" width="16" height="5" rx="2.5" fill="#FFD166" stroke="#8D5B4C" stroke-width="2"/><circle cx="20" cy="24" r="4.5" fill="#FFF8F0" opacity="0.75"/></svg>`;
    case "iced_latte":
      return `<svg viewBox="0 0 40 40"><rect x="11" y="12" width="18" height="22" rx="5" fill="#B68467" stroke="#8D5B4C" stroke-width="2.2"/><rect x="13" y="7" width="14" height="5" rx="2.5" fill="#5C3A2E"/><ellipse cx="20" cy="23" rx="4" ry="5.5" fill="#5C3A2E"/><path d="M20,18 Q21,23 20,28" stroke="#DFBA98" stroke-width="1.3" fill="none"/></svg>`;
    case "ice":
      return `<svg viewBox="0 0 40 40"><rect x="8" y="15" width="14" height="14" rx="3.5" transform="rotate(-10 15 22)" fill="#D8F3FF" stroke="#6EBCE0" stroke-width="2"/><rect x="18" y="12" width="14" height="14" rx="3.5" transform="rotate(14 25 19)" fill="#ECFAFF" stroke="#6EBCE0" stroke-width="2"/></svg>`;
    case "whipped_cream":
      return `<svg viewBox="0 0 40 40"><path d="M8,30 C8,22 14,20 16,22 C17,14 20,10 21,8 C24,12 26,16 26,22 C29,20 33,23 32,30 Z" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.2" stroke-linejoin="round"/><path d="M13,25 Q20,28 27,25" fill="none" stroke="#E8D7C5" stroke-width="2" stroke-linecap="round"/></svg>`;
    case "cookie_crumble":
      return `<svg viewBox="0 0 40 40"><circle cx="15" cy="25" r="5" fill="#7A4C3A" stroke="#5C3A2E" stroke-width="1.6"/><circle cx="25" cy="24" r="4.5" fill="#8D5B4C" stroke="#5C3A2E" stroke-width="1.6"/><circle cx="20" cy="16" r="4" fill="#6F4332" stroke="#5C3A2E" stroke-width="1.6"/></svg>`;
    case "straw":
      return `<svg viewBox="0 0 40 40"><path d="M24,6 L14,34 L20,34 L30,7 Z" fill="#FF8FA3" stroke="#8D5B4C" stroke-width="2.2" stroke-linejoin="round"/><path d="M23,12 L28,14 M20,20 L25,22 M17,28 L22,30" stroke="#FFF8F0" stroke-width="2.4" stroke-linecap="round"/></svg>`;

    // Pancakes
    case "buttermilk_stack":
      return `<svg viewBox="0 0 40 40"><ellipse cx="20" cy="29" rx="14" ry="5" fill="#D5954A" stroke="#8D5B4C" stroke-width="2"/><ellipse cx="20" cy="23" rx="13" ry="5" fill="#F3C37A" stroke="#8D5B4C" stroke-width="2"/><ellipse cx="20" cy="17" rx="12" ry="4.8" fill="#FAD496" stroke="#8D5B4C" stroke-width="2"/></svg>`;
    case "matcha_stack":
      return `<svg viewBox="0 0 40 40"><ellipse cx="20" cy="29" rx="14" ry="5" fill="#6BA782" stroke="#5C3A2E" stroke-width="2"/><ellipse cx="20" cy="23" rx="13" ry="5" fill="#9FD1B1" stroke="#5C3A2E" stroke-width="2"/><ellipse cx="20" cy="17" rx="12" ry="4.8" fill="#BCE3CA" stroke="#5C3A2E" stroke-width="2"/></svg>`;
    case "choco_stack":
      return `<svg viewBox="0 0 40 40"><ellipse cx="20" cy="29" rx="14" ry="5" fill="#653C30" stroke="#45281F" stroke-width="2"/><ellipse cx="20" cy="23" rx="13" ry="5" fill="#8D5B4C" stroke="#45281F" stroke-width="2"/><ellipse cx="20" cy="17" rx="12" ry="4.8" fill="#A66F5F" stroke="#45281F" stroke-width="2"/></svg>`;
    case "maple_syrup":
      return `<svg viewBox="0 0 40 40"><path d="M13,13 L27,13 L29,33 Q29,36 25,36 L15,36 Q11,36 11,33 Z" fill="#D97B29" stroke="#8D5B4C" stroke-width="2.2"/><path d="M16,13 L18,7 L22,7 L24,13 Z" fill="#FFD166" stroke="#8D5B4C" stroke-width="1.8"/><circle cx="20" cy="24" r="4.5" fill="#FFF8F0" opacity="0.5"/></svg>`;
    case "berry_compote":
      return `<svg viewBox="0 0 40 40"><circle cx="15" cy="25" r="6" fill="#FF5D8F" stroke="#8D5B4C" stroke-width="1.8"/><circle cx="25" cy="26" r="5" fill="#5D78C9" stroke="#485B9C" stroke-width="1.8"/><circle cx="20" cy="16" r="5.5" fill="#FF758F" stroke="#8D5B4C" stroke-width="1.8"/><path d="M18,10 Q20,8 22,10" stroke="#5AA47B" stroke-width="2" fill="none"/></svg>`;
    case "honey_butter":
      return `<svg viewBox="0 0 40 40"><rect x="11" y="15" width="18" height="12" rx="3" fill="#FFD166" stroke="#8D5B4C" stroke-width="2.2"/><path d="M14,27 Q20,33 26,27" fill="#FFE699" stroke="#8D5B4C" stroke-width="1.8"/></svg>`;
    case "banana_slices":
      return `<svg viewBox="0 0 40 40"><circle cx="15" cy="24" r="7" fill="#FFE680" stroke="#C89F38" stroke-width="2"/><circle cx="15" cy="24" r="2.2" fill="#FFF9DC"/><circle cx="25" cy="18" r="6.5" fill="#FFE680" stroke="#C89F38" stroke-width="2"/><circle cx="25" cy="18" r="2" fill="#FFF9DC"/></svg>`;
    case "powdered_sugar":
      return `<svg viewBox="0 0 40 40"><rect x="12" y="12" width="16" height="20" rx="4" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2"/><circle cx="17" cy="8" r="2" fill="#FFFDF9" stroke="#C69C84" stroke-width="1"/><circle cx="23" cy="7" r="2" fill="#FFFDF9" stroke="#C69C84" stroke-width="1"/><circle cx="20" cy="22" r="4" fill="#FFE4EA"/></svg>`;

    // Cakes
    case "vanilla_sponge":
      return `<svg viewBox="0 0 40 40"><polygon points="8,20 31,12 31,29 8,32" fill="#F2CE8A" stroke="#8D5B4C" stroke-width="2.2" stroke-linejoin="round"/><polygon points="8,20 23,10 31,12 16,22" fill="#FCE5B8" stroke="#8D5B4C" stroke-width="2" stroke-linejoin="round"/><line x1="9" y1="26" x2="30" y2="21" stroke="#FFB7C5" stroke-width="2.5"/></svg>`;
    case "red_velvet":
      return `<svg viewBox="0 0 40 40"><polygon points="8,20 31,12 31,29 8,32" fill="#D66580" stroke="#8D5B4C" stroke-width="2.2" stroke-linejoin="round"/><polygon points="8,20 23,10 31,12 16,22" fill="#F28BA3" stroke="#8D5B4C" stroke-width="2" stroke-linejoin="round"/><line x1="9" y1="26" x2="30" y2="21" stroke="#FFFDF9" stroke-width="2.5"/></svg>`;
    case "matcha_chiffon":
      return `<svg viewBox="0 0 40 40"><polygon points="8,20 31,12 31,29 8,32" fill="#7EB894" stroke="#5C3A2E" stroke-width="2.2" stroke-linejoin="round"/><polygon points="8,20 23,10 31,12 16,22" fill="#A8D5BA" stroke="#5C3A2E" stroke-width="2" stroke-linejoin="round"/><line x1="9" y1="26" x2="30" y2="21" stroke="#FFFDF9" stroke-width="2.5"/></svg>`;
    case "choco_tart":
      return `<svg viewBox="0 0 40 40"><path d="M7,20 L33,20 L29,31 L11,31 Z" fill="#C98A5B" stroke="#5C3A2E" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="20" cy="20" rx="13" ry="5" fill="#5C372A" stroke="#45281F" stroke-width="2"/></svg>`;
    case "strawberry_frosting":
      return `<svg viewBox="0 0 40 40"><path d="M8,28 C8,18 15,16 18,18 C19,12 22,10 24,14 C27,13 32,18 32,28 Z" fill="#FFB7C5" stroke="#8D5B4C" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
    case "vanilla_glaze":
      return `<svg viewBox="0 0 40 40"><path d="M8,28 C8,18 15,16 18,18 C19,12 22,10 24,14 C27,13 32,18 32,28 Z" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
    case "ganache":
      return `<svg viewBox="0 0 40 40"><path d="M8,26 C8,16 14,14 20,14 C26,14 32,16 32,26 Q28,31 24,25 Q20,32 16,25 Q12,30 8,26 Z" fill="#5C372A" stroke="#3D2219" stroke-width="2"/></svg>`;
    case "fresh_strawberry":
      return `<svg viewBox="0 0 40 40"><path d="M20,33 C12,28 11,17 16,14 C19,12 21,12 24,14 C29,17 28,28 20,33 Z" fill="#FF5D8F" stroke="#8D5B4C" stroke-width="2"/><path d="M14,13 L20,9 L26,13 L20,15 Z" fill="#6BB388" stroke="#4A8B64" stroke-width="1.5"/></svg>`;
    case "choco_curl":
      return `<svg viewBox="0 0 40 40"><path d="M12,26 C10,16 20,12 26,18 C30,22 25,29 19,26" fill="none" stroke="#5C372A" stroke-width="5" stroke-linecap="round"/><path d="M14,22 C16,17 22,16 24,20" fill="none" stroke="#8D5B4C" stroke-width="2" stroke-linecap="round"/></svg>`;
    case "gold_sprinkles":
      return `<svg viewBox="0 0 40 40"><polygon points="15,10 17,15 22,15 18,18 19,23 15,20 11,23 12,18 8,15 13,15" fill="#FFD166" stroke="#C98A2B" stroke-width="1.3"/><circle cx="28" cy="14" r="3" fill="#FFB7C5"/><circle cx="26" cy="27" r="3.2" fill="#FFD166" stroke="#C98A2B" stroke-width="1.2"/><circle cx="14" cy="29" r="2.5" fill="#A8D5BA"/></svg>`;
    default:
      return "";
  }
}

function getCustomerSVG(type, mood = "normal") {
  const isHappy = mood === "happy";
  const isPout = mood === "pout";

  if (type === "cat") {
    const eyes = isHappy
      ? `<path d="M44,68 Q49,62 54,68" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/><path d="M76,68 Q81,62 86,68" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/>`
      : isPout
      ? `<path d="M44,65 L54,69 M54,65 L44,69" stroke="#5C3A2E" stroke-width="2.6" stroke-linecap="round"/><path d="M76,65 L86,69 M86,65 L76,69" stroke="#5C3A2E" stroke-width="2.6" stroke-linecap="round"/>`
      : `<path d="M43,66 Q49,71 55,66" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/><path d="M75,66 Q81,71 87,66" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 130 130">
      <path d="M35,126 C35,96 95,96 95,126 Z" fill="#F8D4B4" stroke="#8D5B4C" stroke-width="3"/>
      <path d="M47,104 L83,104 L79,126 L51,126 Z" fill="#A8D5BA" stroke="#8D5B4C" stroke-width="2.5"/>
      <polygon points="32,52 38,20 58,40" fill="#FFE6CC" stroke="#8D5B4C" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="98,52 92,20 72,40" fill="#FFE6CC" stroke="#8D5B4C" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="37,48 41,28 53,41" fill="#FFB7C5"/>
      <polygon points="93,48 89,28 77,41" fill="#FFB7C5"/>
      <ellipse cx="65" cy="68" rx="35" ry="30" fill="#FFF0DB" stroke="#8D5B4C" stroke-width="3"/>
      <path d="M60,39 L60,47 M65,38 L65,49 M70,39 L70,47" stroke="#E0A97B" stroke-width="3" stroke-linecap="round"/>
      ${eyes}
      <ellipse cx="42" cy="75" rx="6" ry="3.5" fill="#FFB7C5" opacity="0.85"/>
      <ellipse cx="88" cy="75" rx="6" ry="3.5" fill="#FFB7C5" opacity="0.85"/>
      <polygon points="62,72 68,72 65,76" fill="#FF8FA3"/>
      <path d="M59,78 Q62,82 65,77 Q68,82 71,78" fill="none" stroke="#5C3A2E" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`;
  }

  if (type === "bunny") {
    const eyes = isHappy
      ? `<path d="M46,69 Q51,63 56,69" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/><path d="M74,69 Q79,63 84,69" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/>`
      : isPout
      ? `<circle cx="51" cy="69" r="3.5" fill="#5C3A2E"/><circle cx="79" cy="69" r="3.5" fill="#5C3A2E"/><path d="M45,62 L55,64 M85,62 L75,64" stroke="#5C3A2E" stroke-width="2.2" stroke-linecap="round"/>`
      : `<circle cx="51" cy="68" r="4.2" fill="#5C3A2E"/><circle cx="79" cy="68" r="4.2" fill="#5C3A2E"/><circle cx="52.5" cy="66.5" r="1.4" fill="#FFF"/><circle cx="80.5" cy="66.5" r="1.4" fill="#FFF"/>`;
    return `<svg viewBox="0 0 130 130">
      <ellipse cx="48" cy="28" rx="10" ry="23" transform="rotate(-8 48 28)" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="3"/>
      <ellipse cx="48" cy="29" rx="5" ry="15" transform="rotate(-8 48 29)" fill="#FFB7C5"/>
      <ellipse cx="82" cy="28" rx="10" ry="23" transform="rotate(8 82 28)" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="3"/>
      <ellipse cx="82" cy="29" rx="5" ry="15" transform="rotate(8 82 29)" fill="#FFB7C5"/>
      <path d="M36,126 C36,96 94,96 94,126 Z" fill="#FFB7C5" stroke="#8D5B4C" stroke-width="3"/>
      <ellipse cx="65" cy="70" rx="34" ry="29" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="3"/>
      ${eyes}
      <ellipse cx="42" cy="76" rx="6" ry="3.6" fill="#FFB7C5" opacity="0.88"/>
      <ellipse cx="88" cy="76" rx="6" ry="3.6" fill="#FFB7C5" opacity="0.88"/>
      <ellipse cx="65" cy="74" rx="3.2" ry="2.2" fill="#FF8FA3"/>
      <path d="M60,79 Q65,85 70,79" fill="none" stroke="#5C3A2E" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;
  }

  if (type === "bear") {
    const eyes = isHappy
      ? `<path d="M46,67 Q51,61 56,67" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/><path d="M74,67 Q79,61 84,67" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/>`
      : `<circle cx="51" cy="67" r="4" fill="#5C3A2E"/><circle cx="79" cy="67" r="4" fill="#5C3A2E"/><circle cx="52.3" cy="65.5" r="1.3" fill="#FFF"/><circle cx="80.3" cy="65.5" r="1.3" fill="#FFF"/>`;
    return `<svg viewBox="0 0 130 130">
      <circle cx="37" cy="43" r="12" fill="#C6926D" stroke="#8D5B4C" stroke-width="3"/>
      <circle cx="37" cy="43" r="6" fill="#F2C8A7"/>
      <circle cx="93" cy="43" r="12" fill="#C6926D" stroke="#8D5B4C" stroke-width="3"/>
      <circle cx="93" cy="43" r="6" fill="#F2C8A7"/>
      <path d="M34,126 C34,94 96,94 96,126 Z" fill="#C6926D" stroke="#8D5B4C" stroke-width="3"/>
      <polygon points="53,104 65,110 53,116" fill="#FFD166" stroke="#8D5B4C" stroke-width="2"/>
      <polygon points="77,104 65,110 77,116" fill="#FFD166" stroke="#8D5B4C" stroke-width="2"/>
      <ellipse cx="65" cy="69" rx="35" ry="30" fill="#D5A37D" stroke="#8D5B4C" stroke-width="3"/>
      <ellipse cx="65" cy="76" rx="14" ry="11" fill="#FFF3E4"/>
      ${eyes}
      <ellipse cx="40" cy="74" rx="6.5" ry="3.8" fill="#FF8FA3" opacity="0.8"/>
      <ellipse cx="90" cy="74" rx="6.5" ry="3.8" fill="#FF8FA3" opacity="0.8"/>
      <ellipse cx="65" cy="72" rx="4.5" ry="3" fill="#5C3A2E"/>
      <path d="M60,78 Q65,83 70,78" fill="none" stroke="#5C3A2E" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;
  }

  if (type === "shiba") {
    const eyes = isHappy
      ? `<path d="M46,68 Q51,62 56,68" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/><path d="M74,68 Q79,62 84,68" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/>`
      : `<circle cx="51" cy="67" r="4" fill="#5C3A2E"/><circle cx="79" cy="67" r="4" fill="#5C3A2E"/><circle cx="52.3" cy="65.5" r="1.3" fill="#FFF"/><circle cx="80.3" cy="65.5" r="1.3" fill="#FFF"/>`;
    return `<svg viewBox="0 0 130 130">
      <polygon points="32,54 36,22 57,41" fill="#F2B863" stroke="#8D5B4C" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="98,54 94,22 73,41" fill="#F2B863" stroke="#8D5B4C" stroke-width="3" stroke-linejoin="round"/>
      <path d="M35,126 C35,95 95,95 95,126 Z" fill="#F2B863" stroke="#8D5B4C" stroke-width="3"/>
      <ellipse cx="65" cy="69" rx="34" ry="29" fill="#F6C97E" stroke="#8D5B4C" stroke-width="3"/>
      <ellipse cx="65" cy="77" rx="22" ry="16" fill="#FFF8F0"/>
      <circle cx="51" cy="57" r="3" fill="#FFF8F0"/><circle cx="79" cy="57" r="3" fill="#FFF8F0"/>
      ${eyes}
      <ellipse cx="40" cy="76" rx="6" ry="3.5" fill="#FFB7C5" opacity="0.85"/>
      <ellipse cx="90" cy="76" rx="6" ry="3.5" fill="#FFB7C5" opacity="0.85"/>
      <ellipse cx="65" cy="73" rx="4" ry="2.8" fill="#5C3A2E"/>
      <path d="M59,79 Q65,85 71,79" fill="none" stroke="#5C3A2E" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`;
  }

  // Heart-Eyed VIP Character
  return `<svg viewBox="0 0 130 130">
    <polygon points="32,54 34,22 57,41" fill="#FFD166" stroke="#8D5B4C" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="98,54 96,22 73,41" fill="#FFD166" stroke="#8D5B4C" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="51,38 55,21 65,30 75,21 79,38" fill="#FFD166" stroke="#8D5B4C" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M34,126 C34,94 96,94 96,126 Z" fill="#FF8FA3" stroke="#8D5B4C" stroke-width="3"/>
    <ellipse cx="65" cy="70" rx="35" ry="29" fill="#FFE0A3" stroke="#8D5B4C" stroke-width="3"/>
    <ellipse cx="65" cy="77" rx="22" ry="16" fill="#FFF8F0"/>
    <path d="M49,71 C49,71 42,66 42,61.5 C42,59 44.5,57.5 46.8,59 C48,59.8 49,61 49,61 C49,61 50,59.8 51.2,59 C53.5,57.5 56,59 56,61.5 C56,66 49,71 49,71 Z" fill="#FF4D6D" stroke="#8D5B4C" stroke-width="1.6"/>
    <path d="M81,71 C81,71 74,66 74,61.5 C74,59 76.5,57.5 78.8,59 C80,59.8 81,61 81,61 C81,61 82,59.8 83.2,59 C85.5,57.5 88,59 88,61.5 C88,66 81,71 81,71 Z" fill="#FF4D6D" stroke="#8D5B4C" stroke-width="1.6"/>
    <ellipse cx="40" cy="76" rx="6.5" ry="3.8" fill="#FF8FA3" opacity="0.85"/>
    <ellipse cx="90" cy="76" rx="6.5" ry="3.8" fill="#FF8FA3" opacity="0.85"/>
    <ellipse cx="65" cy="74" rx="4" ry="2.8" fill="#5C3A2E"/>
    <path d="M58,80 Q65,87 72,80" fill="none" stroke="#5C3A2E" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`;
}

// ============================================================================
// PROCEDURAL WEB AUDIO ENGINE
// ============================================================================
class CozyAudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freqStart, freqEnd, duration, type = "sine", vol = 0.15, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, t + duration);
    }
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration + 0.02);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.03);
  }

  playPop() {
    this.playTone(360, 720, 0.09, "sine", 0.16);
  }

  playWhoosh() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.22);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.35;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(1120, now + 0.2);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.23);
  }

  playSizzle() {
    this.playWhoosh();
    this.playTone(220, 290, 0.1, "triangle", 0.1);
  }

  playIce() {
    this.playTone(1320, 1320, 0.1, "triangle", 0.1, 0);
    this.playTone(1760, 1760, 0.11, "triangle", 0.09, 0.045);
  }

  playCream() {
    this.playTone(480, 640, 0.11, "sine", 0.11);
  }

  playThud() {
    this.playTone(165, 65, 0.14, "triangle", 0.2);
  }

  playOops() {
    this.playTone(320, 290, 0.11, "sine", 0.13, 0);
    this.playTone(250, 220, 0.13, "sine", 0.13, 0.1);
  }

  playCashRegister() {
    // Cheerful coin ding-cha-ching!
    this.playTone(987.77, 987.77, 0.14, "sine", 0.14, 0);
    this.playTone(1318.51, 1318.51, 0.25, "sine", 0.16, 0.075);
    this.playTone(1567.98, 1567.98, 0.28, "triangle", 0.12, 0.14);
  }

  playUnlockFanfare() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, f, 0.22, "triangle", 0.14, i * 0.07);
    });
  }

  playVipAlert() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, f, 0.26, "triangle", 0.14, i * 0.095);
    });
  }

  playVictoryArpeggio() {
    [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
      this.playTone(f, f, 0.45, "sine", 0.15, i * 0.09);
    });
  }
}

const audioFX = new CozyAudioEngine();

// ============================================================================
// STATE
// ============================================================================
const state = {
  phase: "title", // 'title' | 'playing' | 'transition' | 'victory'
  day: 1,
  money: GAME_CONFIG.startingMoney,
  happiness: 100,
  servedToday: 0,
  spawnedToday: 0,
  unlockedMenuIds: new Set(),
  upgrades: {
    tipJar: false,
    fairyMusic: false,
    artisanWhisk: false,
  },
  seats: [null, null, null],
  selectedSeat: 0,
  activeStation: "drinks",
  shopFilter: "all",
  trayIngredients: new Set(),
  spawnTimer: 0.6,
  lastFrameTime: 0,
  liquidFillAnim: 0,
  vipSpawned: false,
  oopsTimeout: null,
};

function resetUnlockedMenu() {
  state.unlockedMenuIds = new Set(
    GAME_CONFIG.menuItems.filter((item) => item.unlockCost === 0).map((item) => item.id)
  );
}

// ============================================================================
// CANVAS PARTICLES
// ============================================================================
const bgParticles = [];
const trayParticles = [];
const fxParticles = [];

const bgCanvas = document.getElementById("bg-canvas");
const bgCtx = bgCanvas.getContext("2d");
const trayCanvas = document.getElementById("tray-canvas");
const trayCtx = trayCanvas.getContext("2d");
const fxCanvas = document.getElementById("fx-canvas");
const fxCtx = fxCanvas.getContext("2d");

function resizeCanvases() {
  const cafeUpper = bgCanvas.parentElement;
  if (cafeUpper) {
    bgCanvas.width = cafeUpper.clientWidth;
    bgCanvas.height = cafeUpper.clientHeight;
  }
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}

function spawnBgSparkle() {
  if (bgCanvas.width <= 0) return;
  const hasVip = state.seats.some((s) => s && s.isVip);
  bgParticles.push({
    kind: hasVip && Math.random() < 0.6 ? "heart" : "sparkle",
    x: Math.random() * bgCanvas.width,
    y: bgCanvas.height - 14 - Math.random() * 20,
    vx: (Math.random() - 0.5) * 14,
    vy: -18 - Math.random() * 18,
    size: 7 + Math.random() * 6,
    alpha: 0.55,
    life: 0,
    maxLife: 2.0 + Math.random() * 1.1,
  });
}

function spawnTraySplash(color) {
  for (let i = 0; i < 10; i++) {
    trayParticles.push({
      x: 105 + (Math.random() - 0.5) * 56,
      y: 95 + Math.random() * 30,
      vx: (Math.random() - 0.5) * 80,
      vy: -35 - Math.random() * 55,
      r: 2.5 + Math.random() * 3,
      color,
      life: 0,
      maxLife: 0.55 + Math.random() * 0.2,
    });
  }
}

function spawnFloatingText(x, y, text, color = "#D97706") {
  const safeX = Math.max(85, Math.min((fxCanvas.width || window.innerWidth) - 85, x));
  const safeY = Math.max(55, y);
  fxParticles.push({
    kind: "text",
    x: safeX,
    y: safeY,
    vx: 0,
    vy: -52,
    text,
    color,
    life: 0,
    maxLife: 1.35,
  });
}

function spawnServeBurst(x, y, isVip = false) {
  const count = isVip ? 30 : 16;
  const palette = ["#FFD166", "#FFB7C5", "#A8D5BA", "#FF8FA3", "#FFF8F0"];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
    const speed = 55 + Math.random() * 130;
    fxParticles.push({
      kind: i % 3 === 0 ? "heart" : i % 3 === 1 ? "coin" : "confetti",
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 35,
      size: 6 + Math.random() * 5,
      color: palette[i % palette.length],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 8,
      life: 0,
      maxLife: 1.05 + Math.random() * 0.45,
      gravity: 120,
    });
  }
}

function spawnVictoryCelebration() {
  const palette = ["#FFB7C5", "#FFD166", "#A8D5BA", "#FF6B8B", "#8ECAE6"];
  for (let i = 0; i < 95; i++) {
    const fromLeft = i % 2 === 0;
    fxParticles.push({
      kind: i % 4 === 0 ? "heart" : "confetti",
      x: fromLeft ? fxCanvas.width * 0.2 : fxCanvas.width * 0.8,
      y: fxCanvas.height * 0.65,
      vx: (fromLeft ? 1 : -1) * (70 + Math.random() * 240) + (Math.random() - 0.5) * 120,
      vy: -220 - Math.random() * 260,
      size: 7 + Math.random() * 6,
      color: palette[i % palette.length],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 10,
      life: 0,
      maxLife: 2.5 + Math.random() * 1.1,
      gravity: 270,
    });
  }
}

function drawHeart(ctx, x, y, size, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;
  ctx.translate(x, y);
  ctx.beginPath();
  const s = size * 0.5;
  ctx.moveTo(0, s * 0.65);
  ctx.bezierCurveTo(-s * 1.3, -s * 0.3, -s * 0.65, -s * 1.3, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.65, -s * 1.3, s * 1.3, -s * 0.3, 0, s * 0.65);
  ctx.fill();
  ctx.restore();
}

let bgSparkleTimer = 0;
function updateCanvases(dt, nowSec) {
  // 1. Background Canvas
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  bgSparkleTimer += dt;
  if (bgSparkleTimer > 0.45) {
    bgSparkleTimer = 0;
    spawnBgSparkle();
  }
  for (let i = bgParticles.length - 1; i >= 0; i--) {
    const p = bgParticles[i];
    p.life += dt;
    if (p.life >= p.maxLife) {
      bgParticles.splice(i, 1);
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const t = p.life / p.maxLife;
    if (p.kind === "heart") {
      drawHeart(bgCtx, p.x, p.y, p.size * 1.2, "#FF758F", p.alpha * (1 - t));
    } else {
      bgCtx.save();
      bgCtx.globalAlpha = p.alpha * (1 - t);
      bgCtx.fillStyle = "#FFFDF9";
      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
      bgCtx.fill();
      bgCtx.restore();
    }
  }

  // 2. Center Tray Liquid Wave & Splash Particles
  trayCtx.clearRect(0, 0, trayCanvas.width, trayCanvas.height);
  const activeBase = getActiveDrinkBase();
  const targetFill = state.activeStation === "drinks" && activeBase ? 1 : 0;
  state.liquidFillAnim += (targetFill - state.liquidFillAnim) * Math.min(1, dt * 8);

  const liquidGroup = document.getElementById("tray-liquid-group");
  const liquidRect = document.getElementById("tray-liquid-rect");
  const liquidWave = document.getElementById("tray-liquid-wave");
  if (liquidGroup && liquidRect && liquidWave) {
    if (state.liquidFillAnim > 0.02 && activeBase) {
      const base = INGREDIENTS[activeBase];
      liquidGroup.classList.remove("hidden");
      const topY = 204 - state.liquidFillAnim * 120;
      const sway = Math.sin(nowSec * 3.6) * 3.5;
      liquidRect.setAttribute("y", String(topY + 4));
      liquidRect.setAttribute("fill", base.color);
      liquidWave.setAttribute("fill", base.waveColor);
      liquidWave.setAttribute(
        "d",
        `M50,${topY} Q78,${topY - 5 + sway} 105,${topY} T160,${topY} L160,${topY + 14} L50,${topY + 14} Z`
      );
    } else {
      liquidGroup.classList.add("hidden");
    }
  }

  for (let i = trayParticles.length - 1; i >= 0; i--) {
    const p = trayParticles[i];
    p.life += dt;
    if (p.life >= p.maxLife) {
      trayParticles.splice(i, 1);
      continue;
    }
    p.vy += 220 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    trayCtx.save();
    trayCtx.globalAlpha = 1 - p.life / p.maxLife;
    trayCtx.fillStyle = p.color;
    trayCtx.beginPath();
    trayCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    trayCtx.fill();
    trayCtx.restore();
  }

  // 3. Fullscreen FX Canvas
  fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  for (let i = fxParticles.length - 1; i >= 0; i--) {
    const p = fxParticles[i];
    p.life += dt;
    if (p.life >= p.maxLife) {
      fxParticles.splice(i, 1);
      continue;
    }
    const t = p.life / p.maxLife;
    if (p.gravity) p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;

    if (p.kind === "text") {
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, 1 - t * 0.8);
      fxCtx.font = "900 20px 'Quicksand', 'Nunito', 'Segoe UI', sans-serif";
      fxCtx.textAlign = "center";
      fxCtx.lineWidth = 4;
      fxCtx.strokeStyle = "#FFFDF9";
      fxCtx.strokeText(p.text, p.x, p.y);
      fxCtx.fillStyle = p.color;
      fxCtx.fillText(p.text, p.x, p.y);
      fxCtx.restore();
    } else if (p.kind === "heart") {
      drawHeart(fxCtx, p.x, p.y, p.size * 1.4, p.color, 1 - t);
    } else if (p.kind === "coin") {
      fxCtx.save();
      fxCtx.globalAlpha = 1 - t;
      fxCtx.fillStyle = "#FFD166";
      fxCtx.strokeStyle = "#C98A2B";
      fxCtx.lineWidth = 1.8;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.stroke();
      fxCtx.restore();
    } else {
      p.rot += p.vrot * dt;
      fxCtx.save();
      fxCtx.globalAlpha = 1 - t;
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = p.color;
      fxCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      fxCtx.restore();
    }
  }
}

// ============================================================================
// DOM REFERENCES
// ============================================================================
const dom = {
  hudCafeName: document.getElementById("hud-cafe-name"),
  hudDay: document.getElementById("hud-day"),
  hudGoalText: document.getElementById("hud-goal-text"),
  hudGoalFill: document.getElementById("hud-goal-fill"),
  hudMoneyPill: document.getElementById("hud-money-pill"),
  hudMoney: document.getElementById("hud-money"),
  hudLovePill: document.getElementById("hud-love-pill"),
  hudLove: document.getElementById("hud-love"),
  btnMenu: document.getElementById("btn-menu"),
  menuUnlockBadge: document.getElementById("menu-unlock-badge"),
  btnUpgrades: document.getElementById("btn-upgrades"),
  btnSound: document.getElementById("btn-sound"),
  soundIcon: document.getElementById("sound-icon"),
  fairyBulbs: document.getElementById("fairy-bulbs"),
  vipWarningBanner: document.getElementById("vip-warning-banner"),
  seatsGrid: document.getElementById("seats-grid"),
  oopsToast: document.getElementById("oops-toast"),

  leftGroup1Title: document.getElementById("left-group1-title"),
  leftGrid1: document.getElementById("left-grid-1"),
  leftGroup2Title: document.getElementById("left-group2-title"),
  leftGrid2: document.getElementById("left-grid-2"),
  rightGroupTitle: document.getElementById("right-group-title"),
  rightGrid: document.getElementById("right-grid"),
  stationTipText: document.getElementById("station-tip-text"),

  targetSeatChip: document.getElementById("target-seat-chip"),
  trayTags: document.getElementById("tray-tags"),
  trayWrapper: document.getElementById("tray-wrapper"),
  traySvgHost: document.getElementById("tray-svg-host"),
  btnTrash: document.getElementById("btn-trash"),
  btnServe: document.getElementById("btn-serve"),

  titleOverlay: document.getElementById("title-overlay"),
  titleWelcomePlayer: document.getElementById("title-welcome-player"),
  titleCafeName: document.getElementById("title-cafe-name"),
  btnStart: document.getElementById("btn-start"),

  dayBannerOverlay: document.getElementById("day-banner-overlay"),
  dayModalBadge: document.getElementById("day-modal-badge"),
  dayModalTitle: document.getElementById("day-modal-title"),
  dayModalDesc: document.getElementById("day-modal-desc"),
  dayModalSummary: document.getElementById("day-modal-summary"),
  btnDayShop: document.getElementById("btn-day-shop"),
  btnDayContinue: document.getElementById("btn-day-continue"),

  menuModal: document.getElementById("menu-modal"),
  shopMoneyPill: document.getElementById("shop-money-pill"),
  shopTabs: document.getElementById("shop-tabs"),
  menuBody: document.getElementById("menu-body"),
  btnCloseMenu: document.getElementById("btn-close-menu"),

  upgradesModal: document.getElementById("upgrades-modal"),
  upgradesMoneyPill: document.getElementById("upgrades-money-pill"),
  upgradesBody: document.getElementById("upgrades-body"),
  btnCloseUpgrades: document.getElementById("btn-close-upgrades"),

  victoryOverlay: document.getElementById("victory-overlay"),
  victoryStars: document.getElementById("victory-stars"),
  victoryMoney: document.getElementById("victory-money"),
  victoryLove: document.getElementById("victory-love"),
  letterToPlayer: document.getElementById("letter-to-player"),
  letterSecretMessage: document.getElementById("letter-secret-message"),
  letterFromCafe: document.getElementById("letter-from-cafe"),
  btnPlayAgain: document.getElementById("btn-play-again"),
};

// ============================================================================
// CENTER PREP TRAY SVG BUILDERS (Drinks, Pancakes, Cakes)
// ============================================================================
function getActiveDrinkBase() {
  for (const id of state.trayIngredients) {
    if (INGREDIENTS[id] && INGREDIENTS[id].role === "drink_base") return id;
  }
  return null;
}

function getActiveByRole(role) {
  for (const id of state.trayIngredients) {
    if (INGREDIENTS[id] && INGREDIENTS[id].role === role) return id;
  }
  return null;
}

function renderCenterTrayVisual() {
  const has = (id) => state.trayIngredients.has(id);

  if (state.activeStation === "drinks") {
    const hasCup = has("boba_cup");
    const cupOpacity = hasCup ? "1" : "0.35";
    const cupDash = hasCup ? "none" : "5,4";
    dom.traySvgHost.innerHTML = `
      <svg viewBox="0 0 210 230" aria-label="Boba Drink Prep">
        <defs>
          <clipPath id="tray-cup-clip">
            <path d="M57,54 L153,54 L141,196 Q139,206 127,206 L83,206 Q71,206 69,196 Z" />
          </clipPath>
        </defs>

        <!-- Straw -->
        <g class="${has("straw") ? "" : "hidden"}">
          <path d="M123,8 L111,72 L122,72 L134,10 Z" fill="#FF8FA3" stroke="#8D5B4C" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M124,18 L132,20 M121,31 L129,33 M118,44 L126,46" stroke="#FFF8F0" stroke-width="2.6" stroke-linecap="round"/>
        </g>

        <!-- Glass Backing -->
        <path d="M55,52 L155,52 L143,197 Q141,208 127,208 L83,208 Q69,208 67,197 Z" fill="#FFFDF9" fill-opacity="0.58" />

        <g clip-path="url(#tray-cup-clip)">
          <!-- Brown Sugar Stripes -->
          <g class="${has("brown_sugar") ? "" : "hidden"}">
            <path d="M59,84 Q71,104 63,134 Q77,154 67,186" fill="none" stroke="#7A4428" stroke-width="5.5" stroke-linecap="round"/>
            <path d="M147,80 Q135,110 145,140 Q131,168 140,192" fill="none" stroke="#7A4428" stroke-width="5" stroke-linecap="round"/>
            <ellipse cx="105" cy="204" rx="34" ry="7" fill="#6D3B22" opacity="0.8"/>
          </g>

          <!-- Animated Liquid -->
          <g id="tray-liquid-group" class="hidden">
            <rect id="tray-liquid-rect" x="50" y="84" width="110" height="130" fill="#FFB7C5" />
            <path id="tray-liquid-wave" d="M50,84 Q78,79 105,84 T160,84 L160,98 L50,98 Z" fill="#FFD2DC" />
          </g>

          <!-- Tapioca Pearls -->
          <g class="${has("pearls") ? "" : "hidden"}">
            <circle cx="77" cy="195" r="7" fill="#3B231A"/><circle cx="93" cy="197" r="7" fill="#2E1A12"/>
            <circle cx="109" cy="194" r="7" fill="#3B231A"/><circle cx="125" cy="196" r="7" fill="#2E1A12"/>
            <circle cx="85" cy="182" r="6.5" fill="#3B231A"/><circle cx="102" cy="183" r="6.5" fill="#2E1A12"/>
            <circle cx="119" cy="183" r="6.5" fill="#3B231A"/>
          </g>

          <!-- Popping Boba -->
          <g class="${has("popping_boba") ? "" : "hidden"}">
            <circle cx="78" cy="194" r="6.8" fill="#FF758F"/><circle cx="95" cy="196" r="6.8" fill="#FFB703"/>
            <circle cx="112" cy="194" r="6.8" fill="#FF758F"/><circle cx="129" cy="195" r="6.5" fill="#FB8500"/>
            <circle cx="87" cy="181" r="6.2" fill="#FFB703"/><circle cx="105" cy="182" r="6.2" fill="#FF758F"/>
          </g>

          <!-- Ice Cubes -->
          <g class="${has("ice") ? "" : "hidden"}">
            <rect x="70" y="84" width="22" height="20" rx="5" transform="rotate(-12 81 94)" fill="#E3F6FF" fill-opacity="0.8" stroke="#FFF" stroke-width="2"/>
            <rect x="104" y="80" width="23" height="21" rx="5" transform="rotate(11 115 90)" fill="#D5F1FF" fill-opacity="0.8" stroke="#FFF" stroke-width="2"/>
            <rect x="87" y="103" width="21" height="19" rx="5" transform="rotate(5 97 112)" fill="#E3F6FF" fill-opacity="0.72" stroke="#FFF" stroke-width="2"/>
          </g>
        </g>

        <!-- Cup Rim & Outline -->
        <g opacity="${cupOpacity}">
          <path d="M55,52 L155,52 L143,197 Q141,208 127,208 L83,208 Q69,208 67,197 Z" fill="none" stroke="#8D5B4C" stroke-width="3.2" stroke-dasharray="${cupDash}" stroke-linejoin="round"/>
          <rect x="49" y="44" width="112" height="11" rx="5.5" fill="#FFF8F0" stroke="#8D5B4C" stroke-width="2.8" stroke-dasharray="${cupDash}"/>
          <circle cx="89" cy="144" r="3" fill="#5C3A2E"/><circle cx="121" cy="144" r="3" fill="#5C3A2E"/>
          <path d="M100,148 Q105,154 110,148" fill="none" stroke="#5C3A2E" stroke-width="2.3" stroke-linecap="round"/>
        </g>

        <!-- Whipped Cream -->
        <g class="${has("whipped_cream") ? "" : "hidden"}">
          <path d="M57,48 C57,33 73,29 79,33 C81,20 97,14 105,10 C117,16 129,22 131,33 C139,29 153,35 153,48 Z" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.5" stroke-linejoin="round"/>
        </g>

        <!-- Cookie Crumble -->
        <g class="${has("cookie_crumble") ? "" : "hidden"}">
          <circle cx="81" cy="43" r="3.5" fill="#6F4332"/><circle cx="97" cy="36" r="4" fill="#8D5B4C"/>
          <circle cx="113" cy="38" r="3.5" fill="#593224"/><circle cx="127" cy="44" r="3.5" fill="#6F4332"/>
          <rect x="99" y="24" width="11" height="7" rx="2" transform="rotate(-14 104 27)" fill="#6F4332"/>
        </g>
      </svg>`;
  } else if (state.activeStation === "pancakes") {
    const baseId = getActiveByRole("pancake_base");
    const base = baseId ? INGREDIENTS[baseId] : null;
    dom.traySvgHost.innerHTML = `
      <svg viewBox="0 0 210 230" aria-label="Pancake Stack Prep">
        <!-- Ceramic Plate -->
        <ellipse cx="105" cy="186" rx="82" ry="20" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="3"/>
        <ellipse cx="105" cy="184" rx="64" ry="13" fill="#FFF0F3" stroke="#FFB7C5" stroke-width="2"/>

        ${
          base
            ? `
          <ellipse cx="105" cy="170" rx="56" ry="15" fill="${base.edgeColor}" stroke="#5C3A2E" stroke-width="2.5"/>
          <ellipse cx="105" cy="166" rx="56" ry="14" fill="${base.color}" stroke="#5C3A2E" stroke-width="2"/>
          <ellipse cx="105" cy="148" rx="53" ry="14" fill="${base.edgeColor}" stroke="#5C3A2E" stroke-width="2.5"/>
          <ellipse cx="105" cy="144" rx="53" ry="13.5" fill="${base.color}" stroke="#5C3A2E" stroke-width="2"/>
          <ellipse cx="105" cy="126" rx="49" ry="13.5" fill="${base.edgeColor}" stroke="#5C3A2E" stroke-width="2.5"/>
          <ellipse cx="105" cy="122" rx="49" ry="13" fill="${base.color}" stroke="#5C3A2E" stroke-width="2"/>
        `
            : `<text x="105" y="160" text-anchor="middle" fill="#C69C84" font-size="12" font-weight="800">Pick a Pancake Stack!</text>`
        }

        <!-- Maple Syrup -->
        <g class="${has("maple_syrup") ? "" : "hidden"}">
          <path d="M64,122 Q105,112 146,122 Q150,136 138,136 Q131,152 124,136 Q114,162 105,137 Q94,154 84,136 Q71,148 64,122 Z" fill="#D97B29" fill-opacity="0.88" stroke="#9C4E12" stroke-width="2"/>
        </g>

        <!-- Berry Compote -->
        <g class="${has("berry_compote") ? "" : "hidden"}">
          <circle cx="82" cy="116" r="8" fill="#FF5D8F" stroke="#8D5B4C" stroke-width="2"/>
          <circle cx="128" cy="118" r="7.5" fill="#5D78C9" stroke="#485B9C" stroke-width="2"/>
          <circle cx="100" cy="123" r="7" fill="#FF758F" stroke="#8D5B4C" stroke-width="2"/>
          <circle cx="115" cy="114" r="6.5" fill="#5D78C9" stroke="#485B9C" stroke-width="2"/>
        </g>

        <!-- Banana Slices -->
        <g class="${has("banana_slices") ? "" : "hidden"}">
          <ellipse cx="78" cy="126" rx="10" ry="6" fill="#FFE680" stroke="#C89F38" stroke-width="2"/>
          <ellipse cx="132" cy="125" rx="10" ry="6" fill="#FFE680" stroke="#C89F38" stroke-width="2"/>
          <ellipse cx="105" cy="128" rx="10" ry="6" fill="#FFE680" stroke="#C89F38" stroke-width="2"/>
        </g>

        <!-- Honey Butter -->
        <g class="${has("honey_butter") ? "" : "hidden"}">
          <rect x="91" y="102" width="28" height="16" rx="4" fill="#FFD166" stroke="#8D5B4C" stroke-width="2.2"/>
        </g>

        <!-- Whipped Cream -->
        <g class="${has("whipped_cream") ? "" : "hidden"}">
          <path d="M80,112 C80,98 92,94 97,96 C99,84 105,78 109,84 C115,88 119,94 121,98 C126,96 132,102 130,112 Z" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.2" stroke-linejoin="round"/>
        </g>

        <!-- Powdered Sugar -->
        <g class="${has("powdered_sugar") ? "" : "hidden"}">
          <circle cx="76" cy="118" r="2.5" fill="#FFFDF9"/><circle cx="92" cy="111" r="2.8" fill="#FFFDF9"/>
          <circle cx="118" cy="112" r="2.5" fill="#FFFDF9"/><circle cx="134" cy="119" r="2.8" fill="#FFFDF9"/>
          <circle cx="105" cy="116" r="2.5" fill="#FFFDF9"/><circle cx="88" cy="124" r="2" fill="#FFFDF9"/>
        </g>
      </svg>`;
  } else {
    // Cakes & Bakery
    const baseId = getActiveByRole("cake_base");
    const base = baseId ? INGREDIENTS[baseId] : null;
    const frostId = getActiveByRole("frosting");
    const frostColor =
      frostId === "strawberry_frosting"
        ? "#FFB7C5"
        : frostId === "vanilla_glaze"
        ? "#FFFDF9"
        : frostId === "ganache"
        ? "#5C372A"
        : null;

    dom.traySvgHost.innerHTML = `
      <svg viewBox="0 0 210 230" aria-label="Cake and Pastry Prep">
        <!-- Pastel Cake Stand -->
        <rect x="95" y="182" width="20" height="22" rx="4" fill="#FFE4EA" stroke="#8D5B4C" stroke-width="2.5"/>
        <ellipse cx="105" cy="204" rx="40" ry="8" fill="#FFB7C5" stroke="#8D5B4C" stroke-width="2.5"/>
        <ellipse cx="105" cy="180" rx="76" ry="16" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.8"/>

        ${
          base
            ? baseId === "choco_tart"
              ? `
                <path d="M52,142 L158,142 L144,176 L66,176 Z" fill="#C98A5B" stroke="#5C3A2E" stroke-width="2.8" stroke-linejoin="round"/>
                <ellipse cx="105" cy="142" rx="53" ry="14" fill="${base.topColor}" stroke="#5C3A2E" stroke-width="2.5"/>
              `
              : `
                <polygon points="50,126 154,96 154,164 50,178" fill="${base.sideColor}" stroke="#5C3A2E" stroke-width="2.8" stroke-linejoin="round"/>
                <polygon points="50,126 112,86 154,96 92,136" fill="${base.topColor}" stroke="#5C3A2E" stroke-width="2.6" stroke-linejoin="round"/>
                <line x1="52" y1="152" x2="152" y2="130" stroke="#FFF8F0" stroke-width="4" opacity="0.85"/>
              `
            : `<text x="105" y="156" text-anchor="middle" fill="#C69C84" font-size="12" font-weight="800">Pick a Cake or Tart!</text>`
        }

        ${
          frostColor
            ? `
              <path d="M68,124 C68,104 86,98 95,104 C98,90 112,88 118,98 C128,96 142,106 138,122 Q124,132 114,122 Q102,134 90,122 Q78,132 68,124 Z" fill="${frostColor}" stroke="#8D5B4C" stroke-width="2.4" stroke-linejoin="round"/>
            `
            : ""
        }

        <!-- Fresh Strawberry -->
        <g class="${has("fresh_strawberry") ? "" : "hidden"}">
          <path d="M105,102 C94,95 93,80 100,76 C104,74 106,74 110,76 C117,80 116,95 105,102 Z" fill="#FF5D8F" stroke="#8D5B4C" stroke-width="2.2"/>
          <path d="M97,75 L105,69 L113,75 L105,78 Z" fill="#6BB388" stroke="#4A8B64" stroke-width="1.6"/>
        </g>

        <!-- Choco Curls -->
        <g class="${has("choco_curl") ? "" : "hidden"}">
          <path d="M84,110 C82,96 96,90 104,98 C108,102 102,112 94,108" fill="none" stroke="#4A2A1E" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M112,108 C114,96 126,94 130,103" fill="none" stroke="#6F4332" stroke-width="4.5" stroke-linecap="round"/>
        </g>

        <!-- Gold Sparkles -->
        <g class="${has("gold_sprinkles") ? "" : "hidden"}">
          <polygon points="84,96 86,101 91,101 87,104 88,109 84,106 80,109 81,104 77,101 82,101" fill="#FFD166" stroke="#C98A2B" stroke-width="1.2"/>
          <circle cx="128" cy="100" r="3.5" fill="#FFD166" stroke="#C98A2B" stroke-width="1.2"/>
          <circle cx="118" cy="118" r="3" fill="#FFB7C5"/>
          <circle cx="96" cy="122" r="3" fill="#FFD166"/>
        </g>
      </svg>`;
  }
}

// ============================================================================
// UI RENDERING: HUD, SEATS, WORKSTATION, SHOP & UPGRADES
// ============================================================================
function canAffordAnyLockedMenuItem() {
  return GAME_CONFIG.menuItems.some(
    (item) => !state.unlockedMenuIds.has(item.id) && state.money >= item.unlockCost
  );
}

function updateHud() {
  const dayInfo = DAY_CONFIG[state.day];
  const sym = GAME_CONFIG.currencySymbol;
  dom.hudDay.textContent = `Day ${state.day} / 3`;
  dom.hudGoalText.textContent = `${state.servedToday} / ${dayInfo.goal}`;
  dom.hudGoalFill.style.width = `${Math.min(100, (state.servedToday / dayInfo.goal) * 100)}%`;

  dom.hudMoney.textContent = `${sym}${state.money}`;
  dom.hudLove.textContent = `${Math.round(state.happiness)}%`;
  dom.shopMoneyPill.textContent = `🪙 ${sym}${state.money}`;
  dom.upgradesMoneyPill.textContent = `🪙 ${sym}${state.money}`;

  const hasAffordable = canAffordAnyLockedMenuItem();
  dom.btnMenu.classList.toggle("has-affordable", hasAffordable);
  dom.menuUnlockBadge.classList.toggle("hidden", !hasAffordable);
}

function buildFairyLights() {
  const colors = ["#FFD166", "#FFB7C5", "#A8D5BA", "#FFE5B4"];
  dom.fairyBulbs.innerHTML = "";
  for (let i = 0; i < 16; i++) {
    const bulb = document.createElement("div");
    bulb.className = "fairy-bulb";
    const c = colors[i % colors.length];
    bulb.style.background = c;
    bulb.style.boxShadow = `0 0 10px ${c}, 0 0 16px ${c}`;
    dom.fairyBulbs.appendChild(bulb);
  }
}

function renderSeats() {
  const sym = GAME_CONFIG.currencySymbol;
  dom.seatsGrid.innerHTML = "";

  state.seats.forEach((seat, idx) => {
    const slot = document.createElement("div");
    const isSelected = idx === state.selectedSeat && seat !== null;
    slot.className = `seat-slot ${seat ? "is-occupied" : "is-empty"} ${isSelected ? "is-selected" : ""}`;

    if (!seat) {
      slot.innerHTML = `<div class="seat-empty-sign">Seat ${idx + 1}</div>`;
    } else {
      const pct = Math.max(0, (seat.patience / seat.maxPatience) * 100);
      const barColor = pct > 55 ? "#5EC27B" : pct > 25 ? "#FFD166" : "#F27D7D";
      const matchStation = state.activeStation === seat.order.category;

      slot.innerHTML = `
        <div class="seat-customer ${seat.animClass || ""}">
          <div class="seat-bubble ${seat.isVip ? "is-vip" : ""}">
            <div class="seat-bubble-top">
              <span class="seat-item-name">${seat.order.displayName}</span>
              <span class="seat-price-tag">${sym}${seat.order.price}</span>
            </div>
            <div class="seat-icons-row">
              ${seat.order.ingredients
                .map((ingId) => {
                  const matched = matchStation && state.trayIngredients.has(ingId);
                  return `<div class="mini-ing-chip ${matched ? "is-matched" : ""}" title="${INGREDIENTS[ingId].name}">${getIngredientSVG(ingId)}</div>`;
                })
                .join("")}
            </div>
            <div class="patience-track">
              <div class="patience-fill" style="width:${pct}%;background-color:${barColor};"></div>
            </div>
          </div>

          <div class="seat-avatar-wrap">
            ${seat.isVip ? `<div class="vip-aura"></div>` : ""}
            <div class="seat-avatar ${seat.mood === "happy" ? "happy-hop" : ""}">${getCustomerSVG(seat.avatar, seat.mood)}</div>
            ${seat.emote ? `<div class="seat-emote">${seat.emote}</div>` : ""}
          </div>
          ${isSelected ? `<div class="seat-selected-pill">Selected</div>` : ""}
        </div>
      `;

      slot.addEventListener("click", () => selectSeat(idx));
    }

    dom.seatsGrid.appendChild(slot);
  });

  updateTargetChip();
}

function updateSeatPatienceVisualsOnly() {
  const slots = dom.seatsGrid.querySelectorAll(".seat-slot");
  state.seats.forEach((seat, idx) => {
    if (!seat || !slots[idx]) return;
    const fill = slots[idx].querySelector(".patience-fill");
    if (!fill) return;
    const pct = Math.max(0, (seat.patience / seat.maxPatience) * 100);
    fill.style.width = `${pct}%`;
    fill.style.backgroundColor = pct > 55 ? "#5EC27B" : pct > 25 ? "#FFD166" : "#F27D7D";
  });
}

function updateTargetChip() {
  const seat = state.seats[state.selectedSeat];
  if (!seat) {
    dom.targetSeatChip.textContent = "Waiting for customer...";
  } else {
    dom.targetSeatChip.textContent = `Seat ${state.selectedSeat + 1}: ${seat.order.displayName}`;
  }
}

function selectSeat(idx) {
  const seat = state.seats[idx];
  if (!seat) return;
  state.selectedSeat = idx;
  // Smooth UX: if prep tray is empty, jump straight to that customer's station tab
  if (state.trayIngredients.size === 0 && state.activeStation !== seat.order.category) {
    setStationTab(seat.order.category);
  } else {
    renderSeats();
  }
}

function setStationTab(station) {
  state.activeStation = station;
  document.querySelectorAll(".station-tab").forEach((tab) => {
    const active = tab.dataset.station === station;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  state.trayIngredients.clear();
  renderStationPalettes();
  syncTrayVisuals();
  renderSeats();
}

function renderStationPalettes() {
  const cfg = STATION_CONFIG[state.activeStation];
  dom.leftGroup1Title.textContent = cfg.left1Title;
  dom.leftGroup2Title.textContent = cfg.left2Title;
  dom.rightGroupTitle.textContent = cfg.rightTitle;
  dom.stationTipText.textContent = cfg.tip;

  const populate = (container, ids) => {
    container.innerHTML = "";
    ids.forEach((id) => {
      const ing = INGREDIENTS[id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ing-btn";
      btn.dataset.ingredient = id;
      btn.innerHTML = `
        <div class="ing-icon-wrap">${getIngredientSVG(id)}</div>
        <span class="ing-label">${ing.name}</span>
      `;
      btn.addEventListener("click", () => handleIngredientClick(id));
      container.appendChild(btn);
    });
  };

  populate(dom.leftGrid1, cfg.left1Ids);
  populate(dom.leftGrid2, cfg.left2Ids);
  populate(dom.rightGrid, cfg.rightIds);
}

function syncTrayVisuals() {
  renderCenterTrayVisual();

  document.querySelectorAll(".ing-btn").forEach((btn) => {
    btn.classList.toggle("is-in-tray", state.trayIngredients.has(btn.dataset.ingredient));
  });

  if (state.trayIngredients.size === 0) {
    dom.trayTags.innerHTML = `<span class="tray-tag-empty">Tap ingredients to prep!</span>`;
  } else {
    dom.trayTags.innerHTML = Array.from(state.trayIngredients)
      .map((id) => `<span class="tray-tag-pill">${INGREDIENTS[id].short}</span>`)
      .join("");
  }

  // Highlight matched icons on seats
  renderSeats();
}

function handleIngredientClick(id) {
  if (state.phase !== "playing") return;
  const ing = INGREDIENTS[id];
  if (!ing) return;

  if (state.trayIngredients.has(id)) {
    state.trayIngredients.delete(id);
    audioFX.playPop();
  } else {
    // Replace mutually exclusive base roles cleanly
    const exclusiveRoles = ["drink_base", "pancake_base", "cake_base", "frosting"];
    if (exclusiveRoles.includes(ing.role)) {
      const prev = getActiveByRole(ing.role);
      if (prev) state.trayIngredients.delete(prev);
    }
    state.trayIngredients.add(id);

    if (ing.sound === "whoosh") {
      audioFX.playWhoosh();
      spawnTraySplash(ing.color || "#FFD166");
    } else if (ing.sound === "sizzle") {
      audioFX.playSizzle();
      spawnTraySplash(ing.color || "#F3C37A");
    } else if (ing.sound === "ice") {
      audioFX.playIce();
      spawnTraySplash("#D8F3FF");
    } else if (ing.sound === "cream") {
      audioFX.playCream();
    } else {
      audioFX.playPop();
      spawnTraySplash("#FFD166");
    }
  }

  dom.trayWrapper.classList.remove("bounce-pop");
  void dom.trayWrapper.offsetWidth;
  dom.trayWrapper.classList.add("bounce-pop");

  syncTrayVisuals();
}

function clearTray(playSound = true) {
  if (state.trayIngredients.size > 0 && playSound) audioFX.playThud();
  state.trayIngredients.clear();
  syncTrayVisuals();
}

// ============================================================================
// MENU & UNLOCK SHOP MODAL
// ============================================================================
function renderMenuShop() {
  const sym = GAME_CONFIG.currencySymbol;
  const categories = [
    { key: "drinks", label: "🧋 Drinks & Boba" },
    { key: "pancakes", label: "🥞 Pancakes" },
    { key: "cakes", label: "🍰 Cakes & Bakery" },
  ];

  const visibleCats =
    state.shopFilter === "all"
      ? categories
      : categories.filter((c) => c.key === state.shopFilter);

  dom.menuBody.innerHTML = visibleCats
    .map((cat) => {
      const items = GAME_CONFIG.menuItems.filter((item) => item.category === cat.key);
      return `
        <div>
          <div class="menu-section-title">${cat.label}</div>
          <div class="menu-items-grid">
            ${items
              .map((item) => {
                const unlocked = state.unlockedMenuIds.has(item.id);
                const missing = Math.max(0, item.unlockCost - state.money);
                const canAfford = state.money >= item.unlockCost;
                const leadIcon = item.ingredients[1] || item.ingredients[0];

                return `
                  <div class="shop-item-card ${unlocked ? "is-unlocked" : "is-locked"}">
                    <div class="shop-item-top">
                      <div class="shop-item-title-wrap">
                        <div class="ing-icon-wrap" style="width:30px;height:30px;">${getIngredientSVG(leadIcon)}</div>
                        <span class="shop-item-name">${item.displayName}</span>
                      </div>
                      ${
                        unlocked
                          ? `<span class="shop-badge-unlocked">✓ Unlocked</span>`
                          : `<span class="shop-badge-locked">🔒 Locked</span>`
                      }
                    </div>
                    <div class="shop-ing-preview">
                      ${item.ingredients
                        .map(
                          (ingId) => `
                            <span class="shop-ing-pill">
                              ${getIngredientSVG(ingId)}
                              <span>${INGREDIENTS[ingId].short}</span>
                            </span>`
                        )
                        .join("")}
                    </div>
                    <div class="shop-item-footer">
                      <span class="shop-payout">Pays ${sym}${item.price} + tips</span>
                      ${
                        unlocked
                          ? `<span class="shop-payout" style="color:var(--sage-deep);">On Menu!</span>`
                          : `<button type="button" class="shop-unlock-btn" data-unlock-id="${item.id}" ${
                              canAfford ? "" : "disabled"
                            }>${
                              canAfford
                                ? `Unlock (${sym}${item.unlockCost})`
                                : `Need ${sym}${missing} more`
                            }</button>`
                      }
                    </div>
                  </div>`;
              })
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");

  dom.menuBody.querySelectorAll("[data-unlock-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = btn.dataset.unlockId;
      unlockMenuItem(id, e.currentTarget);
    });
  });
}

function unlockMenuItem(itemId, buttonEl) {
  const item = GAME_CONFIG.menuItems.find((m) => m.id === itemId);
  if (!item || state.unlockedMenuIds.has(itemId)) return;
  if (state.money < item.unlockCost) return;

  state.money -= item.unlockCost;
  state.unlockedMenuIds.add(itemId);
  audioFX.playUnlockFanfare();

  if (buttonEl) {
    const r = buttonEl.getBoundingClientRect();
    spawnServeBurst(r.left + r.width / 2, r.top, false);
    spawnFloatingText(r.left + r.width / 2, r.top - 10, `Unlocked ${item.displayName}! ✨`, "#4E9A6E");
  }

  updateHud();
  renderMenuShop();
}

// ============================================================================
// CAFÉ UPGRADES MODAL
// ============================================================================
function renderUpgradesModal() {
  const sym = GAME_CONFIG.currencySymbol;
  dom.upgradesBody.innerHTML = `
    <div class="menu-items-grid">
      ${CAFE_UPGRADES.map((upg) => {
        const owned = state.upgrades[upg.id];
        const canAfford = state.money >= upg.cost;
        const missing = Math.max(0, upg.cost - state.money);
        return `
          <div class="shop-item-card ${owned ? "is-unlocked" : ""}">
            <div class="shop-item-top">
              <div class="shop-item-title-wrap">
                <span style="font-size:1.45rem;">${upg.icon}</span>
                <span class="shop-item-name">${upg.name}</span>
              </div>
              ${owned ? `<span class="shop-badge-unlocked">✓ Active</span>` : ""}
            </div>
            <p style="font-size:0.78rem;color:var(--caramel);font-weight:600;line-height:1.35;">${upg.desc}</p>
            <div class="shop-item-footer">
              <span class="shop-payout">${owned ? "Permanent perk" : `Cost: ${sym}${upg.cost}`}</span>
              ${
                owned
                  ? `<span class="shop-payout" style="color:var(--sage-deep);">Equipped!</span>`
                  : `<button type="button" class="shop-unlock-btn" data-upgrade-id="${upg.id}" ${
                      canAfford ? "" : "disabled"
                    }>${
                      canAfford ? `Buy (${sym}${upg.cost})` : `Need ${sym}${missing} more`
                    }</button>`
              }
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  dom.upgradesBody.querySelectorAll("[data-upgrade-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => buyUpgrade(btn.dataset.upgradeId, e.currentTarget));
  });
}

function buyUpgrade(upgradeId, buttonEl) {
  const upg = CAFE_UPGRADES.find((u) => u.id === upgradeId);
  if (!upg || state.upgrades[upgradeId] || state.money < upg.cost) return;

  state.money -= upg.cost;
  state.upgrades[upgradeId] = true;
  audioFX.playUnlockFanfare();

  if (buttonEl) {
    const r = buttonEl.getBoundingClientRect();
    spawnServeBurst(r.left + r.width / 2, r.top, false);
    spawnFloatingText(r.left + r.width / 2, r.top - 10, `${upg.name} Activated! ✨`, "#4E9A6E");
  }

  updateHud();
  renderUpgradesModal();
}

// ============================================================================
// CUSTOMER SPAWNING, SERVING & DAY PROGRESSION
// ============================================================================
function pickUnlockedMenuItem() {
  const pool = GAME_CONFIG.menuItems.filter((item) => state.unlockedMenuIds.has(item.id));
  return pool[Math.floor(Math.random() * pool.length)];
}

function spawnCustomerInSeat(seatIdx, isVip = false) {
  const dayInfo = DAY_CONFIG[state.day];
  const patienceMult = state.upgrades.fairyMusic ? 1.25 : 1;
  const maxPatience = (isVip ? 45 : dayInfo.patience) * patienceMult;

  const order = isVip
    ? {
        id: "vip_order",
        category: GAME_CONFIG.vipOrder.category,
        displayName: GAME_CONFIG.vipOrder.name,
        price: GAME_CONFIG.vipOrder.price || 40,
        ingredients: GAME_CONFIG.vipOrder.ingredients,
      }
    : pickUnlockedMenuItem();

  state.seats[seatIdx] = {
    avatar: isVip ? "vip" : AVATAR_LIST[Math.floor(Math.random() * AVATAR_LIST.length)],
    order,
    isVip,
    patience: maxPatience,
    maxPatience,
    mood: "normal",
    emote: isVip ? "💖✨" : "",
    servingLock: false,
    animClass: "is-entering",
  };

  if (!isVip) state.spawnedToday += 1;

  // Auto-select if currently selected seat is empty
  if (!state.seats[state.selectedSeat]) {
    state.selectedSeat = seatIdx;
    if (state.trayIngredients.size === 0 && state.activeStation !== order.category) {
      setStationTab(order.category);
      return;
    }
  }

  renderSeats();
  requestAnimationFrame(() => {
    if (state.seats[seatIdx]) {
      state.seats[seatIdx].animClass = "";
      renderSeats();
    }
  });
}

function setsEqual(setA, arrB) {
  if (setA.size !== arrB.length) return false;
  for (const item of arrB) {
    if (!setA.has(item)) return false;
  }
  return true;
}

function handleServeClick() {
  if (state.phase !== "playing") return;

  // Ensure a valid occupied seat is targeted
  let seat = state.seats[state.selectedSeat];
  if (!seat) {
    const firstOccupied = state.seats.findIndex((s) => s !== null);
    if (firstOccupied === -1) return;
    state.selectedSeat = firstOccupied;
    seat = state.seats[firstOccupied];
  }

  if (seat.servingLock) return;

  const matchesCategory = state.activeStation === seat.order.category;
  const matchesIngredients = setsEqual(state.trayIngredients, seat.order.ingredients);

  if (!matchesCategory || !matchesIngredients) {
    audioFX.playOops();
    dom.trayWrapper.classList.remove("shake");
    void dom.trayWrapper.offsetWidth;
    dom.trayWrapper.classList.add("shake");

    if (state.trayIngredients.size === 0) {
      dom.oopsToast.textContent = "Prep tray is empty! Add ingredients first 🧋";
    } else if (!matchesCategory) {
      dom.oopsToast.textContent = `Seat ${state.selectedSeat + 1} ordered from ${seat.order.category.toUpperCase()}!`;
    } else {
      dom.oopsToast.textContent = `Oops! Check Seat ${state.selectedSeat + 1}'s order!`;
    }

    dom.oopsToast.classList.remove("hidden");
    clearTimeout(state.oopsTimeout);
    state.oopsTimeout = setTimeout(() => dom.oopsToast.classList.add("hidden"), 2200);
    return;
  }

  // Exact match! Pay player!
  seat.servingLock = true;
  dom.oopsToast.classList.add("hidden");

  const sym = GAME_CONFIG.currencySymbol;
  const basePayout = seat.order.price + (state.upgrades.artisanWhisk ? 5 : 0);
  const patienceRatio = seat.patience / seat.maxPatience;
  const speedTip = seat.patience > 0 ? Math.round(patienceRatio * Math.max(3, basePayout * 0.35)) : 0;
  const upgradeTip = state.upgrades.tipJar ? 3 : 0;
  const totalTip = speedTip + upgradeTip;
  const totalEarned = basePayout + totalTip;

  state.money += totalEarned;
  state.happiness = Math.min(100, state.happiness + (patienceRatio > 0.4 ? 3 : 1));
  state.servedToday += 1;

  seat.mood = "happy";
  seat.emote = seat.isVip ? "💖👑" : "❤️😊";
  audioFX.playCashRegister();

  // Bump HUD pills
  [dom.hudMoneyPill, dom.hudLovePill].forEach((el) => {
    el.classList.remove("bump");
    void el.offsetWidth;
    el.classList.add("bump");
  });
  updateHud();

  // Floating payout & coin/heart burst right above the seat
  const seatEl = dom.seatsGrid.children[state.selectedSeat];
  if (seatEl) {
    const rect = seatEl.getBoundingClientRect();
    const px = rect.left + rect.width * 0.5;
    const py = rect.top + 16;
    const label =
      totalTip > 0
        ? `+${sym}${basePayout} + ${sym}${totalTip} tip! 🪙`
        : `+${sym}${basePayout} 🪙`;
    spawnFloatingText(px, py, label, "#D97706");
    spawnServeBurst(px, py + 30, seat.isVip);
  }

  const servedSeatIdx = state.selectedSeat;
  const wasVip = seat.isVip;
  clearTray(false);
  renderSeats();

  setTimeout(() => {
    if (state.seats[servedSeatIdx]) {
      state.seats[servedSeatIdx].animClass = "is-leaving";
      renderSeats();
    }
    setTimeout(() => {
      state.seats[servedSeatIdx] = null;
      const nextOccupied = state.seats.findIndex((s) => s !== null);
      if (nextOccupied !== -1) state.selectedSeat = nextOccupied;
      renderSeats();
      checkProgressionAfterServe(wasVip);
    }, 380);
  }, 700);
}

function checkProgressionAfterServe(wasVip) {
  if (wasVip) {
    triggerVictoryScreen();
    return;
  }

  const dayInfo = DAY_CONFIG[state.day];
  if (state.servedToday >= dayInfo.goal) {
    if (state.day < 3) {
      showDayCompleteModal();
    } else if (!state.vipSpawned) {
      triggerVipArrival();
    }
  }
}

function showDayCompleteModal() {
  state.phase = "transition";
  state.seats = [null, null, null];
  renderSeats();

  const finishedDay = state.day;
  state.day += 1;
  state.servedToday = 0;
  state.spawnedToday = 0;
  updateHud();

  dom.dayModalBadge.textContent = `DAY ${finishedDay} COMPLETE!`;
  dom.dayModalTitle.textContent = `Ready for Day ${state.day}?`;
  dom.dayModalDesc.textContent =
    state.day === 2
      ? "Great job! All 3 seats can fill up today—consider unlocking a new recipe or upgrade!"
      : "Final day ahead! Serve 6 orders during the cozy rush, and watch for a Secret VIP!";
  dom.dayModalSummary.innerHTML = `🪙 Balance: <strong>${GAME_CONFIG.currencySymbol}${state.money}</strong> &bull; 📖 Unlocked Recipes: <strong>${state.unlockedMenuIds.size} / ${GAME_CONFIG.menuItems.length}</strong>`;

  audioFX.playUnlockFanfare();
  dom.dayBannerOverlay.classList.remove("hidden");
}

function triggerVipArrival() {
  state.vipSpawned = true;
  state.phase = "transition";
  state.seats = [null, null, null];
  renderSeats();

  dom.vipWarningBanner.classList.remove("hidden");
  audioFX.playVipAlert();

  setTimeout(() => {
    state.phase = "playing";
    state.selectedSeat = 1;
    spawnCustomerInSeat(1, true);
  }, 1700);
}

function triggerVictoryScreen() {
  state.phase = "victory";
  dom.vipWarningBanner.classList.add("hidden");

  let stars = "⭐⭐⭐";
  if (state.happiness < 75) stars = "⭐⭐";
  if (state.happiness < 45) stars = "⭐";

  dom.victoryStars.textContent = stars;
  dom.victoryMoney.textContent = `${GAME_CONFIG.currencySymbol}${state.money}`;
  dom.victoryLove.textContent = `${Math.round(state.happiness)}%`;

  dom.victoryOverlay.classList.remove("hidden");
  audioFX.playVictoryArpeggio();
  spawnVictoryCelebration();
}

function startNewGame() {
  state.phase = "playing";
  state.day = 1;
  state.money = GAME_CONFIG.startingMoney;
  state.happiness = 100;
  state.servedToday = 0;
  state.spawnedToday = 0;
  state.seats = [null, null, null];
  state.selectedSeat = 0;
  state.vipSpawned = false;
  state.spawnTimer = 0.2;
  state.upgrades = { tipJar: false, fairyMusic: false, artisanWhisk: false };
  resetUnlockedMenu();

  dom.vipWarningBanner.classList.add("hidden");
  dom.titleOverlay.classList.add("hidden");
  dom.dayBannerOverlay.classList.add("hidden");
  dom.victoryOverlay.classList.add("hidden");

  setStationTab("drinks");
  updateHud();
  audioFX.playCashRegister();
  spawnCustomerInSeat(0, false);
}

// ============================================================================
// MAIN GAME LOOP
// ============================================================================
function gameLoop(timestamp) {
  if (!state.lastFrameTime) state.lastFrameTime = timestamp;
  const dt = Math.min(0.1, (timestamp - state.lastFrameTime) / 1000);
  state.lastFrameTime = timestamp;

  const modalOpen =
    !dom.menuModal.classList.contains("hidden") ||
    !dom.upgradesModal.classList.contains("hidden");

  if (state.phase === "playing" && !modalOpen) {
    const dayInfo = DAY_CONFIG[state.day];
    const occupiedCount = state.seats.filter((s) => s !== null).length;

    // Spawn customers up to maxConcurrent & daily goal
    if (
      !state.vipSpawned &&
      state.spawnedToday < dayInfo.goal &&
      occupiedCount < dayInfo.maxConcurrent
    ) {
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        const emptyIndices = state.seats
          .map((s, i) => (s === null ? i : -1))
          .filter((i) => i !== -1);
        if (emptyIndices.length > 0) {
          const pick = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
          spawnCustomerInSeat(pick, false);
          state.spawnTimer = dayInfo.spawnInterval;
        }
      }
    }

    // Update customer patience bars
    let patienceChanged = false;
    state.seats.forEach((seat, idx) => {
      if (!seat || seat.servingLock) return;
      if (seat.patience > 0) {
        seat.patience = Math.max(0, seat.patience - dt);
        patienceChanged = true;
        if (seat.patience === 0) {
          seat.mood = "pout";
          seat.emote = "🥺";
          state.happiness = Math.max(30, state.happiness - 6);
          updateHud();
          renderSeats();
        }
      }
    });
    if (patienceChanged) {
      updateSeatPatienceVisualsOnly();
    }
  }

  updateCanvases(dt, timestamp / 1000);
  requestAnimationFrame(gameLoop);
}

// ============================================================================
// BOOTSTRAP & EVENTS
// ============================================================================
function applyConfigTexts() {
  document.title = `${GAME_CONFIG.cafeName} — Boba & Brew`;
  dom.hudCafeName.textContent = GAME_CONFIG.cafeName;
  dom.titleCafeName.textContent = GAME_CONFIG.cafeName;
  dom.titleWelcomePlayer.textContent = `Welcome, ${GAME_CONFIG.playerName}!`;
  dom.letterToPlayer.textContent = `For: ${GAME_CONFIG.playerName}`;
  dom.letterSecretMessage.textContent = GAME_CONFIG.vipSecretMessage;
  dom.letterFromCafe.textContent = `— ${GAME_CONFIG.cafeName}`;
}

function init() {
  resetUnlockedMenu();
  applyConfigTexts();
  buildFairyLights();
  renderStationPalettes();
  syncTrayVisuals();
  renderSeats();
  resizeCanvases();
  updateHud();

  window.addEventListener("resize", resizeCanvases);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", resizeCanvases);
  }

  document.querySelectorAll(".station-tab").forEach((tab) => {
    tab.addEventListener("click", () => setStationTab(tab.dataset.station));
  });

  dom.btnStart.addEventListener("click", startNewGame);
  dom.btnPlayAgain.addEventListener("click", startNewGame);

  dom.btnDayContinue.addEventListener("click", () => {
    dom.dayBannerOverlay.classList.add("hidden");
    state.phase = "playing";
    state.spawnTimer = 0.25;
  });

  dom.btnDayShop.addEventListener("click", () => {
    renderMenuShop();
    dom.menuModal.classList.remove("hidden");
  });

  dom.btnTrash.addEventListener("click", () => {
    if (state.phase !== "playing") return;
    clearTray(true);
  });

  dom.btnServe.addEventListener("click", handleServeClick);

  dom.btnSound.addEventListener("click", () => {
    const muted = audioFX.toggleMute();
    dom.soundIcon.textContent = muted ? "🔇" : "🔊";
  });

  dom.btnMenu.addEventListener("click", () => {
    renderMenuShop();
    dom.menuModal.classList.remove("hidden");
  });
  dom.btnCloseMenu.addEventListener("click", () => dom.menuModal.classList.add("hidden"));
  dom.menuModal.addEventListener("click", (e) => {
    if (e.target === dom.menuModal) dom.menuModal.classList.add("hidden");
  });

  dom.shopTabs.querySelectorAll(".shop-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.shopFilter = tab.dataset.shopCat;
      dom.shopTabs.querySelectorAll(".shop-tab").forEach((t) =>
        t.classList.toggle("is-active", t === tab)
      );
      renderMenuShop();
    });
  });

  dom.btnUpgrades.addEventListener("click", () => {
    renderUpgradesModal();
    dom.upgradesModal.classList.remove("hidden");
  });
  dom.btnCloseUpgrades.addEventListener("click", () => dom.upgradesModal.classList.add("hidden"));
  dom.upgradesModal.addEventListener("click", (e) => {
    if (e.target === dom.upgradesModal) dom.upgradesModal.classList.add("hidden");
  });

  requestAnimationFrame(gameLoop);
}

init();
