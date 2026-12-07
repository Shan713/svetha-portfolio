import { pages, photos, type Img } from "./assets.generated";

export type Board = Img & { caption: string; alt: string };

export type Project = {
  slug: string;
  roll: string; // film-roll label, e.g. "01"
  title: string;
  kicker: string;
  facts: { label: string; value: string }[];
  summary: string;
  description: string[];
  concept: string[];
  process: Board[];
  finals: Board[];
  frames: { a: Img; b: Img };
  /** Cover photo: the project's frame on the top film roll and the full-page image when it opens. */
  cover: Img;
  accent: "maroon" | "green" | "brown" | "blue";
  credits?: string[];
};

const frame = (slug: string, v: "a" | "b"): Img => ({ src: `/images/frames/${slug}-${v}.webp`, w: 1200, h: 900 });

function boards(slug: string, list: [number, string][], title: string): Board[] {
  return list
    .filter(([n]) => pages[slug]?.[n])
    .map(([n, caption]) => ({ ...pages[slug][n], caption, alt: `${title} — ${caption}` }));
}

export const projects: Project[] = [
  {
    slug: "phase-one",
    roll: "01",
    title: "Phase One: The Art of Becoming",
    kicker: "Print design collection",
    facts: [
      { label: "Discipline", value: "Print design" },
      { label: "Brand study", value: "Summi Summi" },
      { label: "Client", value: "22–40, creative, colour-led" },
    ],
    summary: "A cocoon wrapped in colour — prints for the first phase of becoming.",
    description: [
      "A print design collection developed for a brand study of Summi Summi, an Australian label that treats clothing as wearable art and calls itself the home of dopamine dressing.",
      "The client is 22 to 40, creative and socially conscious — someone who dresses by mood and reaches for colour and print over anything formal or restrained.",
    ],
    concept: [
      "Phase One represents the beginning of becoming: a moment of protection, pause and joyful containment. It is the passage from darkness to lightness — but rather than silence, this cocoon is wrapped in colour.",
      "Rounded forms, wrapped lines and cocooned motifs suggest quiet growth beneath the surface. Butterflies, chrysalis shells and eye-spots became the motif library; Identity, Movement, Transformation and Awakening became the mood.",
    ],
    process: [],
    finals: [],
    frames: { a: frame("phase-one", "a"), b: frame("phase-one", "b") },
    cover: frame("phase-one", "a"),
    accent: "brown",
    credits: ["Croquis enhanced with AI; final illustrations refined with ChatGPT."],
  },
  {
    slug: "found-and-crafted",
    roll: "02",
    title: "Found & Crafted",
    kicker: "Men's brand & collection — Pour Lui",
    facts: [
      { label: "Brand", value: "Pour Lui (concept)" },
      { label: "Season", value: "Spring / Summer" },
      { label: "Client", value: "Men, 20–40" },
    ],
    summary: "Mediterranean summers, travel memories and handmade craft, for men who travel lightly.",
    description: [
      "Pour Lui is a modern menswear brand built by a team of six, inspired by Mediterranean summers, skilled craftsmanship and the charm of imperfect details. Its sailboat logo is made for men who travel lightly through life.",
      "The brand shows a subtle, artistic take on masculinity: relaxed shapes, unique textures and handmade touches that feel like a never-ending vacation.",
    ],
    concept: [
      "Found & Crafted is inspired by travel memories and handmade craftsmanship — clothing that feels personal and meaningful while staying modern and wearable. Patchwork artwork is drawn from objects, places and moments gathered along the way.",
      "Two colour drops: warm terracotta from sun-faded buildings and ceramics with blues from the sea and evening sky; then soft neutrals lifted by burnt red and yellow. Knitwear was developed on Stoll M1 Plus — an Aran-structure cardigan in poly cotton 2/30s.",
    ],
    process: [],
    finals: [],
    frames: { a: frame("found-and-crafted", "a"), b: frame("found-and-crafted", "b") },
    cover: frame("found-and-crafted", "a"),
    accent: "blue",
    credits: ["Team: Svetha, Katrina, Raluca, Madelief, Melida, Elke.", "AI sketches prompted by Svetha, generated with ChatGPT."],
  },
  {
    slug: "blooming-bonbons",
    roll: "03",
    title: "Blooming Bonbons",
    kicker: "Infant collection for Farfalla",
    facts: [
      { label: "Brand", value: "Farfalla" },
      { label: "Season", value: "Spring / Summer '26" },
      { label: "Client", value: "Girls, 0–3 years" },
    ],
    summary: "The sweet, carefree charm of a garden picnic, for babies 0 to 3.",
    description: [
      "Farfalla is a premium babywear brand associated with Penco Apparels, dressing babies from 0 to 36 months with an emphasis on luxury fabrics and timeless Italian-inspired elegance. Its tagline — \"Crafted with love\" — describes how the clothes are made.",
      "The client: girls aged 0 to 3 from curious, playful, active families, whose parents want clothing that is comfortable, soft on skin and easy to wear.",
    ],
    concept: [
      "Blooming Bonbon celebrates the sweet and carefree charm of childhood through the playful atmosphere of a garden picnic — treats, flowers, checks, patchwork and fruit.",
      "The mood is cute, playful, soft, joyful and sweet. Print explorations turned bonbons, bows and gingham into a family of small repeats for frocks, rompers and sets.",
    ],
    process: [],
    finals: [],
    frames: { a: frame("blooming-bonbons", "a"), b: frame("blooming-bonbons", "b") },
    cover: frame("blooming-bonbons", "a"),
    accent: "maroon",
    credits: ["AI sketches prompted by Svetha, generated with ChatGPT."],
  },
  {
    slug: "seom-story",
    roll: "04",
    title: "Seom Story",
    kicker: "Resortwear collection",
    facts: [
      { label: "Category", value: "Children's resortwear" },
      { label: "Place", value: "Jeju, South Korea" },
      { label: "Client", value: "Girl, 9, child actress" },
    ],
    summary: "Jeju — the island of wind, stone and women — as a holiday told through three friends.",
    description: [
      "A resortwear collection designed for a nine-year-old South Korean child actress: playful, cheerful and confident, needing age-appropriate clothing that balances comfort, function and elegance.",
      "\"Seom\" means island. The collection follows Eun Seo on her trip to Jeju.",
    ],
    concept: [
      "Jeju calls itself Samda-do, the island of three abundances: wind, stone and women. The collection turns that saying into a story — the wind that tugs at her hem, the round, big-eyed stone guardians who watch over her, and the brave sea-diving grandmothers whose bright buoys bob offshore.",
      "Knit explorations translated the island into surface: tucks for volcanic rock, open structures with laddering for sea and wind.",
    ],
    process: [],
    finals: [],
    frames: { a: frame("seom-story", "a"), b: frame("seom-story", "b") },
    cover: frame("seom-story", "a"),
    accent: "green",
    credits: ["AI-enhanced illustration prompted by Svetha with ChatGPT."],
  },
  {
    slug: "analogue-nostalgia",
    roll: "05",
    title: "Analogue Nostalgia",
    kicker: "Menswear collection",
    facts: [
      { label: "Season", value: "Autumn / Winter 25/26" },
      { label: "Client", value: "Men, 18–30" },
      { label: "Style", value: "Laid back & casual" },
    ],
    summary: "The things we held before we scrolled — cassettes, film rolls, borrowed jumpers.",
    description: [
      "Analogue Nostalgia is a menswear collection about the things we held before we scrolled: cassettes, film rolls, handwritten notes and borrowed jumpers.",
      "It is designed for open-minded, risk-taking and sophisticated men aged 18 to 30 who dress laid back and casual.",
    ],
    concept: [
      "College memories become soft, lived-in knitwear and tailoring that feels worn-in from the first day. Nostalgia here is a texture, not a costume — nothing is retro for its own sake; each piece borrows the warmth, grain and small imperfections of analogue media.",
      "The palette: Burnt Brick, Turtledove, Navy Peony, Wood Thrush, Milky Blue and Sphagnum — the same colours this site is printed in.",
    ],
    process: [],
    finals: [],
    frames: { a: frame("analogue-nostalgia", "a"), b: frame("analogue-nostalgia", "b") },
    cover: frame("analogue-nostalgia", "a"),
    accent: "maroon",
    credits: ["AI-enhanced illustration prompted by Svetha with ChatGPT."],
  },
  {
    slug: "magical-play",
    roll: "06",
    title: "Magical Play",
    kicker: "Kidswear collection",
    facts: [
      { label: "Season", value: "Spring / Summer '26" },
      { label: "Ranges", value: "Infants 0–2 · Toddlers 2–4" },
      { label: "Story", value: "Mimi's Secret" },
    ],
    summary: "Mimi's secret garden, where flowers sing and mushrooms dance in mismatched colours.",
    description: [
      "Magical Play is a kidswear collection for infants and toddlers, inspired by Mimi's secret garden — a whimsical world seen through a child's lens of imagination.",
      "Parents want safe natural fibres, warmth with lightweight layering and clothes that are stylish yet playful, practical and easy to care for.",
    ],
    concept: [
      "Little Mimi discovers a secret garden hidden in her backyard. She follows a butterfly, then dandelion seeds that turn into sparkles, through a curtain of creepers — into a garden like hers, painted in magical, mismatched colours.",
      "The collection captures that unfiltered creativity: faded pink, mustard green, berry red and pastel lilac; flowy shapes inspired by mushroom caps and dance; soft quilting, smocking, tiny embroideries and crayon-scribble prints.",
    ],
    process: [],
    finals: [],
    frames: { a: frame("magical-play", "a"), b: frame("magical-play", "b") },
    cover: frame("magical-play", "a"),
    accent: "green",
  },
  {
    slug: "the-art-of-becoming",
    roll: "07",
    title: "The Art of Becoming",
    kicker: "Editorial photography",
    facts: [
      { label: "Role", value: "Photographer" },
      { label: "Subject", value: "Rabina Ramesh" },
      { label: "Format", value: "Magazine editorial" },
    ],
    summary: "An editorial on rebuilding yourself — slowly, bravely, and entirely on your own terms.",
    description: [
      "A magazine editorial photographed by Svetha. The multi-hyphenate artist and model Rabina Ramesh shares how she turned a career spent chasing external approval into a space of radical, self-governed creation.",
      "As a designer, illustrator and model, she unravels the story of rebuilding herself — slowly, bravely and entirely on her own terms.",
    ],
    concept: [
      "The shoot moves from soft, flower-held portraits in blush tones to sharper looks in brown, black and red — the visual arc of someone growing out of other people's expectations.",
      "Warm plaster walls, an arch, a rattan cabinet and dried grasses keep the set intimate, so the styling and the sitter carry the story.",
    ],
    process: [],
    finals: [],
    frames: { a: frame("the-art-of-becoming", "a"), b: frame("the-art-of-becoming", "b") },
    cover: frame("the-art-of-becoming", "a"),
    accent: "brown",
    credits: [
      "Photography: Svetha",
      "Styling, hair & makeup: Sneha, Likitha, Lakshana",
      "Magazine layout & editing: Logadeep, Thasleema",
    ],
  },
];

