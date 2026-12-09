import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

// Search-engine and link-preview tags for one page, built the same way
// everywhere so no page is left with a missing or copied one:
//   • <title> and meta description;
//   • the canonical address (the page's one "official" URL);
//   • Open Graph / Twitter tags, so previews on WhatsApp, Facebook, LinkedIn
//     and X show this page's own title, description and address.
// The preview image is the site-wide one (app/opengraph-image.png). It has to
// be listed here: once a page sets its own Open Graph tags, the image Next.js
// would otherwise add from that file is no longer inherited. Blog posts set
// their own cover image instead and don't use this helper.
// Search titles and descriptions for the service pages, by slug, worded the
// way people search ("sound system rental in Nepal") rather than with the
// service's display name ("Audio Solutions"). A service not listed here (e.g.
// one added later in the admin) gets "<its name> in Nepal" and its own
// description.
export const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  "audio-solutions": {
    title: "Sound System Rental in Nepal",
    description:
      "Sound system and PA rental anywhere in Nepal: DAS line arrays, JBL speakers, monitors, wireless mics and digital mixing for concerts, weddings and events.",
  },
  "display-solutions": {
    title: "LED Screen & Display Rental in Nepal",
    description:
      "LED screen rental anywhere in Nepal: ABSEN LED walls, digital standees and podiums, projection mapping and media servers for concerts and corporate events.",
  },
  "lighting-solutions": {
    title: "Stage Lighting Rental in Nepal",
    description:
      "Stage and event lighting rental anywhere in Nepal: moving heads, lasers and timecoded light shows for concerts, weddings, award shows and corporate events.",
  },
  "truss-rigging-systems": {
    title: "Stage, Truss & Rigging Setup in Nepal",
    description:
      "Stage, truss and rigging setup anywhere in Nepal: aluminium truss, stage roofs, ground support, LED screen and speaker hanging, with safe load management.",
  },
  "technical-consultation-event-planning": {
    title: "Event Technical Planning & Production in Nepal",
    description:
      "Event production planning in Nepal: site visits, sound, light and stage design, technical drawings and on-site coordination for concerts and corporate events.",
  },
};

/** The search title and description for a service page. */
export function serviceSeo(service: { slug: string; title: string; description: string }) {
  const known = SERVICE_SEO[service.slug];
  if (known) return known;
  const description =
    service.description.length > 155 ? `${service.description.slice(0, 152).trimEnd()}…` : service.description;
  return { title: `${service.title} in Nepal`, description };
}

const PREVIEW_IMAGE ={ url: "/opengraph-image.png", width: 1200, height: 630, alt: `${SITE_NAME} logo` };

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image,
}: {
  title: string;
  description: string;
  path: string; // e.g. "/about" — "/" for the home page
  /** Use `title` exactly as given, instead of adding "| ISS Soundz Nepal" after it. */
  absoluteTitle?: boolean;
  /** A picture of this page's own (e.g. a service's photo) to show in link previews instead of the site-wide one. */
  image?: string;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const previewImage = image ? { url: image, alt: title } : PREVIEW_IMAGE;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [previewImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [previewImage] },
  };
}
