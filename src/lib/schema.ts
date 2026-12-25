import {
  certifications,
  education,
  identity,
  projects,
  services,
  site,
  skills,
} from "../data/site";

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;

export function personSchema() {
  return {
    "@type": "Person",
    "@id": personId,
    name: identity.name,
    alternateName: identity.shortName,
    jobTitle: identity.role,
    description: identity.headline,
    url: site.url,
    email: `mailto:${identity.email}`,
    image: `${site.url}/og/home.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yogyakarta",
      addressCountry: "ID",
    },
    knowsAbout: [
      ...new Set(skills.flatMap((group) => group.items)),
      ...services.map((service) => service.title),
    ],
    knowsLanguage: ["English", "Indonesian", "Chinese"],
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
      itemOffered: { "@type": "Service", name: service.title },
    })),
    worksFor: { "@type": "Organization", name: "SoftwareSeni" },
    owns: projects
      .slice(0, 4)
      .map((project) => ({ "@type": "SoftwareApplication", name: project.name })),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: identity.name,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": personId },
  };
}

export function profilePageSchema(canonical: string) {
  return {
    "@type": "ProfilePage",
    "@id": `${canonical}#profile`,
    url: canonical,
    name: `${identity.name} — ${identity.role}`,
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