// Boards are attached here so the captions sit next to the page numbers.
const B: Record<string, { process: [number, string][]; finals: [number, string][] }> = {
  "phase-one": {
    process: [[2, "Brand study & client board"], [3, "Inspiration & concept"], [4, "Colour & mood"], [5, "Motif development"], [6, "Final prints"]],
    finals: [[7, "Looks in the eye-spot & lily prints"], [8, "Looks in the leaf & wing prints"], [9, "Final range"]],
  },
  "found-and-crafted": {
    process: [[2, "Brand vision, logo & packaging"], [3, "Inspiration, concept & mood"], [4, "Silhouette & materials forecast"], [5, "Colour story & final products"], [6, "Knitwear detail & final drops"]],
    finals: [[7, "Campaign — Pour Lui"]],
  },
  "blooming-bonbons": {
    process: [[2, "About the brand"], [3, "Client & forecast story"], [4, "Concept, colour & mood boards"], [5, "Silhouette references & prints"], [6, "Print explorations"]],
    finals: [[7, "Silhouettes & final range"]],
  },
  "seom-story": {
    process: [[2, "Client, inspiration & concept"], [3, "Mood & colour"], [4, "Brainstorming & knit explorations"], [5, "Silhouette sketches"]],
    finals: [[6, "Prints & final range"]],
  },
  "analogue-nostalgia": {
    process: [[2, "Inspiration & concept"], [3, "Mood, colour & client"], [4, "Silhouettes"]],
    finals: [[5, "Final collection & shoot"]],
  },
  "magical-play": {
    process: [
      [2, "Client board — infants"], [3, "Client board — toddlers"], [4, "Forecast board"], [5, "Storyboard — Mimi's secret"],
      [6, "Storyboard I"], [7, "Storyboard II"], [8, "Storyboard III"], [9, "Storyboard IV"], [10, "Inspiration board"],
      [11, "Ideation board"], [12, "Mood board"], [13, "Research & creative direction"], [15, "Silhouette exploration"],
      [17, "Print explorations"], [20, "Final print"],
    ],
    finals: [[21, "Magical Play — toddlers"], [22, "Magical Play — infants"]],
  },
  "the-art-of-becoming": {
    process: [[3, "Opening spread"], [4, "The weight of expectation"], [5, "Portraits"]],
    finals: [[6, "Spread 06"], [7, "Spread 07"], [8, "Spread 08"], [9, "Spread 09"], [10, "Spread 10"], [11, "Spread 11"], [12, "Emerging — the new journey"], [13, "Spread 13 & credits"], [15, "Back cover"]],
  },
};

