import { getContent, type Lang } from "../data/site";

export const personId = "https://dimasbaguspm.dev/#person";
export const websiteId = "https://dimasbaguspm.dev/#website";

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
    url: site.url,
    email: `mailto:${identity.email}`,
    image: `${site.url}/og/${lang}/home.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yogyakarta",
      addressCountry: "ID",
    },
    knowsAbout: [
      ...new Set(skills.flatMap((group) => group.items)),
      ...services.map((service) => service.title),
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
      itemOffered: { "@type": "Service", name: service.title },
    })),
    worksFor: { "@type": "Organization", name: "SoftwareSeni" },
    owns: projects.slice(0, 4).map((project) => ({
      "@type": "SoftwareApplication",
      name: project.name,
    })),
  };
}

export function websiteSchema(lang: Lang = "en") {
  const { site, identity } = getContent(lang);
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${site.url}/${lang}`,
    name: identity.name,
    description: site.description,
    inLanguage: lang,
    publisher: { "@id": personId },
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
