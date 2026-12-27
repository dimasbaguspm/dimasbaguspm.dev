import { getContent, LANGS, type Lang } from "../data/site";

export const personId = "https://dimasbaguspm.dev/#person";
export const websiteId = "https://dimasbaguspm.dev/#website";
export const businessId = "https://dimasbaguspm.dev/#professional-service";

export function personSchema(lang: Lang = "en") {
  const { site, identity, services, skills, education, certifications, projects } =
    getContent(lang);
  return {
    "@type": "Person",
    "@id": personId,
    name: identity.name,
    alternateName: identity.shortName,
    jobTitle: identity.role,
    description: identity.headline,
    url: `${site.url}/${lang}`,
    email: `mailto:${identity.email}`,
    image: `${site.url}/og/${lang}/home.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yogyakarta",
      addressRegion: "Daerah Istimewa Yogyakarta",
      addressCountry: "ID",
    },
    knowsAbout: [
      ...new Set([
        ...skills.flatMap((group) => group.items),
        ...services.map((service) => service.title),
      ]),
    ],
    knowsLanguage:
      lang === "id" ? ["Inggris", "Indonesia", "Mandarin"] : ["English", "Indonesian", "Chinese"],
    alumniOf: education.map((entry) => ({
      "@type": "CollegeOrUniversity",
      name: entry.institution,
    })),
    hasCredential: certifications.map((name) => ({
      "@type": "EducationalOccupationalCredential",
      name,
    })),
    sameAs: identity.links.map((link) => link.href),
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        url: `${site.url}/${lang}/services/${service.slug}`,
      },
    })),
    worksFor: [
      { "@type": "Organization", name: "Grab" },
      { "@type": "Organization", name: "SoftwareSeni" },
    ],
    owns: projects.slice(0, 4).map((project) => ({
      "@type": "SoftwareApplication",
      name: project.name,
      url: project.links[0]?.href,
    })),
  };
}

export function websiteSchema(lang: Lang = "en") {
  const { site, identity } = getContent(lang);
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: identity.name,
    alternateName: identity.shortName,
    description: identity.headline,
    inLanguage: LANGS,
    publisher: { "@id": personId },
  };
}

export function professionalServiceSchema(lang: Lang = "en") {
  const { site, identity, services } = getContent(lang);
  return {
    "@type": "ProfessionalService",
    "@id": businessId,
    name: identity.name,
    alternateName: identity.shortName,
    description: identity.headline,
    url: `${site.url}/${lang}/services`,
    image: `${site.url}/og/${lang}/home.png`,
    email: `mailto:${identity.email}`,
    founder: { "@id": personId },
    employee: { "@id": personId },
    sameAs: identity.links.map((link) => link.href),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yogyakarta",
      addressRegion: "Daerah Istimewa Yogyakarta",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -7.7956,
      longitude: 110.3695,
    },
    areaServed: [
      { "@type": "Country", name: "Indonesia" },
      { "@type": "Place", name: "Worldwide" },
    ],
    availableLanguage: ["English", "Indonesian"],
    priceRange: lang === "id" ? "Mulai Rp 50.000/bulan" : "From Rp 50.000/month",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: lang === "id" ? "Layanan" : "Services",
      itemListElement: services.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: `${site.url}/${lang}/services/${service.slug}`,
          provider: { "@id": businessId },
        },
      })),
    },
  };
}

export function profilePageSchema(canonical: string, lang: Lang = "en") {
  const { identity } = getContent(lang);
  return {
    "@type": "ProfilePage",
    "@id": `${canonical}#profile`,
    url: canonical,
    name: `${identity.name} - ${identity.role}`,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  };
}

export function breadcrumbSchema(items: { name: string; item: string }[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}