/**
 * Cover photos chosen by Svetha. Put a 4:3 or wider image at /images/covers/<slug>.webp and list it
 * here; until then a project uses its first film frame as its cover.
 */
const covers: Partial<Record<string, Img>> = {
  "phase-one": { src: "/images/covers/phase-one.webp", w: 1295, h: 387 },
  "found-and-crafted": { src: "/images/covers/found-and-crafted.webp", w: 1200, h: 1600 },
  "blooming-bonbons": { src: "/images/covers/blooming-bonbons.webp", w: 710, h: 468 },
  "seom-story": { src: "/images/covers/seom-story.webp", w: 481, h: 409 },
  "analogue-nostalgia": { src: "/images/covers/analogue-nostalgia.webp", w: 636, h: 477 },
  "magical-play": { src: "/images/covers/magical-play.webp", w: 1531, h: 1080 },
  "the-art-of-becoming": pages["the-art-of-becoming"][3],
};

const coverPhotos: Record<string, Img> = {
  "found-and-crafted": photos["cover-found-and-crafted"],
  "seom-story": photos["cover-seom-story"],
  "magical-play": photos["cover-magical-play"],
};

for (const p of projects) {
  p.process = boards(p.slug, B[p.slug].process, p.title);
  p.finals = boards(p.slug, B[p.slug].finals, p.title);
  p.cover = covers[p.slug] ?? p.cover;
  const cover = coverPhotos[p.slug];
  if (cover) p.finals.unshift({ ...cover, caption: "Final photograph", alt: `${p.title} — final photograph` });
}

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
