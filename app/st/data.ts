export type Service = {
  key: string;
  name: string;
  word: string;
  style: "fill" | "thin";
  bg: string;
  tint: string;
  deep: string;
  ink: string;
  tone: "dark" | "light";
  img: string;
  tags: string[];
  desc: string;
};

export const SERVICES: Service[] = [
  {
    key: "strategy", name: "STRATEGY", word: "PLANNER", style: "fill",
    bg: "#3A1A0E", tint: "#E1C6AB", deep: "#F05A29", ink: "#F6EBDF", tone: "dark",
    img: "/assets/services/sq/strategy.webp",
    tags: ["BUSINESS STRATEGY", "MARKETING STRATEGY", "DIGITAL STRATEGY"],
    desc: "Growth-focused business plans, marketing roadmaps and digital tools that lift visibility, engagement and your online presence.",
  },
  {
    key: "branding", name: "BRANDING", word: "ICON", style: "thin",
    bg: "#F05A29", tint: "#F6EBDF", deep: "#3A1A0E", ink: "#3A1A0E", tone: "dark",
    img: "/assets/services/sq/branding.webp",
    tags: ["BRAND IDENTITY", "BRAND POSITIONING", "BRAND GUIDELINES"],
    desc: "Distinctive identities, sharp market positioning and guidelines that keep every touchpoint consistent.",
  },
  {
    key: "creative", name: "CREATIVE", word: "MAKER", style: "fill",
    bg: "#E1C6AB", tint: "#F05A29", deep: "#3A1A0E", ink: "#3A1A0E", tone: "light",
    img: "/assets/services/sq/creative.webp",
    tags: ["GRAPHIC DESIGN", "WEB DESIGN", "PRINT & PACKAGING"],
    desc: "Visually compelling graphics, user-friendly websites and print & packaging that makes an impact on the shelf.",
  },
  {
    key: "digital", name: "DIGITAL MARKETING", word: "AMPLIFIER", style: "thin",
    bg: "#3A1A0E", tint: "#E1C6AB", deep: "#F05A29", ink: "#F6EBDF", tone: "dark",
    img: "/assets/services/sq/digital-marketing.webp",
    tags: ["SEO", "SOCIAL MEDIA", "CONTENT", "PAID MARKETING"],
    desc: "SEO, social, content and paid campaigns that put your brand right where your audience already is.",
  },
  {
    key: "consulting", name: "CONSULTING", word: "MENTOR", style: "fill",
    bg: "#F05A29", tint: "#F6EBDF", deep: "#3A1A0E", ink: "#3A1A0E", tone: "dark",
    img: "/assets/services/sq/consulting.webp",
    tags: ["ONE-ON-ONE SESSIONS", "WORKSHOPS & TRAINING"],
    desc: "One-on-one consultations, workshops and training that give your team clear direction and the skills to keep going.",
  },
  {
    key: "ip", name: "DIGITAL IP", word: "GUARDIAN", style: "thin",
    bg: "#E1C6AB", tint: "#F05A29", deep: "#3A1A0E", ink: "#3A1A0E", tone: "light",
    img: "/assets/services/sq/ip.webp",
    tags: ["TRADEMARK CAMPAIGNS", "LICENSING SUPPORT", "THOUGHT LEADERSHIP"],
    desc: "Marketing for intellectual property: trademarks, patents and licensing turned into stories people notice.",
  },
  {
    key: "web", name: "WEBSITE & APP", word: "BUILDER", style: "fill",
    bg: "#3A1A0E", tint: "#E1C6AB", deep: "#F05A29", ink: "#F6EBDF", tone: "dark",
    img: "/assets/services/sq/webapp.webp",
    tags: ["CUSTOM WEBSITES", "iOS & ANDROID APPS", "E-COMMERCE"],
    desc: "Crafting digital experiences that engage, convert, and delight, from custom websites to native apps.",
  },
];

export type Brand = { name: string; img: string; color: string; prod: string };

export const BRANDS: Brand[] = [
  { name: "Nike", img: "/assets/case-studies/nike.webp", color: "#C8102E", prod: "/assets/case-elements/shoe.webp" },
  { name: "Starbucks", img: "/assets/case-studies/starbucks.jpg", color: "#00704A", prod: "/assets/case-elements/cup.webp" },
  { name: "Nykaa", img: "/assets/case-studies/nykaa.webp", color: "#E0006E", prod: "/assets/case-elements/lipstick.webp" },
  { name: "Red Bull", img: "/assets/case-studies/red-bull.webp", color: "#254A96", prod: "/assets/case-elements/redbull.webp" },
  { name: "Tira Beauty", img: "/assets/case-studies/tira-beauty.webp", color: "#F08C14", prod: "/assets/case-elements/tube.webp" },
  { name: "Coca-Cola", img: "/assets/case-studies/coca-cola.webp", color: "#E41E2B", prod: "/assets/case-elements/cola.webp" },
  { name: "Saregama", img: "/assets/case-studies/saregama.webp", color: "#1C2E6B", prod: "/assets/case-elements/radio.webp" },
  { name: "Tabasco", img: "/assets/case-studies/tabasco.webp", color: "#2EA046", prod: "/assets/case-elements/tabasco.webp" },
  { name: "IKEA", img: "/assets/case-studies/ikea.webp", color: "#0058A3", prod: "/assets/case-elements/sofa.webp" },
];

export const NAV: [string, string][] = [
  ["HOME", "#top"],
  ["SERVICES", "#services"],
  ["WHY US", "#why"],
  ["WORK", "#work"],
  ["CONTACT", "#contact"],
];
