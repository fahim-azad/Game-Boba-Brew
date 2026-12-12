// ============================================================================
// EASY CUSTOMIZATION CONFIG — Edit these values to personalize your café!
// ============================================================================
const GAME_CONFIG = {
  playerName: "My Love",
  cafeName: "Cozy Whiskers & Boba Café",
  customDrinkNames: {
    matcha: "Matcha Magic",
    strawberry: "Berry Sweetheart",
    classic: "Brown Sugar Hug",
    coffee: "Midnight Study Fuel",
  },
  vipOrderName: "The Forever Special",
  vipSecretMessage:
    "You make every single day sweeter! Redeem this screen for 1 real-life boba & treat date on me ❤️",
};

// ============================================================================
// INGREDIENT & CUSTOMER DEFINITIONS
// ============================================================================
const INGREDIENTS = {
  // 1. Bottom Toppings
  pearls: {
    id: "pearls",
    name: "Tapioca Pearls",
    short: "Pearls",
    category: "topping",
    sound: "pop",
  },
  poppingBoba: {
    id: "poppingBoba",
    name: "Popping Boba",
    short: "Pop Boba",
    category: "topping",
    sound: "pop",
  },
  brownSugar: {
    id: "brownSugar",
    name: "Brown Sugar Drizzle",
    short: "Brown Sugar",
    category: "topping",
    sound: "pop",
  },

  // 2. Drinks / Bases (Names pulled from GAME_CONFIG.customDrinkNames)
  strawberry: {
    id: "strawberry",
    name: GAME_CONFIG.customDrinkNames.strawberry,
    sub: "Strawberry Milk",
    short: "Berry Milk",
    category: "base",
    color: "#FFB7C5",
    waveColor: "#FFD1DC",
    sound: "whoosh",
  },
  matcha: {
    id: "matcha",
    name: GAME_CONFIG.customDrinkNames.matcha,
    sub: "Matcha Latte",
    short: "Matcha",
    category: "base",
    color: "#A8D5BA",
    waveColor: "#C5E7D2",
    sound: "whoosh",
  },
  classic: {
    id: "classic",
    name: GAME_CONFIG.customDrinkNames.classic,
    sub: "Classic Milk Tea",
    short: "Milk Tea",
    category: "base",
    color: "#DFBA98",
    waveColor: "#EDD0B5",
    sound: "whoosh",
  },
  coffee: {
    id: "coffee",
    name: GAME_CONFIG.customDrinkNames.coffee,
    sub: "Iced Latte",
    short: "Iced Latte",
    category: "base",
    color: "#B68467",
    waveColor: "#D1A388",
    sound: "whoosh",
    unlockDay: 2,
  },

  // 3. Finishing Touches
  ice: {
    id: "ice",
    name: "Ice Cubes",
    short: "Ice",
    category: "finish",
    sound: "ice",
  },
  whippedCream: {
    id: "whippedCream",
    name: "Whipped Cream",
    short: "Cream",
    category: "finish",
    sound: "cream",
  },
  cookieCrumble: {
    id: "cookieCrumble",
    name: "Cookie Crumble",
    short: "Crumble",
    category: "finish",
    sound: "pop",
    unlockDay: 2,
  },
  straw: {
    id: "straw",
    name: "Cute Straw",
    short: "Straw",
    category: "finish",
    sound: "pop",
  },
};

const CUSTOMER_TYPES = {
  cat: { id: "cat", label: "Sleepy Cat" },
  bunny: { id: "bunny", label: "Happy Bunny" },
  bear: { id: "bear", label: "Blushing Bear" },
  vip: { id: "vip", label: "Secret VIP ❤️" },
};

