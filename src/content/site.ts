import { pages, photos, type Img } from "./assets.generated";

/**
 * Site-wide content.
 *
 * The Polaroid caption in `vision` is still a placeholder; everything else is Svetha's own text.
 */

export const site = {
  name: "SVAN",
  designer: "Svetha",
  role: "Knitwear Designer",
  description:
    "SVAN — the portfolio of knitwear designer Svetha. Knitwear, print, kidswear, menswear and editorial work.",
};

export type Slide = Img & { alt: string; caption: string; credit?: string };

/** Photographs shown on the Profile camera's LCD. */
export const profileSlides: Slide[] = [
  { ...photos["profile-1"], alt: "Svetha in a black shirt, arms folded, against a grey textured wall", caption: "SVETHA — PORTRAIT" },
  { ...photos["profile-2"], alt: "Svetha taking a mirror selfie in a light denim shirt", caption: "SVETHA — SELF PORTRAIT" },
  { src: "/images/frames/the-art-of-becoming-b.webp", w: 960, h: 1200, alt: "Editorial portrait from The Art of Becoming, shot by Svetha", caption: "THE ART OF BECOMING", credit: "Shot by Svetha" },
  { src: "/images/frames/analogue-nostalgia-a.webp", w: 960, h: 1200, alt: "Model in a red track jacket by a tall window, from Analogue Nostalgia", caption: "ANALOGUE NOSTALGIA", credit: "Collection by Svetha" },
  { src: "/images/frames/found-and-crafted-b.webp", w: 960, h: 1200, alt: "Two models in Pour Lui summer menswear in a park", caption: "FOUND & CRAFTED", credit: "Collection by Svetha & team" },
];

export const profile = {
  photo: photos["profile-1"],
  about:
    "I'm Svetha, a knitwear design student in my final year at NIFT. I work mainly with product development, trend research, flat knitting, and the Adobe suite, most of what I know, and I'm excited to actually put it to use. I'm someone who loves both software and making things by hand, and flat knitting is where that really comes together for me. I'm ambitious and like learning new things, but I also believe patience is what actually gets you the results you want.",
  experience: [
    {
      title: "Summer Internship",
      place: "Farfalla Penco Apparels LLP, Kerala",
      years: "2026",
      points: [
        "Assisted in developing new styles and design concepts for the brand.",
        "Designed tags and packaging for the launch of the brand’s new line.",
      ],
    },
  ],
  education: [
    {
      title: "B.Des (Knitwear Design)",
      place: "National Institute of Fashion Technology, Kannur",
      years: "2023 – 2027",
      note: "CGPA: 8.7",
    },
    {
      title: "Semester Exchange",
      place: "Saxion University of Applied Sciences, Netherlands",
      years: "February – July 2026",
    },
  ] as { title: string; place: string; years: string; note?: string }[],
  skills: [
    "Product Development",
    "Garment Construction",
    "Computerised Knitting",
    "Hand Knitting",
    "Print Design",
    "Trend Forecasting Research",
  ],
  software: ["Adobe Suite", "CLO 3D", "SDS-ONE APEX (Shima Seiki)", "Stoll M1 Plus", "Santoni"],
};

/** Shown beside the SVAN logo when it is hovered or clicked. */
export const svanStory = [
  "SVAN is a personal design identity derived from the combination of my name, Svetha, and the swan, symbolising resilience, patience and perseverance.",
  "It reflects my approach to design: embracing different ideas, exploring diverse influences and bringing seemingly unrelated elements together to create something cohesive. I believe in finding connections within complexity and creating possibilities through integration.",
  "Rooted in curiosity, adaptability and persistence, SVAN represents a continuous process of exploration, evolution and growth.",
];

export const vision = {
  polaroid: { ...photos["profile-1"], alt: "Polaroid portrait of Svetha" },
  polaroidCaption: "svetha, between fittings",
  title: "Making Space for Everything",
  paragraphs: [
    "I believe in the coexistence of different ideas, elements, and influences. My approach is rooted in accommodating diversity and bringing seemingly unrelated things together to create something cohesive.",
    "I am drawn to complexity, not for the sake of complication, but for the possibilities it holds. I seek to find connections, establish harmony between differences, and discover ease within complexity. For me, design is about integration rather than isolation, and creating meaningful outcomes through the coming together of different elements.",
  ],
};

export const contact = {
  email: "svetha165@gmail.com",
  phone: "+91 94421 37371",
  phoneHref: "tel:+919442137371",
  linkedin: "https://www.linkedin.com/in/svetha-vijayakumar",
  linkedinLabel: "linkedin.com/in/svetha-vijayakumar",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "profile", label: "Profile" },
  { id: "projects", label: "Projects" },
  { id: "vision", label: "Vision" },
  { id: "contact", label: "Contact" },
] as const;

export { pages };
