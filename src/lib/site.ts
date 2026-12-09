// Public site content in one place: navigation, footer sitemap, contact
// details and social links. Values marked PLACEHOLDER need the real ones.

export const SITE_NAME = "ISS Soundz Nepal";
export const SITE_LEGAL_NAME = "International Sound Service";
// Other names people search for the business by (structured data).
export const SITE_OTHER_NAMES = ["ISS Soundz", "ISS Nepal", SITE_LEGAL_NAME];
// The default meta description (home page, and any page without its own).
// Search results show roughly the first 155 characters, so the key words —
// what ISS supplies and where — come first.
export const SITE_DESCRIPTION =
  "Sound systems, stage lighting, LED screens, stages, truss and fireworks for concerts, weddings and corporate events — anywhere in Nepal, since 1960.";

// For search engines' business listing (structured data on the home page).
export const BUSINESS = {
  foundingYear: "1960",
  // ISS BASE on Google Maps.
  geo: { latitude: 27.6754864, longitude: 85.3359834 },
  mapUrl: "https://www.google.com/maps?cid=17047349113510524575",
  address: {
    streetAddress: "ISS BASE, Chyasal",
    addressLocality: "Lalitpur",
    addressRegion: "Bagmati Province",
    postalCode: "44700",
    addressCountry: "NP",
  },
  // Office hours, every day of the week.
  hours: { opens: "09:00", closes: "17:00" },
  // Where ISS works: all of Nepal, with the main cities named so local searches match.
  areaServed: ["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara", "Chitwan", "Butwal", "Biratnagar", "Dharan", "Birgunj", "Nepalgunj", "Dhangadhi"],
  // The kinds of work ISS does, in the words people search with.
  knowsAbout: [
    "Sound system rental",
    "PA system and line array rental",
    "Stage lighting rental",
    "LED screen rental",
    "Stage setup",
    "Truss and rigging",
    "Fireworks and special effects",
    "Concert production",
    "Wedding sound and lighting",
    "Corporate event production",
    "Event technical planning",
  ],
};

// Public origin of the website (no trailing slash). Used for absolute URLs in
// link previews and Google's structured data — set it for production.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

// There's no page listing all services: each service has its own page at
// /services/<slug>. In the navbar "Services" opens a dropdown of them; where a
// plain link is needed (footer sitemap, hero button) it goes to the home
// page's "What We Offer" section instead.
export const SERVICES_HREF = "/#services";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: SERVICES_HREF, label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact Us" },
] as const;

// The Teams page (/teams) is deliberately not in the navigation: it's reached
// from the "Meet the Team" button in the About page's team section. While on
// it, "About" is the link shown as current.
export const TEAMS_PARENT_HREF = "/about";

// Footer sitemap: the navbar's links, in the same order and wording (so the
// two can't drift apart). They are split into columns two ways:
const SITEMAP_LINKS: { href: string; label: string }[] = [...NAV_LINKS];
/** From 768px: three columns of two. */
export const SITEMAP: { href: string; label: string }[][] = [
  SITEMAP_LINKS.slice(0, 2),
  SITEMAP_LINKS.slice(2, 4),
  SITEMAP_LINKS.slice(4),
];
/** Phones and small tablets: two columns of three. */
export const SITEMAP_NARROW: { href: string; label: string }[][] = [SITEMAP_LINKS.slice(0, 3), SITEMAP_LINKS.slice(3)];

export const CONTACT = {
  address: "Chyasal, Lalitpur, Nepal",
  // `label` is shown as written (one after another, separated by " / ");
  // `tel` is the international dial format.
  phones: [
    { label: "+977 9802375115", tel: "+9779802375115" },
    { label: "9801025166", tel: "+9779801025166" },
  ],
  email: "soundz.iss@gmail.com",
  // WhatsApp number (sales): `label` is shown on the navbar button; `number` is
  // the full international number, digits only, used in the wa.me chat link.
  whatsapp: { label: "+977 9802375115", number: "9779802375115" },
};

// ISS BASE in Chyasal, Lalitpur (Google Maps place "ISS BASE"), pinned by its
// exact coordinates, as an embeddable map (no API key needed).
export const MAP_EMBED_URL = "https://maps.google.com/maps?q=27.6754864,85.3359834&z=17&output=embed";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/isssoundz/",
  tiktok: "https://www.tiktok.com/@isssoundz",
  facebook: "https://www.facebook.com/soundz.iss",
  email: `mailto:${CONTACT.email}`,
  whatsapp: `https://wa.me/${CONTACT.whatsapp.number}`,
};
