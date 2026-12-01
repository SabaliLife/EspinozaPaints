// ─────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH — edit business info here.
// Everything on the site (header, footer, SEO, schema) reads from this.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Espinoza Drywall & Painting",
  shortName: "Espinoza",
  owner: "Espinoza family",

  // TODO: replace with real numbers before launch
  phoneDisplay: "(520) 555-0123",
  phoneHref: "5205550123", // digits only, used for tel: links
  email: "info@espinozadrywallpainting.com",

  city: "Tucson",
  state: "AZ",
  serviceArea: "Tucson, Marana, Oro Valley, Sahuarita & surrounding areas",
  rocLicense: "ROC #000000", // TODO: add real AZ ROC license number, or remove if not licensed yet

  url: "https://espinozadrywallpainting.com", // TODO: set final domain
  instagram: "", // e.g. "https://instagram.com/espinozadrywallpainting"

  // areas served (used in footer + SEO)
  areas: ["Tucson", "Marana", "Oro Valley", "Sahuarita", "Vail", "Catalina Foothills"],
};

export const services = [
  {
    id: "interior-painting",
    code: "01",
    title: "Interior Painting",
    short: "Walls, ceilings, trim, doors & accent walls — clean lines, smooth finish, zero mess left behind.",
    emoji: "🎨",
  },
  {
    id: "exterior-painting",
    code: "02",
    title: "Exterior Painting",
    short: "Stucco, siding, trim & fences finished to stand up to the Arizona sun. Proper prep, premium paint.",
    emoji: "🏠",
  },
  {
    id: "cabinet-refinishing",
    code: "03",
    title: "Cabinet Refinishing",
    short: "Kitchen & bath cabinets refinished for a like-new look — a fraction of the cost of replacement.",
    emoji: "🚪",
  },
  {
    id: "drywall",
    code: "04",
    title: "Drywall Repair & Install",
    short: "Patches, full installs, water-damage repair, and seamless texture matching — ready to paint.",
    emoji: "🧱",
  },
  {
    id: "texture",
    code: "05",
    title: "Texture & Popcorn Removal",
    short: "Popcorn ceiling removal and modern texture — knockdown, orange peel, or smooth.",
    emoji: "🪜",
  },
  {
    id: "light-remodel",
    code: "06",
    title: "Light Remodeling",
    short: "Built-in entertainment centers, adding or closing off arches, and finish carpentry odds & ends.",
    emoji: "🔨",
  },
];

// Options for the quote form's "Service needed" dropdown
export const serviceOptions = [
  ...services.map((s) => s.title),
  "Multiple / Whole Project",
  "Not sure — need advice",
];
