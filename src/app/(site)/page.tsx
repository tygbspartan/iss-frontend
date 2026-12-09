import { Hero } from "@/components/site/home/Hero";
import { RecentWorks } from "@/components/site/home/RecentWorks";
import { ServicesShowcase } from "@/components/site/home/ServicesShowcase";
import { Stats } from "@/components/site/home/Stats";
import { Testimonials } from "@/components/site/home/Testimonials";
import { InstagramFeed } from "@/components/site/home/InstagramFeed";
import { Clients } from "@/components/site/home/Clients";
import { UpcomingEvents } from "@/components/site/home/UpcomingEvents";
import { getServices, getUpcomingEvents } from "@/lib/publicApi";
import type { Service } from "@/lib/admin/types";
import type { Metadata } from "next";
import { BUSINESS, CONTACT, SITE_DESCRIPTION, SITE_NAME, SITE_OTHER_NAMES, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { pageMetadata, serviceSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `Sound System, Lighting & Stage Rental in Nepal | ${SITE_NAME}`,
  absoluteTitle: true,
  description: SITE_DESCRIPTION,
  path: "/",
});

// Structured data Google reads for search results: the site, and ISS as a
// local business — what it does, where it is (ISS BASE on the map), its hours,
// the parts of Nepal it serves, and its services — so it can show up for local
// searches like "sound system rental in Nepal" and on Google Maps.
function structuredData(services: Service[]) {
  const business = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, alternateName: SITE_OTHER_NAMES, url: SITE_URL, publisher: { "@id": business } },
      {
        "@type": "LocalBusiness",
        "@id": business,
        name: SITE_NAME,
        alternateName: SITE_OTHER_NAMES,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        image: `${SITE_URL}/opengraph-image.png`,
        email: CONTACT.email,
        telephone: CONTACT.phones.map((phone) => phone.tel),
        foundingDate: BUSINESS.foundingYear,
        address: { "@type": "PostalAddress", ...BUSINESS.address },
        geo: { "@type": "GeoCoordinates", ...BUSINESS.geo },
        hasMap: BUSINESS.mapUrl,
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          ...BUSINESS.hours,
        },
        areaServed: [
          { "@type": "Country", name: "Nepal" },
          ...BUSINESS.areaServed.map((name) => ({ "@type": "City", name })),
        ],
        knowsAbout: BUSINESS.knowsAbout,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Event production services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: serviceSeo(service).title,
              url: `${SITE_URL}/services/${service.slug}`,
            },
          })),
        },
        sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.tiktok, SOCIAL_LINKS.facebook],
      },
    ],
  };
}

export default async function HomePage() {
  // If there are none, or the backend can't be reached, the popup is left out.
  const [upcomingEvents, services] = await Promise.all([
    getUpcomingEvents().catch(() => []),
    getServices().catch(() => []),
  ]);
  const jsonLd = structuredData(services);

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can't close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* Hero → content "curtain": the hero is pinned (sticky) inside a box two
          screens tall, and the rest of the page is pulled up by one screen so it
          starts right below the hero and slides over it as you scroll. The
          negative top margin tucks the hero under the navbar (its height). */}
      <div className="-mt-20 h-[200svh] lg:-mt-29.5">
        <Hero />
      </div>
      <div className="relative z-10 -mt-[100svh] bg-[image:var(--site-gradient)]">
        {/* Soft leading edge instead of a hard line: a strip of the same
            background sitting just above the panel, fading from see-through
            at its top to solid where it meets the panel. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-full h-24 bg-[image:var(--site-gradient)] [mask-image:linear-gradient(to_bottom,transparent,black)] lg:h-32"
        />
        <RecentWorks />
        <ServicesShowcase />
        <Stats />
        <Testimonials />
        <InstagramFeed />
        <Clients />
      </div>
      {upcomingEvents.length > 0 && <UpcomingEvents events={upcomingEvents} />}
    </>
  );
}
