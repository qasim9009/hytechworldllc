import { services } from "@/content/recycling";
import { site, socials } from "@/content/site";
import shelves from "@/images/shelves.jpg";

/**
 * The company's details in the form that Google and other search engines read. It isn't shown on
 * the page, and says nothing the website doesn't. Ratings are left out on purpose: Google ignores
 * the ones a company gives itself.
 */
export function CompanyData() {
  const [street, town = ""] = site.address;
  const [, city, state, zip] = /^(.+), (.+) (\d{5})$/.exec(town) ?? [];
  const profiles = socials.map(({ href }) => href).filter(Boolean);
  const company = `${site.url}/#company`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RecyclingCenter", // the kind of LocalBusiness that fits best
        "@id": company,
        name: site.name,
        description: site.description,
        url: site.url,
        logo: `${site.url}/apple-icon.png`,
        image: `${site.url}${shelves.src}`,
        telephone: site.phone,
        email: site.email,
        address: zip && {
          "@type": "PostalAddress",
          streetAddress: street,
          addressLocality: city,
          addressRegion: state,
          postalCode: zip,
          addressCountry: "US",
        },
        sameAs: profiles.length ? profiles : undefined,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map(({ id, name, text }) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name,
              description: text,
              url: `${site.url}/services#${id}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        alternateName: "HyTechWorld",
        url: site.url,
        publisher: { "@id": company },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
