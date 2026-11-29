export interface WidgetDesignSystem {
  id: string;
  number: number;
  name: string;
  tagline: string;
  vibe: string;
  fit: string;
  category: "physical" | "tactile" | "retro" | "refined" | "atmospheric";
  rules: string[];
  linkButtonSpec: string;
  killShot?: string;
  tokens: {
    border: string;
    shadow: string;
    radius: string;
    bg: string;
    accent: string;
    fontDisplay: string;
    fontBody: string;
  };
  sample: {
    title: string;
    subtitle: string;
    slug: string;
    badge: string;
    url: string;
  };
}

export const WIDGET_DESIGN_SYSTEMS: WidgetDesignSystem[] = [
  // 1. Neo-brutalist
  {
    id: "neo-brutalist",
    number: 1,
    name: "Neo-brutalist",
    tagline: "Bold, physical, unapologetic.",
    vibe: "Loud, physical, hard",
    fit: "Bold users, dev tools, statement pages",
    category: "physical",
    rules: [
      "2px solid #111 border on everything",
      "4px hard-offset shadow (bottom-right, no blur)",
      "Zero radius (sharp corners)",
      "One punchy accent (canary yellow #FFE600)",
      "Uppercase display type, 700+ weight",
    ],
    linkButtonSpec:
      "Cream bg, 2px border, 4px shadow, uppercase label, arrow icon on the right. Hover: translate -2px, -2px; shadow grows to 6px. Pressed: translate +2px, +2px; shadow shrinks to 2px.",
    tokens: {
      border: "2px solid #000000",
      shadow: "4px 4px 0px 0px #000000",
      radius: "0px",
      bg: "#FFFDF8",
      accent: "#FFE600",
      fontDisplay: "Inter, sans-serif (700+ uppercase)",
      fontBody: "Inter, sans-serif",
    },
    sample: {
      title: "EXPLORE DESIGN REPOSITORY",
      subtitle: "14 Production Starters & System Tokens",
      slug: "GITHUB // iamdeepakmardi",
      badge: "LIVE REPO",
      url: "https://github.com/iamdeepakmardi/Linkdeck",
    },
  },

  // 2. Glassmorphism
  {
    id: "glassmorphism",
    number: 2,
    name: "Glassmorphism",
    tagline: "Frosted glass over a colored backdrop.",
    vibe: "Frosted, layered, airy",
    fit: "Modern portfolios, designers, strong imagery",
    category: "atmospheric",
    rules: [
      "background: rgba(255, 255, 255, 0.15)",
      "backdrop-filter: blur(20px) saturate(1.8)",
      "1px border rgba(255, 255, 255, 0.25)",
      "16px radius (rounded-2xl)",
      "Soft shadow: 0 8px 32px rgba(0,0,0,0.1)",
      "Requires a colorful backdrop gradient behind widgets",
    ],
    linkButtonSpec:
      "Translucent white card, blurred, subtle white border. Icon and text sit on top. Hover: background opacity goes from 0.15 to 0.28.",
    killShot:
      "Without a vibrant gradient or imagery backdrop, it looks like a plain white card. Shipped with a default glowing gradient canvas.",
    tokens: {
      border: "1px solid rgba(255, 255, 255, 0.25)",
      shadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
      radius: "16px",
      bg: "rgba(255, 255, 255, 0.15)",
      accent: "#7DD3FC",
      fontDisplay: "Inter, sans-serif",
      fontBody: "Inter, sans-serif",
    },
    sample: {
      title: "Spatial Audio & 3D WebGL Reel",
      subtitle: "Interactive three.js shaders and soundscapes",
      slug: "PORTFOLIO · 2026",
      badge: "NEW REEL",
      url: "https://example.com/spatial",
    },
  },

  // 3. Neumorphism
  {
    id: "neumorphism",
    number: 3,
    name: "Neumorphism",
    tagline: "Soft, extruded, tactile.",
    vibe: "Soft, extruded, tactile",
    fit: "Calm personal pages, minimalists, audio enthusiasts",
    category: "tactile",
    rules: [
      "Same color as background (#E2E8F0 soft slate)",
      "Two shadows: 4px 4px 10px on bottom-right + -4px -4px 10px white on top-left",
      "No border (seamless physical extrusion)",
      "12–16px radius",
      "Forced #111 high-contrast text to guarantee WCAG compliance",
    ],
    linkButtonSpec:
      "Same color as page bg, extruded out like a physical mechanical key. Hover/Active: shadow inverts to inset pressed state.",
    killShot:
      "Low contrast fails WCAG if unmanaged. Linkdeck forces text to #111827 and sets background 14% darker than highlight source.",
    tokens: {
      border: "none",
      shadow: "5px 5px 12px #c8d0dc, -5px -5px 12px #ffffff",
      radius: "16px",
      bg: "#E2E8F0",
      accent: "#2563EB",
      fontDisplay: "Inter, sans-serif",
      fontBody: "Inter, sans-serif",
    },
    sample: {
      title: "Deep Focus Soundscapes (32kHz)",
      subtitle: "Tactile mechanical playlist key",
      slug: "AMBIENT // 42 MIN",
      badge: "EXTRUDED KEY",
      url: "https://example.com/focus",
    },
  },

  // 4. Claymorphism
  {
    id: "claymorphism",
    number: 4,
    name: "Claymorphism",
    tagline: "Puffy, 3D, tactile clay.",
    vibe: "Puffy, 3D, playful",
    fit: "Creators, kids-adjacent, wellness, 3D illustrators",
    category: "tactile",
    rules: [
      "3D-looking puffy bulbous shapes",
      "Two shadows: outer 0 20px 40px rgba(0,0,0,0.12) + inner inset 0 -4px 8px rgba(0,0,0,0.08) + top highlight",
      "24px+ radius (pill-shaped everything)",
      "Bright pastel palette: mint, coral, sky, lavender",
      "Rounded chunky type (font-extrabold)",
    ],
    linkButtonSpec:
      "Pill-shaped, thick, feels like a squishy candy. Hover: scale 1.03 with a bouncy spring curve.",
    tokens: {
      border: "none",
      shadow: "0 20px 40px rgba(0,0,0,0.12), inset 0 -4px 8px rgba(0,0,0,0.08), inset 0 4px 6px rgba(255,255,255,0.7)",
      radius: "28px",
      bg: "#A6FAE2",
      accent: "#FF8E72",
      fontDisplay: "system-ui, sans-serif (extrabold)",
      fontBody: "system-ui, sans-serif",
    },
    sample: {
      title: "Get 3D Sticker & Brush Pack 🍬",
      subtitle: "Over 120 squishy clay assets for Figma",
      slug: "GUMROAD // $14",
      badge: "SQUISHY PILL",
      url: "https://example.com/clay-stickers",
    },
  },

  // 6. Terminal / CRT
  {
    id: "terminal",
    number: 6,
    name: "Terminal / CRT",
    tagline: "Retro computing, phosphor glow.",
    vibe: "Retro computing, phosphor glow",
    fit: "Developers, hackers, cyberpunk-adjacent brands",
    category: "retro",
    rules: [
      "Dark background (#0A0E0A)",
      "Monospace font everywhere (JetBrains Mono / IBM Plex)",
      "Green (#00FF41) or amber phosphor glow accent",
      "Scanline overlay & subtle CRT curvature",
      "Blinking cursor on active elements",
    ],
    linkButtonSpec:
      "Looks like a terminal command — > ./read-distributed-systems.sh with '$' prompt character. Hover: background fills with faint green phosphor bloom.",
    tokens: {
      border: "1px solid #00FF41",
      shadow: "0 0 16px rgba(0, 255, 65, 0.25)",
      radius: "4px",
      bg: "#0A0E0A",
      accent: "#00FF41",
      fontDisplay: "JetBrains Mono, monospace",
      fontBody: "JetBrains Mono, monospace",
    },
    sample: {
      title: "> ./launch_distributed_handbook.sh",
      subtitle: "V8 isolate execution and consensus algorithms",
      slug: "TTY_01 // 200 OK",
      badge: "LIVE PHOSPHOR",
      url: "https://example.com/handbook",
    },
  },

  // 7. Swiss / International
  {
    id: "swiss",
    number: 7,
    name: "Swiss / International",
    tagline: "Grid, Helvetica, restraint.",
    vibe: "Grid, Helvetica, austere",
    fit: "Designers, agencies, editorial, architects",
    category: "physical",
    rules: [
      "Strict 12-column grid alignment",
      "Helvetica Neue or neo-grotesque type hierarchy",
      "Pure black + white + one Swiss red (#E30613)",
      "No rounded corners (sharp zero radius)",
      "Asymmetric layout, left-aligned, generous whitespace",
    ],
    linkButtonSpec:
      "Looks like a precision table row. Left-aligned label with index '01 // ARCHIVE', hairline rule below, tiny arrow on the right. Almost no decoration.",
    tokens: {
      border: "1px solid #000000",
      shadow: "none",
      radius: "0px",
      bg: "#FFFFFF",
      accent: "#E30613",
      fontDisplay: "Helvetica Neue, Inter, sans-serif",
      fontBody: "Helvetica Neue, Inter, sans-serif",
    },
    sample: {
      title: "01 // Architectural Archive & Monograph",
      subtitle: "Selected residential and brutalist structures",
      slug: "ZÜRICH · 2026",
      badge: "SWISS GRID",
      url: "https://example.com/swiss-archive",
    },
  },

  // 8. Editorial / Magazine
  {
    id: "editorial",
    number: 8,
    name: "Editorial / Magazine",
    tagline: "Serif display, columns, quiet confidence.",
    vibe: "Serif, columns, refined",
    fit: "Writers, journalists, essayists, personal sites",
    category: "refined",
    rules: [
      "Display serif for headings (Instrument Serif, Fraunces)",
      "Body sans for reading (Inter)",
      "Italic used for emphasis, not bold",
      "Hairline rules between sections",
      "8-column reading grid with generous line-height (1.6+)",
      "Warm off-white newsprint paper tone (#FAF7F2)",
    ],
    linkButtonSpec:
      "Looks like a chapter heading — big serif label on the left, tiny mono slug on the right. Rule below. Title glides in italic on hover.",
    tokens: {
      border: "1px solid rgba(0, 0, 0, 0.12)",
      shadow: "none",
      radius: "4px",
      bg: "#FAF7F2",
      accent: "#8B261E",
      fontDisplay: "Instrument Serif, Georgia, serif",
      fontBody: "Inter, sans-serif",
    },
    sample: {
      title: "The Architecture of Silence",
      subtitle: "On digital stillness, typography, and calm software",
      slug: "VOL. 04 · 12 MIN READ",
      badge: "ESSAY",
      url: "https://example.com/silence-essay",
    },
  },

  // 13. Cyberpunk / Neon
  {
    id: "cyberpunk",
    number: 13,
    name: "Cyberpunk / Neon",
    tagline: "Dark, glowing, dystopian.",
    vibe: "Dark, glowing, dystopian",
    fit: "Gaming, tech, crypto, hardware hackers",
    category: "atmospheric",
    rules: [
      "Deep black (#0A0A0F) background",
      "Neon accents: electric cyan (#00F0FF) & magenta (#FF007F)",
      "Laser glow via box-shadow: 0 0 20px rgba(0,240,255,0.4)",
      "Monospace or techno typography",
      "Live data-readout HUD details ('SYS.ONLINE', 'v2.1.4')",
      "Scanline texture overlay",
    ],
    linkButtonSpec:
      "Dark card with a glowing cyan border, monospace label, subtle scanline inside. Hover: border glow intensifies and color shifts to hot magenta.",
    tokens: {
      border: "1px solid #00F0FF",
      shadow: "0 0 20px rgba(0, 240, 255, 0.4), inset 0 0 10px rgba(0, 240, 255, 0.1)",
      radius: "6px",
      bg: "#0A0A0F",
      accent: "#00F0FF",
      fontDisplay: "JetBrains Mono, monospace",
      fontBody: "JetBrains Mono, monospace",
    },
    sample: {
      title: "ACCESS_NEURAL_MAINFRAME.EXE",
      subtitle: "Encrypted stream protocol and telemetry nodes",
      slug: "STATUS // ONLINE [4MS]",
      badge: "NEON HUD",
      url: "https://example.com/cyberpunk",
    },
  },

  // 14. Paper / Stationery
  {
    id: "paper",
    number: 14,
    name: "Paper / Stationery",
    tagline: "Notebook, post-it, index card.",
    vibe: "Notebook, post-it, tactile",
    fit: "Writers, students, personal journals, indie research",
    category: "tactile",
    rules: [
      "Cream background (#FEFAF0) with subtle ruled lines or grid",
      "Wobbly, imperfect natural borders",
      "Ink-black and pencil-lead accents",
      "Post-it note in canary yellow (#FFF785)",
      "Slight rotation on elements (±1.5°)",
      "Washi tape pinning and punched binder hole",
    ],
    linkButtonSpec:
      "An index card or sticky note with torn top edge, punched hole on the left, serif label, slight rotation. Straightens on hover with physical paper lift.",
    tokens: {
      border: "1.5px solid rgba(0, 0, 0, 0.15)",
      shadow: "3px 5px 12px rgba(0, 0, 0, 0.08)",
      radius: "4px",
      bg: "#FEFAF0",
      accent: "#B45309",
      fontDisplay: "Instrument Serif, Georgia, serif",
      fontBody: "Inter, sans-serif",
    },
    sample: {
      title: "Field Notes from Kyoto: Joinery & Stone",
      subtitle: "Photographic observations and wood craftsmanship",
      slug: "RECORD NO. 88 · PINNED",
      badge: "POST-IT",
      url: "https://example.com/kyoto-notes",
    },
  },

  // 20. Kinetic / Motion-first
  {
    id: "kinetic",
    number: 20,
    name: "Kinetic / Motion-first",
    tagline: "The widget moves before you touch it.",
    vibe: "Constant subtle animation",
    fit: "Music, attention-grabbing pages, live performers",
    category: "refined",
    rules: [
      "Subtle perpetual motion: 2–4s smooth floating loops",
      "Hovering accelerates and intensifies the kinetic flow",
      "Continuous marquee ticker: '● STREAMING LIVE ● WORLD TOUR ●'",
      "Careful with prefers-reduced-motion: fully respects accessibility",
      "Living UI: breathing glow ring, pulsing radar arrow",
    ],
    linkButtonSpec:
      "Label has a subtle breathing glow; arrow pulses every 3s. On hover, arrow slides +4px and label brightens with vibrant ambient shimmer.",
    tokens: {
      border: "1px solid rgba(255, 230, 0, 0.4)",
      shadow: "0 0 20px rgba(255, 230, 0, 0.25)",
      radius: "16px",
      bg: "#121214",
      accent: "#FFE600",
      fontDisplay: "Inter, sans-serif",
      fontBody: "Inter, sans-serif",
    },
    sample: {
      title: "STREAM HYPER-POP REMIX (LIVE)",
      subtitle: "3.2M Plays · Kinetic audio visualizer enabled",
      slug: "PULSING // 128 BPM",
      badge: "LIVING MOTION",
      url: "https://example.com/kinetic-stream",
    },
  },
];
