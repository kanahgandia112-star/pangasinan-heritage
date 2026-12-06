import type { IconName } from "@/components/atoms/Icon";

export type HeritageSite = {
  slug: string;
  name: string;
  town: string;
  description: string;
  image: string;
  icon: IconName;
};

// Content lives here, decoupled from markup, so the tourism office can add
// or edit a site without touching component code (Requirement: "Maintainable
// ... components and content can be easily updated").
export const heritageSites: HeritageSite[] = [
  {
    slug: "hundred-islands",
    name: "Hundred Islands",
    town: "Alaminos",
    description:
      "A national park of over a hundred limestone islands with white-sand coves, snorkeling reefs, and panoramic viewpoints.",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=60",
    icon: "Waves",
  },
  {
    slug: "cape-bolinao-lighthouse",
    name: "Cape Bolinao Lighthouse",
    town: "Bolinao",
    description:
      "A Spanish-era lighthouse perched on a headland, offering one of the province's most breathtaking coastal panoramas.",
    image:
      "https://images.unsplash.com/photo-1506016599067-4f01aa4f77fc?auto=format&fit=crop&w=800&q=60",
    icon: "Anchor",
  },
  {
    slug: "balungao-hot-spring",
    name: "Balungao Hot Spring",
    town: "Balungao",
    description:
      "Natural mineral hot springs at the foot of Balungao Hill, a relaxing detour framed by forest and hiking trails.",
    image:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=60",
    icon: "Droplets",
  },
  {
    slug: "patar-beach",
    name: "Patar Beach",
    town: "Bolinao",
    description:
      "A long stretch of white sand and dramatic rock formations, famous for its sunsets.",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=60",
    icon: "Sun",
  },
  {
    slug: "enchanted-cave",
    name: "Enchanted Cave",
    town: "Bolinao",
    description:
      "A mystical cave pool with striking rock formations and crystal-clear spring water.",
    image:
      "https://images.unsplash.com/photo-1520962880247-cfaf541c8724?auto=format&fit=crop&w=800&q=60",
    icon: "Mountain",
  },
  {
    slug: "balingasay-river",
    name: "Balingasay River",
    town: "Bolinao",
    description:
      "A calm river ideal for bamboo rafting through mangroves and quiet countryside scenery.",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=60",
    icon: "Sailboat",
  },
];

export const whyVisit: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "Leaf",
    title: "Natural Beauty",
    body: "Pristine beaches, caves, rivers, and rock formations.",
  },
  {
    icon: "Camera",
    title: "Adventure",
    body: "Perfect for explorers and nature lovers.",
  },
  {
    icon: "Users",
    title: "Local Culture",
    body: "Experience the warmth of Pangasinan communities.",
  },
  {
    icon: "Utensils",
    title: "Local Cuisine",
    body: "Taste delicious local dishes and fresh seafood.",
  },
  {
    icon: "Heart",
    title: "Relax & Unwind",
    body: "A perfect getaway to recharge.",
  },
];

export const navItems: { label: string; href: string }[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Attractions", href: "#attractions" },
  { label: "Travel Guide", href: "#travel-guide" },
  { label: "Contact", href: "#contact" },
];