// ============================================================================
// CRISP INLINE SVG ART GENERATORS
// ============================================================================
function getIngredientSVG(id) {
  switch (id) {
    case "cup":
      return `<svg viewBox="0 0 40 40"><path d="M10,10 L30,10 L27,34 Q26.5,36 24,36 L16,36 Q13.5,36 13,34 Z" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.4"/><rect x="8" y="8" width="24" height="4" rx="2" fill="#FFE4EA" stroke="#8D5B4C" stroke-width="2"/></svg>`;
    case "pearls":
      return `<svg viewBox="0 0 40 40"><rect x="9" y="11" width="22" height="23" rx="6" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.2"/><rect x="12" y="6" width="16" height="6" rx="3" fill="#FFD166" stroke="#8D5B4C" stroke-width="2"/><circle cx="16" cy="28" r="3.4" fill="#3B231A"/><circle cx="24" cy="28" r="3.4" fill="#2E1A12"/><circle cx="20" cy="23" r="3.4" fill="#3B231A"/><circle cx="15" cy="21" r="3" fill="#2E1A12"/><circle cx="25" cy="21" r="3" fill="#3B231A"/></svg>`;
    case "poppingBoba":
      return `<svg viewBox="0 0 40 40"><rect x="9" y="11" width="22" height="23" rx="6" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.2"/><rect x="12" y="6" width="16" height="6" rx="3" fill="#FFB7C5" stroke="#8D5B4C" stroke-width="2"/><circle cx="16" cy="28" r="3.5" fill="#FF758F"/><circle cx="24" cy="28" r="3.5" fill="#FFB703"/><circle cx="20" cy="22" r="3.5" fill="#FB8500"/><circle cx="15" cy="20" r="2.8" fill="#FFB703"/><circle cx="25" cy="20" r="2.8" fill="#FF758F"/></svg>`;
    case "brownSugar":
      return `<svg viewBox="0 0 40 40"><path d="M14,12 L26,12 L28,33 Q28,36 24,36 L16,36 Q12,36 12,33 Z" fill="#C98A5B" stroke="#8D5B4C" stroke-width="2.2"/><path d="M17,12 L19,6 L21,6 L23,12 Z" fill="#8D5B4C"/><path d="M14,20 Q20,25 26,19" fill="none" stroke="#5C3A2E" stroke-width="2.6" stroke-linecap="round"/><path d="M15,27 Q20,31 25,26" fill="none" stroke="#5C3A2E" stroke-width="2.6" stroke-linecap="round"/></svg>`;
    case "strawberry":
      return `<svg viewBox="0 0 40 40"><rect x="11" y="12" width="18" height="23" rx="4" fill="#FFB7C5" stroke="#8D5B4C" stroke-width="2.2"/><path d="M11,12 L15,6 L25,6 L29,12 Z" fill="#FFF8F0" stroke="#8D5B4C" stroke-width="2"/><circle cx="20" cy="24" r="5" fill="#FF6B8B"/><path d="M17,19 Q20,17 23,19" fill="none" stroke="#5AA47B" stroke-width="2" stroke-linecap="round"/></svg>`;
    case "matcha":
      return `<svg viewBox="0 0 40 40"><rect x="10" y="13" width="20" height="21" rx="5" fill="#A8D5BA" stroke="#8D5B4C" stroke-width="2.2"/><rect x="12" y="7" width="16" height="6" rx="3" fill="#FFF8F0" stroke="#8D5B4C" stroke-width="2"/><path d="M15,23 Q20,17 25,23 Q20,29 15,23 Z" fill="#5AA47B"/></svg>`;
    case "classic":
      return `<svg viewBox="0 0 40 40"><rect x="10" y="12" width="20" height="22" rx="5" fill="#DFBA98" stroke="#8D5B4C" stroke-width="2.2"/><rect x="12" y="7" width="16" height="5" rx="2.5" fill="#FFD166" stroke="#8D5B4C" stroke-width="2"/><circle cx="20" cy="24" r="4.5" fill="#FFF8F0" opacity="0.75"/></svg>`;
    case "coffee":
      return `<svg viewBox="0 0 40 40"><rect x="11" y="12" width="18" height="22" rx="5" fill="#B68467" stroke="#8D5B4C" stroke-width="2.2"/><rect x="13" y="7" width="14" height="5" rx="2.5" fill="#5C3A2E"/><ellipse cx="20" cy="23" rx="4" ry="5.5" fill="#5C3A2E"/><path d="M20,18 Q21,23 20,28" stroke="#DFBA98" stroke-width="1.3" fill="none"/></svg>`;
    case "ice":
      return `<svg viewBox="0 0 40 40"><rect x="8" y="15" width="14" height="14" rx="3.5" transform="rotate(-10 15 22)" fill="#D8F3FF" stroke="#6EBCE0" stroke-width="2"/><rect x="18" y="12" width="14" height="14" rx="3.5" transform="rotate(14 25 19)" fill="#ECFAFF" stroke="#6EBCE0" stroke-width="2"/></svg>`;
    case "whippedCream":
      return `<svg viewBox="0 0 40 40"><path d="M8,30 C8,22 14,20 16,22 C17,14 20,10 21,8 C24,12 26,16 26,22 C29,20 33,23 32,30 Z" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="2.2" stroke-linejoin="round"/><path d="M13,25 Q20,28 27,25" fill="none" stroke="#E8D7C5" stroke-width="2" stroke-linecap="round"/></svg>`;
    case "cookieCrumble":
      return `<svg viewBox="0 0 40 40"><circle cx="15" cy="25" r="5" fill="#7A4C3A" stroke="#5C3A2E" stroke-width="1.6"/><circle cx="25" cy="24" r="4.5" fill="#8D5B4C" stroke="#5C3A2E" stroke-width="1.6"/><circle cx="20" cy="16" r="4" fill="#6F4332" stroke="#5C3A2E" stroke-width="1.6"/><circle cx="14" cy="18" r="2" fill="#5C3A2E"/><circle cx="26" cy="16" r="2" fill="#5C3A2E"/></svg>`;
    case "straw":
      return `<svg viewBox="0 0 40 40"><path d="M24,6 L14,34 L20,34 L30,7 Z" fill="#FF8FA3" stroke="#8D5B4C" stroke-width="2.2" stroke-linejoin="round"/><path d="M23,12 L28,14 M20,20 L25,22 M17,28 L22,30" stroke="#FFF8F0" stroke-width="2.4" stroke-linecap="round"/></svg>`;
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
    return `
      <svg viewBox="0 0 130 130">
        <!-- Body -->
        <path d="M35,126 C35,96 95,96 95,126 Z" fill="#F8D4B4" stroke="#8D5B4C" stroke-width="3"/>
        <path d="M47,104 L83,104 L79,126 L51,126 Z" fill="#A8D5BA" stroke="#8D5B4C" stroke-width="2.5"/>
        <!-- Ears -->
        <polygon points="32,52 38,20 58,40" fill="#FFE6CC" stroke="#8D5B4C" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="98,52 92,20 72,40" fill="#FFE6CC" stroke="#8D5B4C" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="37,48 41,28 53,41" fill="#FFB7C5"/>
        <polygon points="93,48 89,28 77,41" fill="#FFB7C5"/>
        <!-- Head -->
        <ellipse cx="65" cy="68" rx="35" ry="30" fill="#FFF0DB" stroke="#8D5B4C" stroke-width="3"/>
        <!-- Forehead stripes -->
        <path d="M60,39 L60,47 M65,38 L65,49 M70,39 L70,47" stroke="#E0A97B" stroke-width="3" stroke-linecap="round"/>
        ${eyes}
        <!-- Blush -->
        <ellipse cx="42" cy="75" rx="6" ry="3.5" fill="#FFB7C5" opacity="0.85"/>
        <ellipse cx="88" cy="75" rx="6" ry="3.5" fill="#FFB7C5" opacity="0.85"/>
        <!-- Nose & Mouth -->
        <polygon points="62,72 68,72 65,76" fill="#FF8FA3"/>
        <path d="M59,78 Q62,82 65,77 Q68,82 71,78" fill="none" stroke="#5C3A2E" stroke-width="2.3" stroke-linecap="round"/>
        <!-- Whiskers -->
        <path d="M24,68 L36,70 M24,75 L36,74 M94,70 L106,68 M94,74 L106,75" stroke="#8D5B4C" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
  }

  if (type === "bunny") {
    const eyes = isHappy
      ? `<path d="M46,69 Q51,63 56,69" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/><path d="M74,69 Q79,63 84,69" fill="none" stroke="#5C3A2E" stroke-width="3" stroke-linecap="round"/>`
      : `<circle cx="51" cy="68" r="4.2" fill="#5C3A2E"/><circle cx="79" cy="68" r="4.2" fill="#5C3A2E"/><circle cx="52.5" cy="66.5" r="1.4" fill="#FFF"/><circle cx="80.5" cy="66.5" r="1.4" fill="#FFF"/>`;
    return `
      <svg viewBox="0 0 130 130">
        <!-- Tall Ears -->
        <ellipse cx="48" cy="28" rx="10" ry="23" transform="rotate(-8 48 28)" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="3"/>
        <ellipse cx="48" cy="29" rx="5" ry="15" transform="rotate(-8 48 29)" fill="#FFB7C5"/>
        <ellipse cx="82" cy="28" rx="10" ry="23" transform="rotate(8 82 28)" fill="#FFFDF9" stroke="#8D5B4C" stroke-width="3"/>
        <ellipse cx="82" cy="29" rx="5" ry="15" transform="rotate(8 82 29)" fill="#FFB7C5"/>
        <!-- Body -->
        <path d="M36,126 C36,96 94,96 94,126 Z" fill="#FFB7C5" stroke="#8D5B4C" stroke-width="3"/>
        <circle cx="65" cy="112" r="7" fill="#FFF8F0" stroke="#8D5B4C" stroke-width="2"/>
        <!-- Head -->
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
    return `
      <svg viewBox="0 0 130 130">
        <!-- Round Ears -->
        <circle cx="37" cy="43" r="12" fill="#C6926D" stroke="#8D5B4C" stroke-width="3"/>
        <circle cx="37" cy="43" r="6" fill="#F2C8A7"/>
        <circle cx="93" cy="43" r="12" fill="#C6926D" stroke="#8D5B4C" stroke-width="3"/>
        <circle cx="93" cy="43" r="6" fill="#F2C8A7"/>
        <!-- Body -->
        <path d="M34,126 C34,94 96,94 96,126 Z" fill="#C6926D" stroke="#8D5B4C" stroke-width="3"/>
        <!-- Bow tie -->
        <polygon points="53,104 65,110 53,116" fill="#FFD166" stroke="#8D5B4C" stroke-width="2"/>
        <polygon points="77,104 65,110 77,116" fill="#FFD166" stroke="#8D5B4C" stroke-width="2"/>
        <circle cx="65" cy="110" r="3.5" fill="#FF8FA3" stroke="#8D5B4C" stroke-width="1.8"/>
        <!-- Head -->
        <ellipse cx="65" cy="69" rx="35" ry="30" fill="#D5A37D" stroke="#8D5B4C" stroke-width="3"/>
        <ellipse cx="65" cy="76" rx="14" ry="11" fill="#FFF3E4"/>
        ${eyes}
        <ellipse cx="40" cy="74" rx="6.5" ry="3.8" fill="#FF8FA3" opacity="0.8"/>
        <ellipse cx="90" cy="74" rx="6.5" ry="3.8" fill="#FF8FA3" opacity="0.8"/>
        <ellipse cx="65" cy="72" rx="4.5" ry="3" fill="#5C3A2E"/>
        <path d="M60,78 Q65,83 70,78" fill="none" stroke="#5C3A2E" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
  }

  // Special Heart-Eyed VIP Character
  return `
    <svg viewBox="0 0 130 130">
      <!-- Cute Shiba / Puppy VIP Ears -->
      <polygon points="32,54 34,22 57,41" fill="#FFD166" stroke="#8D5B4C" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="98,54 96,22 73,41" fill="#FFD166" stroke="#8D5B4C" stroke-width="3" stroke-linejoin="round"/>
      <!-- Little Gold Crown -->
      <polygon points="51,38 55,21 65,30 75,21 79,38" fill="#FFD166" stroke="#8D5B4C" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Body -->
      <path d="M34,126 C34,94 96,94 96,126 Z" fill="#FF8FA3" stroke="#8D5B4C" stroke-width="3"/>
      <path d="M56,105 L65,118 L74,105 Z" fill="#FFF8F0" stroke="#8D5B4C" stroke-width="2"/>
      <!-- Head -->
      <ellipse cx="65" cy="70" rx="35" ry="29" fill="#FFE0A3" stroke="#8D5B4C" stroke-width="3"/>
      <ellipse cx="65" cy="77" rx="22" ry="16" fill="#FFF8F0"/>
      <!-- Glowing Heart Eyes -->
      <path d="M49,71 C49,71 42,66 42,61.5 C42,59 44.5,57.5 46.8,59 C48,59.8 49,61 49,61 C49,61 50,59.8 51.2,59 C53.5,57.5 56,59 56,61.5 C56,66 49,71 49,71 Z" fill="#FF4D6D" stroke="#8D5B4C" stroke-width="1.6"/>
      <path d="M81,71 C81,71 74,66 74,61.5 C74,59 76.5,57.5 78.8,59 C80,59.8 81,61 81,61 C81,61 82,59.8 83.2,59 C85.5,57.5 88,59 88,61.5 C88,66 81,71 81,71 Z" fill="#FF4D6D" stroke="#8D5B4C" stroke-width="1.6"/>
      <!-- Rosy Cheeks -->
      <ellipse cx="40" cy="76" rx="6.5" ry="3.8" fill="#FF8FA3" opacity="0.85"/>
      <ellipse cx="90" cy="76" rx="6.5" ry="3.8" fill="#FF8FA3" opacity="0.85"/>
      <!-- Happy Smile -->
      <ellipse cx="65" cy="74" rx="4" ry="2.8" fill="#5C3A2E"/>
      <path d="M58,80 Q65,87 72,80" fill="none" stroke="#5C3A2E" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`;
}

// ============================================================================
// PROCEDURAL WEB AUDIO ENGINE (Zero external audio assets!)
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

  playPop() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.08);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  playWhoosh() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Gentle filtered noise pour
    const bufferSize = Math.floor(ctx.sampleRate * 0.25);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(1100, now + 0.22);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.26);
  }

  playIce() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [1320, 1760].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);
      gain.gain.setValueAtTime(0.1, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.12);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.13);
    });
  }

  playCream() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.12);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  playThud() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.14);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  playOops() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [320, 250].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      gain.gain.setValueAtTime(0.14, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.14);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.15);
    });
  }

  playDing() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.16, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.35);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.36);
    });
  }

  playVipAlert() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);
      gain.gain.setValueAtTime(0.14, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.28);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.3);
    });
  }

  playVictoryArpeggio() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.095;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.56);
    });
  }
}

const audioFX = new CozyAudioEngine();

// ============================================================================
// DAY LEVEL DEFINITIONS
// ============================================================================
const DAY_SCRIPTS = {
  1: {
    goal: 3,
    patienceSeconds: 45,
    orders: [
      {
        customer: "cat",
        drinkName: GAME_CONFIG.customDrinkNames.strawberry,
        ingredients: ["pearls", "strawberry"],
      },
      {
        customer: "bunny",
        drinkName: GAME_CONFIG.customDrinkNames.matcha,
        ingredients: ["matcha", "ice", "whippedCream"],
      },
      {
        customer: "bear",
        drinkName: GAME_CONFIG.customDrinkNames.classic,
        ingredients: ["pearls", "classic", "straw"],
      },
    ],
  },
  2: {
    goal: 4,
    patienceSeconds: 35,
    orders: [
      {
        customer: "bunny",
        drinkName: GAME_CONFIG.customDrinkNames.coffee,
        ingredients: ["ice", "coffee", "whippedCream", "cookieCrumble"],
      },
      {
        customer: "cat",
        drinkName: GAME_CONFIG.customDrinkNames.strawberry,
        ingredients: ["poppingBoba", "strawberry", "ice", "straw"],
      },
      {
        customer: "bear",
        drinkName: GAME_CONFIG.customDrinkNames.classic,
        ingredients: ["brownSugar", "pearls", "classic", "whippedCream"],
      },
      {
        customer: "bunny",
        drinkName: GAME_CONFIG.customDrinkNames.matcha,
        ingredients: ["matcha", "whippedCream", "cookieCrumble", "straw"],
      },
    ],
  },
  3: {
    goal: 4, // 3 regular rush orders + 1 Secret VIP Finale
    patienceSeconds: 28,
    orders: [
      {
        customer: "bear",
        drinkName: GAME_CONFIG.customDrinkNames.coffee,
        ingredients: ["brownSugar", "coffee", "ice", "whippedCream"],
      },
      {
        customer: "cat",
        drinkName: GAME_CONFIG.customDrinkNames.matcha,
        ingredients: ["pearls", "matcha", "ice", "straw"],
      },
      {
        customer: "bunny",
        drinkName: GAME_CONFIG.customDrinkNames.classic,
        ingredients: ["poppingBoba", "classic", "whippedCream", "cookieCrumble"],
      },
      {
        customer: "vip",
        isVip: true,
        patienceSeconds: 40,
        drinkName: GAME_CONFIG.vipOrderName,
        ingredients: ["pearls", "strawberry", "whippedCream", "straw"],
      },
    ],
  },
};

// ============================================================================
// GAME STATE
// ============================================================================
const state = {
  phase: "title", // 'title' | 'playing' | 'transition' | 'victory'
  day: 1,
  orderIndex: 0,
  servedToday: 0,
  score: 0,
  cupIngredients: new Set(),
  currentOrder: null,
  patienceRemaining: 45,
  patienceMax: 45,
  lastFrameTime: 0,
  liquidFillAnim: 0, // 0..1 smooth liquid level
  isServingLock: false,
  oopsTimeout: null,
};

// ============================================================================
// CANVAS PARTICLES (Background Steam, Cup Splashes, Fullscreen FX)
// ============================================================================
const bgParticles = [];
const cupParticles = [];
const fxParticles = [];

const bgCanvas = document.getElementById("bg-canvas");
const bgCtx = bgCanvas.getContext("2d");

const cupCanvas = document.getElementById("cup-canvas");
const cupCtx = cupCanvas.getContext("2d");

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

function spawnSteamParticle() {
  if (bgCanvas.width <= 0 || window.innerWidth <= 960) return;
  bgParticles.push({
    kind: "steam",
    x: bgCanvas.width - 245 + (Math.random() - 0.5) * 18,
    y: bgCanvas.height - 46,
    vx: (Math.random() - 0.5) * 10,
    vy: -18 - Math.random() * 14,
    radius: 5 + Math.random() * 6,
    alpha: 0.45,
    life: 0,
    maxLife: 2.2 + Math.random() * 1.2,
  });
}

function spawnVipBgHeart() {
  if (bgCanvas.width <= 0) return;
  bgParticles.push({
    kind: "heart",
    x: bgCanvas.width * 0.5 + (Math.random() - 0.5) * 190,
    y: bgCanvas.height - 25,
    vx: (Math.random() - 0.5) * 18,
    vy: -26 - Math.random() * 20,
    size: 12 + Math.random() * 8,
    alpha: 0.85,
    life: 0,
    maxLife: 2.4,
  });
}

function spawnCupSplash(color) {
  for (let i = 0; i < 12; i++) {
    cupParticles.push({
      x: 100 + (Math.random() - 0.5) * 52,
      y: 95 + Math.random() * 35,
      vx: (Math.random() - 0.5) * 75,
      vy: -35 - Math.random() * 55,
      r: 2.5 + Math.random() * 3.5,
      color,
      life: 0,
      maxLife: 0.55 + Math.random() * 0.25,
    });
  }
}

function spawnFloatingScore(x, y, text, color = "#FF6B8B") {
  const safeX = Math.max(85, Math.min((fxCanvas.width || window.innerWidth) - 85, x));
  const safeY = Math.max(55, y);
  fxParticles.push({
    kind: "text",
    x: safeX,
    y: safeY,
    vx: 0,
    vy: -55,
    text,
    color,
    life: 0,
    maxLife: 1.25,
  });
}

function spawnServeSparkles(x, y, isVip = false) {
  const count = isVip ? 28 : 16;
  const palette = ["#FFB7C5", "#FFD166", "#A8D5BA", "#FF8FA3", "#FFF8F0"];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
    const speed = 60 + Math.random() * 140;
    fxParticles.push({
      kind: i % 3 === 0 ? "heart" : "confetti",
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 40,
      size: 6 + Math.random() * 6,
      color: palette[i % palette.length],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 8,
      life: 0,
      maxLife: 1.1 + Math.random() * 0.5,
    });
  }
}

function spawnVictoryCelebration() {
  const palette = ["#FFB7C5", "#FFD166", "#A8D5BA", "#FF6B8B", "#8ECAE6"];
  for (let i = 0; i < 95; i++) {
    const fromLeft = i % 2 === 0;
    fxParticles.push({
      kind: i % 4 === 0 ? "heart" : "confetti",
      x: fromLeft ? fxCanvas.width * 0.18 : fxCanvas.width * 0.82,
      y: fxCanvas.height * 0.65,
      vx: (fromLeft ? 1 : -1) * (80 + Math.random() * 260) + (Math.random() - 0.5) * 140,
      vy: -220 - Math.random() * 280,
      size: 7 + Math.random() * 7,
      color: palette[i % palette.length],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 10,
      life: 0,
      maxLife: 2.6 + Math.random() * 1.2,
      gravity: 280,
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

let steamTimer = 0;
let vipHeartTimer = 0;

function updateAndDrawCanvases(dt, nowSec) {
  // 1. Background Steam & VIP Hearts
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  steamTimer += dt;
  if (steamTimer > 0.38) {
    steamTimer = 0;
    spawnSteamParticle();
  }
  if (state.currentOrder && state.currentOrder.isVip && state.phase === "playing") {
    vipHeartTimer += dt;
    if (vipHeartTimer > 0.32) {
      vipHeartTimer = 0;
      spawnVipBgHeart();
    }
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
    if (p.kind === "steam") {
      bgCtx.save();
      bgCtx.globalAlpha = p.alpha * (1 - t);
      bgCtx.fillStyle = "#FFFFFF";
      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.radius * (1 + t * 0.9), 0, Math.PI * 2);
      bgCtx.fill();
      bgCtx.restore();
    } else {
      drawHeart(bgCtx, p.x, p.y, p.size, "#FF758F", p.alpha * (1 - t));
    }
  }

  // 2. Cup Liquid Wave & Splash Particles
  cupCtx.clearRect(0, 0, cupCanvas.width, cupCanvas.height);

  // Smoothly animate SVG liquid height & wave
  const baseId = getActiveBaseId();
  const targetFill = baseId ? 1 : 0;
  state.liquidFillAnim += (targetFill - state.liquidFillAnim) * Math.min(1, dt * 8);

  const liquidGroup = document.getElementById("cup-layer-liquid");
  const liquidRect = document.getElementById("cup-liquid-rect");
  const liquidWave = document.getElementById("cup-liquid-wave");
  if (state.liquidFillAnim > 0.02 && baseId) {
    const base = INGREDIENTS[baseId];
    liquidGroup.classList.remove("hidden");
    const topY = 224 - state.liquidFillAnim * 132; // fills up to y=92
    const sway = Math.sin(nowSec * 3.5) * 3.5;
    liquidRect.setAttribute("y", String(topY + 4));
    liquidRect.setAttribute("fill", base.color);
    liquidWave.setAttribute("fill", base.waveColor);
    liquidWave.setAttribute(
      "d",
      `M45,${topY} Q72,${topY - 5 + sway} 100,${topY} T155,${topY} L155,${topY + 14} L45,${topY + 14} Z`
    );

    // Subtle rising micro-bubbles inside the cup
    cupCtx.save();
    cupCtx.beginPath();
    cupCtx.moveTo(54, 68);
    cupCtx.lineTo(146, 68);
    cupCtx.lineTo(135, 214);
    cupCtx.lineTo(65, 214);
    cupCtx.closePath();
    cupCtx.clip();

    for (let b = 0; b < 5; b++) {
      const bx = 74 + b * 13 + Math.sin(nowSec * 2 + b) * 4;
      const by = 210 - ((nowSec * 32 + b * 29) % 105);
      if (by > topY + 6) {
        cupCtx.fillStyle = "rgba(255,255,255,0.45)";
        cupCtx.beginPath();
        cupCtx.arc(bx, by, 2.2, 0, Math.PI * 2);
        cupCtx.fill();
      }
    }
    cupCtx.restore();
  } else if (state.liquidFillAnim <= 0.02) {
    liquidGroup.classList.add("hidden");
  }

  for (let i = cupParticles.length - 1; i >= 0; i--) {
    const p = cupParticles[i];
    p.life += dt;
    if (p.life >= p.maxLife) {
      cupParticles.splice(i, 1);
      continue;
    }
    p.vy += 220 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    cupCtx.save();
    cupCtx.globalAlpha = 1 - p.life / p.maxLife;
    cupCtx.fillStyle = p.color;
    cupCtx.beginPath();
    cupCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    cupCtx.fill();
    cupCtx.restore();
  }

  // 3. Fullscreen FX Canvas (Score popups, sparkles, confetti)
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
      fxCtx.globalAlpha = Math.max(0, 1 - t * 0.85);
      fxCtx.font = "900 22px 'Quicksand', 'Nunito', 'Segoe UI', sans-serif";
      fxCtx.textAlign = "center";
      fxCtx.lineWidth = 4;
      fxCtx.strokeStyle = "#FFFDF9";
      fxCtx.strokeText(p.text, p.x, p.y);
      fxCtx.fillStyle = p.color;
      fxCtx.fillText(p.text, p.x, p.y);
      fxCtx.restore();
    } else if (p.kind === "heart") {
      drawHeart(fxCtx, p.x, p.y, p.size * 1.4, p.color, 1 - t);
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
// DOM INITIALIZATION & RENDERING
// ============================================================================
const dom = {
  hudCafeName: document.getElementById("hud-cafe-name"),
  hudDay: document.getElementById("hud-day"),
  hudGoalText: document.getElementById("hud-goal-text"),
  hudGoalFill: document.getElementById("hud-goal-fill"),
  hudScorePill: document.getElementById("hud-score-pill"),
  hudScore: document.getElementById("hud-score"),
  btnMenu: document.getElementById("btn-menu"),
  btnSound: document.getElementById("btn-sound"),
  soundIcon: document.getElementById("sound-icon"),
  chalkSpecial: document.getElementById("chalk-special"),
  fairyBulbs: document.getElementById("fairy-bulbs"),

  vipWarningBanner: document.getElementById("vip-warning-banner"),
  customerEntity: document.getElementById("customer-entity"),
  customerVipAura: document.getElementById("customer-vip-aura"),
  customerAvatar: document.getElementById("customer-avatar"),
  customerEmote: document.getElementById("customer-emote"),
  orderBubble: document.getElementById("order-bubble"),
  orderCustomerName: document.getElementById("order-customer-name"),
  orderDrinkName: document.getElementById("order-drink-name"),
  orderIngredientsRow: document.getElementById("order-ingredients-row"),
  patienceFill: document.getElementById("patience-fill"),
  oopsToast: document.getElementById("oops-toast"),

  toppingsGrid: document.getElementById("toppings-grid"),
  basesGrid: document.getElementById("bases-grid"),
  finishesGrid: document.getElementById("finishes-grid"),
  cupTags: document.getElementById("cup-tags"),
  cupWrapper: document.getElementById("cup-wrapper"),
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
  dayModalUnlock: document.getElementById("day-modal-unlock"),
  btnDayContinue: document.getElementById("btn-day-continue"),

  menuModal: document.getElementById("menu-modal"),
  menuBody: document.getElementById("menu-body"),
  btnCloseMenu: document.getElementById("btn-close-menu"),

  victoryOverlay: document.getElementById("victory-overlay"),
  victoryStars: document.getElementById("victory-stars"),
  victoryScore: document.getElementById("victory-score"),
  letterToPlayer: document.getElementById("letter-to-player"),
  letterSecretMessage: document.getElementById("letter-secret-message"),
  letterFromCafe: document.getElementById("letter-from-cafe"),
  btnPlayAgain: document.getElementById("btn-play-again"),
};

function applyConfigTexts() {
  document.title = `${GAME_CONFIG.cafeName} — Boba & Brew`;
  dom.hudCafeName.textContent = GAME_CONFIG.cafeName;
  dom.titleCafeName.textContent = GAME_CONFIG.cafeName;
  dom.titleWelcomePlayer.textContent = `Welcome, ${GAME_CONFIG.playerName}!`;
  dom.letterToPlayer.textContent = `For: ${GAME_CONFIG.playerName}`;
  dom.letterSecretMessage.textContent = GAME_CONFIG.vipSecretMessage;
  dom.letterFromCafe.textContent = `— ${GAME_CONFIG.cafeName}`;
  dom.chalkSpecial.textContent = GAME_CONFIG.customDrinkNames.strawberry;
}

function buildFairyLights() {
  const colors = ["#FFD166", "#FFB7C5", "#A8D5BA", "#FFE5B4"];
  dom.fairyBulbs.innerHTML = "";
  for (let i = 0; i < 16; i++) {
    const bulb = document.createElement("div");
    bulb.className = "fairy-bulb";
    const c = colors[i % colors.length];
    bulb.style.background = c;
    bulb.style.boxShadow = `0 0 10px ${c}, 0 0 18px ${c}`;
    dom.fairyBulbs.appendChild(bulb);
  }
}

function buildIngredientButtons() {
  const createBtn = (ing) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ing-btn";
    btn.dataset.ingredient = ing.id;
    btn.innerHTML = `
      ${ing.unlockDay === 2 ? `<span class="ing-badge-new hidden" data-unlock-badge="${ing.id}">NEW!</span>` : ""}
      <div class="ing-icon-wrap">${getIngredientSVG(ing.id)}</div>
      <span class="ing-label">${ing.name}</span>
      ${ing.sub ? `<span class="ing-sub">${ing.sub}</span>` : ""}
    `;
    btn.addEventListener("click", () => handleIngredientClick(ing.id));
    return btn;
  };

  dom.toppingsGrid.innerHTML = "";
  ["pearls", "poppingBoba", "brownSugar"].forEach((id) =>
    dom.toppingsGrid.appendChild(createBtn(INGREDIENTS[id]))
  );

  dom.basesGrid.innerHTML = "";
  ["strawberry", "matcha", "classic", "coffee"].forEach((id) =>
    dom.basesGrid.appendChild(createBtn(INGREDIENTS[id]))
  );

  dom.finishesGrid.innerHTML = "";
  ["ice", "whippedCream", "cookieCrumble", "straw"].forEach((id) =>
    dom.finishesGrid.appendChild(createBtn(INGREDIENTS[id]))
  );
}

function buildMenuModal() {
  const bases = ["strawberry", "matcha", "classic", "coffee"];
  const toppings = ["pearls", "poppingBoba", "brownSugar"];
  const finishes = ["ice", "whippedCream", "cookieCrumble", "straw"];

  const renderGroup = (title, ids) => `
    <div>
      <div class="menu-section-title">${title}</div>
      <div class="menu-items-grid">
        ${ids
          .map((id) => {
            const item = INGREDIENTS[id];
            return `
              <div class="menu-item-card">
                <div class="ing-icon-wrap" style="width:36px;height:36px;">${getIngredientSVG(id)}</div>
                <div class="menu-item-info">
                  <strong>${item.name}</strong>
                  <span>${item.sub || "Mix-in / Topping"}</span>
                </div>
              </div>`;
          })
          .join("")}
      </div>
    </div>
  `;

  const vipHtml = `
    <div>
      <div class="menu-section-title">✨ Secret VIP Special</div>
      <div class="menu-items-grid">
        <div class="menu-item-card vip-card">
          <div class="ing-icon-wrap" style="width:36px;height:36px;">${getIngredientSVG("strawberry")}</div>
          <div class="menu-item-info">
            <strong>${GAME_CONFIG.vipOrderName}</strong>
            <span>Pearls + ${GAME_CONFIG.customDrinkNames.strawberry} + Whipped Cream + Cute Straw</span>
          </div>
        </div>
      </div>
    </div>
  `;

  dom.menuBody.innerHTML =
    renderGroup("Signature Drinks & Bases", bases) +
    renderGroup("Bottom Toppings", toppings) +
    renderGroup("Finishing Touches", finishes) +
    vipHtml;
}

// ============================================================================
// CUP ASSEMBLY HELPERS
// ============================================================================
function getActiveBaseId() {
  for (const id of state.cupIngredients) {
    if (INGREDIENTS[id] && INGREDIENTS[id].category === "base") {
      return id;
    }
  }
  return null;
}

function handleIngredientClick(id) {
  if (state.phase !== "playing" || state.isServingLock) return;
  const ing = INGREDIENTS[id];
  if (!ing) return;

  if (state.cupIngredients.has(id)) {
    // Allow toggling an ingredient off smoothly
    state.cupIngredients.delete(id);
    audioFX.playPop();
  } else {
    // If choosing a new drink base, replace any previous base cleanly
    if (ing.category === "base") {
      const prevBase = getActiveBaseId();
      if (prevBase) state.cupIngredients.delete(prevBase);
    }
    state.cupIngredients.add(id);

    // Sound & splash feedback
    if (ing.sound === "whoosh") {
      audioFX.playWhoosh();
      spawnCupSplash(ing.color);
    } else if (ing.sound === "ice") {
      audioFX.playIce();
      spawnCupSplash("#D8F3FF");
    } else if (ing.sound === "cream") {
      audioFX.playCream();
    } else {
      audioFX.playPop();
      spawnCupSplash("#FFD166");
    }
  }

  triggerCupPop();
  syncCupVisuals();
}

function triggerCupPop() {
  dom.cupWrapper.classList.remove("bounce-pop");
  void dom.cupWrapper.offsetWidth;
  dom.cupWrapper.classList.add("bounce-pop");
}

function syncCupVisuals() {
  // Sync SVG layers
  const layerIds = [
    "brownSugar",
    "pearls",
    "poppingBoba",
    "ice",
    "whippedCream",
    "cookieCrumble",
    "straw",
  ];
  layerIds.forEach((id) => {
    const el = document.getElementById(`cup-layer-${id}`);
    if (el) {
      el.classList.toggle("hidden", !state.cupIngredients.has(id));
    }
  });

  // Sync button checkmarks
  document.querySelectorAll(".ing-btn").forEach((btn) => {
    btn.classList.toggle("is-in-cup", state.cupIngredients.has(btn.dataset.ingredient));
  });

  // Sync cup tags bar
  if (state.cupIngredients.size === 0) {
    dom.cupTags.innerHTML = `<span class="cup-tag-empty">Empty Cup — Click ingredients!</span>`;
  } else {
    dom.cupTags.innerHTML = Array.from(state.cupIngredients)
      .map((id) => `<span class="cup-tag-pill">${INGREDIENTS[id].short}</span>`)
      .join("");
  }

  // Highlight matching chips in the customer's speech bubble
  document.querySelectorAll(".order-chip[data-req]").forEach((chip) => {
    chip.classList.toggle("is-done", state.cupIngredients.has(chip.dataset.req));
  });
}

function clearCup(playSound = true) {
  if (state.cupIngredients.size > 0 && playSound) {
    audioFX.playThud();
  }
  state.cupIngredients.clear();
  syncCupVisuals();
}

// ============================================================================
// ORDER & CUSTOMER FLOW
// ============================================================================
function updateHud() {
  const script = DAY_SCRIPTS[state.day];
  dom.hudDay.textContent = `Day ${state.day} / 3`;
  dom.hudGoalText.textContent = `${state.servedToday} / ${script.goal} Served`;
  const pct = Math.min(100, (state.servedToday / script.goal) * 100);
  dom.hudGoalFill.style.width = `${pct}%`;
  dom.hudScore.textContent = String(state.score);

  // Show NEW! badges on Day 2 unlocked items
  document.querySelectorAll("[data-unlock-badge]").forEach((el) => {
    el.classList.toggle("hidden", state.day < 2);
  });

  if (state.day >= 2) {
    dom.chalkSpecial.textContent = GAME_CONFIG.customDrinkNames.coffee;
  } else {
    dom.chalkSpecial.textContent = GAME_CONFIG.customDrinkNames.strawberry;
  }
}

function spawnNextCustomer() {
  const script = DAY_SCRIPTS[state.day];
  const order = script.orders[state.orderIndex];
  if (!order) return;

  state.currentOrder = order;
  state.patienceMax = order.patienceSeconds || script.patienceSeconds;
  state.patienceRemaining = state.patienceMax;
  state.isServingLock = false;

  // Dramatic warning banner right before VIP walks up
  if (order.isVip) {
    state.phase = "transition";
    dom.vipWarningBanner.classList.remove("hidden");
    audioFX.playVipAlert();
    setTimeout(() => {
      state.phase = "playing";
      presentCustomer(order);
    }, 1700);
  } else {
    dom.vipWarningBanner.classList.add("hidden");
    presentCustomer(order);
  }
}

function presentCustomer(order) {
  const custInfo = CUSTOMER_TYPES[order.customer];
  dom.customerAvatar.innerHTML = getCustomerSVG(order.customer, "normal");
  dom.customerAvatar.classList.remove("happy-hop");
  dom.customerEmote.classList.add("hidden");
  dom.customerVipAura.classList.toggle("hidden", !order.isVip);
  dom.orderBubble.classList.toggle("is-vip", Boolean(order.isVip));

  dom.orderCustomerName.textContent = custInfo.label;
  dom.orderDrinkName.textContent = order.drinkName;

  // Render [Cup] + stacked ingredient icons
  const chips = [
    `<div class="order-chip is-done">
      <div class="order-chip-icon">${getIngredientSVG("cup")}</div>
      <span class="order-chip-label">Cup</span>
    </div>`,
  ];

  order.ingredients.forEach((id) => {
    const ing = INGREDIENTS[id];
    chips.push(`<span class="order-plus">+</span>`);
    chips.push(`
      <div class="order-chip" data-req="${id}">
        <div class="order-chip-icon">${getIngredientSVG(id)}</div>
        <span class="order-chip-label">${ing.short}</span>
      </div>
    `);
  });

  dom.orderIngredientsRow.innerHTML = chips.join("");
  updatePatienceBar();
  syncCupVisuals();

  // Slide customer smoothly into view
  dom.customerEntity.classList.remove("is-leaving");
  dom.customerEntity.classList.add("is-offscreen");
  void dom.customerEntity.offsetWidth;
  requestAnimationFrame(() => {
    dom.customerEntity.classList.remove("is-offscreen");
  });
}

function updatePatienceBar() {
  const pct = Math.max(0, (state.patienceRemaining / state.patienceMax) * 100);
  dom.patienceFill.style.width = `${pct}%`;
  if (pct > 55) {
    dom.patienceFill.style.backgroundColor = "#5EC27B";
  } else if (pct > 25) {
    dom.patienceFill.style.backgroundColor = "#FFD166";
  } else {
    dom.patienceFill.style.backgroundColor = "#F27D7D";
  }
}

function setsEqual(setA, arrB) {
  if (setA.size !== arrB.length) return false;
  for (const item of arrB) {
    if (!setA.has(item)) return false;
  }
  return true;
}

function handleServeClick() {
  if (state.phase !== "playing" || state.isServingLock || !state.currentOrder) return;

  const isMatch = setsEqual(state.cupIngredients, state.currentOrder.ingredients);
  if (!isMatch) {
    // Gentle shake & oops bubble (no harsh game over!)
    audioFX.playOops();
    dom.cupWrapper.classList.remove("shake");
    void dom.cupWrapper.offsetWidth;
    dom.cupWrapper.classList.add("shake");

    dom.oopsToast.textContent =
      state.cupIngredients.size === 0
        ? "Cup is empty! Mix ingredients first 🧋"
        : "Oops! Check the order 🧋";
    dom.oopsToast.classList.remove("hidden");
    clearTimeout(state.oopsTimeout);
    state.oopsTimeout = setTimeout(() => dom.oopsToast.classList.add("hidden"), 2000);
    return;
  }

  // Exact match!
  state.isServingLock = true;
  dom.oopsToast.classList.add("hidden");

  const speedRatio = state.patienceRemaining / state.patienceMax;
  const basePts = state.currentOrder.isVip ? 250 : 100;
  const speedBonus = Math.round(speedRatio * 50);
  const totalEarned = basePts + speedBonus;

  state.score += totalEarned;
  state.servedToday += 1;

  // Happy customer animation & sound
  audioFX.playDing();
  dom.customerAvatar.innerHTML = getCustomerSVG(state.currentOrder.customer, "happy");
  dom.customerAvatar.classList.add("happy-hop");
  dom.customerEmote.textContent = state.currentOrder.isVip ? "💖✨" : "❤️😊";
  dom.customerEmote.classList.remove("hidden");

  // Bump score pill
  dom.hudScorePill.classList.remove("bump");
  void dom.hudScorePill.offsetWidth;
  dom.hudScorePill.classList.add("bump");
  updateHud();

  // Particle popups near customer/cup
  const rect = dom.customerAvatar.getBoundingClientRect();
  const px = rect.left + rect.width * 0.5;
  const py = rect.top + 25;
  spawnFloatingScore(px, py, `+${totalEarned} ❤️`, "#FF5D8F");
  if (speedBonus >= 25) {
    spawnFloatingScore(px + 55, py + 24, `+${speedBonus} ⚡ Speed!`, "#E89B2D");
  }
  spawnServeSparkles(px, py + 30, state.currentOrder.isVip);

  const wasVip = Boolean(state.currentOrder.isVip);
  clearCup(false);

  setTimeout(() => {
    dom.customerEntity.classList.add("is-leaving");
    setTimeout(() => {
      dom.customerEntity.classList.remove("is-leaving");
      dom.customerEntity.classList.add("is-offscreen");
      advanceProgression(wasVip);
    }, 450);
  }, 850);
}

function advanceProgression(wasVip) {
  if (wasVip) {
    triggerVictoryScreen();
    return;
  }

  const script = DAY_SCRIPTS[state.day];
  state.orderIndex += 1;

  if (state.orderIndex < script.orders.length) {
    spawnNextCustomer();
  } else {
    // Move to next day
    state.day += 1;
    state.orderIndex = 0;
    state.servedToday = 0;
    updateHud();
    showDayTransitionBanner(state.day);
  }
}

function showDayTransitionBanner(dayNum) {
  state.phase = "transition";
  dom.dayBannerOverlay.classList.remove("hidden");

  if (dayNum === 2) {
    dom.dayModalBadge.textContent = "DAY 2 / 3";
    dom.dayModalTitle.textContent = "✨ Signature Drink Unlocked! ✨";
    dom.dayModalDesc.textContent =
      "Customers are loving your cozy brews! Things are picking up speed—watch for our new café favorites!";
    dom.dayModalUnlock.innerHTML = `☕ Unlocked: <strong>${GAME_CONFIG.customDrinkNames.coffee}</strong> &amp; <strong>Cookie Crumble</strong>!`;
    dom.dayModalUnlock.classList.remove("hidden");
    audioFX.playVipAlert();
  } else {
    dom.dayModalBadge.textContent = "DAY 3 / 3 — FINALE";
    dom.dayModalTitle.textContent = "Final Café Rush!";
    dom.dayModalDesc.textContent =
      "Serve 3 speedy afternoon regulars, and keep an eye out for a very special visitor arriving soon...";
    dom.dayModalUnlock.classList.add("hidden");
    audioFX.playDing();
  }
}

function triggerVictoryScreen() {
  state.phase = "victory";
  dom.vipWarningBanner.classList.add("hidden");

  // Star rating based on score
  let stars = "⭐⭐⭐";
  if (state.score < 1100) stars = "⭐⭐";
  if (state.score < 700) stars = "⭐";
  dom.victoryStars.textContent = stars;
  dom.victoryScore.textContent = String(state.score);

  dom.victoryOverlay.classList.remove("hidden");
  audioFX.playVictoryArpeggio();
  spawnVictoryCelebration();
}

function startNewGame() {
  state.day = 1;
  state.orderIndex = 0;
  state.servedToday = 0;
  state.score = 0;
  state.phase = "playing";
  state.currentOrder = null;
  state.isServingLock = false;
  dom.vipWarningBanner.classList.add("hidden");
  dom.titleOverlay.classList.add("hidden");
  dom.dayBannerOverlay.classList.add("hidden");
  dom.victoryOverlay.classList.add("hidden");
  clearCup(false);
  updateHud();
  audioFX.playDing();
  spawnNextCustomer();
}

// ============================================================================
// MAIN ANIMATION LOOP
// ============================================================================
function gameLoop(timestamp) {
  if (!state.lastFrameTime) state.lastFrameTime = timestamp;
  const dt = Math.min(0.1, (timestamp - state.lastFrameTime) / 1000);
  state.lastFrameTime = timestamp;

  // Update patience timer during active gameplay (paused while Menu modal is open)
  const isMenuOpen = !dom.menuModal.classList.contains("hidden");
  if (state.phase === "playing" && state.currentOrder && !state.isServingLock && !isMenuOpen) {
    if (state.patienceRemaining > 0) {
      state.patienceRemaining = Math.max(0, state.patienceRemaining - dt);
      updatePatienceBar();
      if (state.patienceRemaining === 0) {
        // Cozy behavior: gentle pout, lose speed bonus, never harsh game-over
        dom.customerAvatar.innerHTML = getCustomerSVG(state.currentOrder.customer, "pout");
        dom.customerEmote.textContent = "🥺 Take your time~";
        dom.customerEmote.classList.remove("hidden");
      }
    }
  }

  updateAndDrawCanvases(dt, timestamp / 1000);
  requestAnimationFrame(gameLoop);
}

// ============================================================================
// EVENT LISTENERS & BOOTSTRAP
// ============================================================================
function init() {
  applyConfigTexts();
  buildFairyLights();
  buildIngredientButtons();
  buildMenuModal();
  resizeCanvases();
  updateHud();

  window.addEventListener("resize", resizeCanvases);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", resizeCanvases);
  }

  dom.btnStart.addEventListener("click", startNewGame);
  dom.btnPlayAgain.addEventListener("click", startNewGame);

  dom.btnDayContinue.addEventListener("click", () => {
    dom.dayBannerOverlay.classList.add("hidden");
    state.phase = "playing";
    spawnNextCustomer();
  });

  dom.btnTrash.addEventListener("click", () => {
    if (state.phase !== "playing" || state.isServingLock) return;
    clearCup(true);
  });

  dom.btnServe.addEventListener("click", handleServeClick);

  dom.btnSound.addEventListener("click", () => {
    const muted = audioFX.toggleMute();
    dom.soundIcon.textContent = muted ? "🔇" : "🔊";
  });

  dom.btnMenu.addEventListener("click", () => {
    dom.menuModal.classList.remove("hidden");
  });

  dom.btnCloseMenu.addEventListener("click", () => {
    dom.menuModal.classList.add("hidden");
  });

  dom.menuModal.addEventListener("click", (e) => {
    if (e.target === dom.menuModal) {
      dom.menuModal.classList.add("hidden");
    }
  });

  requestAnimationFrame(gameLoop);
}

init();
