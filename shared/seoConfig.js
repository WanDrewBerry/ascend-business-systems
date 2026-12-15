const origin = "https://ascendbusinesssystems.com";
const name = "Ascend Business Systems";
const homeUrl = `${origin}/`;

export const siteSeo = {
  origin,
  name,
  url: homeUrl,
  language: "en",
  logo: `${origin}/logo.webp`,
  email: "contact@ascendbusinesssystems.com",
  socialImage: {
    url: `${origin}/social-preview.png`,
    width: 1200,
    height: 630,
    alt: "Ascend Business Systems. Better systems. More room to grow.",
  },
};

const pages = {
  "/": [
    "Business & Digital Solutions",
    "Ascend Business Systems helps businesses grow through CRM, workflow automation, AI solutions, website development, and creative digital services.",
  ],
  "/services": [
    "Digital Solutions & Services",
    "Explore CRM setup, workflow automation, AI integrations, web and e-commerce development, creative production, marketing, analytics, and ongoing support.",
  ],
  "/solutions": [
    "Business Solutions",
    "Find solutions to streamline operations, support growth, improve customer experiences, modernize existing systems, and bring new digital ideas to life.",
  ],
  "/about": [
    "About Us",
    "Learn about the mission, vision, and values behind Ascend Business Systems and how we combine technology and creative expertise to solve business challenges.",
  ],
  "/careers": [
    "Careers & Opportunities",
    "Join the Ascend Business Systems talent network and share your skills, background, and work preferences for potential future project opportunities.",
  ],
  "/contact": [
    "Contact Us",
    "Tell Ascend Business Systems about your project, business challenge, or support needs through our inquiry form so we can explore how to help.",
  ],
  "/privacy-policy": [
    "Privacy Policy",
    "Learn how Ascend Business Systems collects, uses, shares, and retains personal information, and how to exercise your privacy rights.",
  ],
  "/terms-of-service": [
    "Terms of Service",
    "Read the Ascend Business Systems terms for website use, business inquiries, proposals, payments, intellectual property, and third-party services.",
  ],
};

const organizationId = `${homeUrl}#organization`;
const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name,
      url: homeUrl,
      description: "Business growth and digital solutions partner",
      areaServed: [
        { "@type": "Country", name: "United States" },
        "Worldwide",
      ],
      logo: siteSeo.logo,
      sameAs: [
        "https://www.facebook.com/ascendbusinesssystems/",
        "https://www.linkedin.com/company/ascend-business-systems/",
      ],
      email: siteSeo.email,
    },
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name,
      url: homeUrl,
      inLanguage: siteSeo.language,
      publisher: { "@id": organizationId },
    },
  ],
};

export const seoRoutes = Object.fromEntries(
  Object.entries(pages).map(([path, [heading, description]]) => {
    const title = path === "/" ? `${name} — ${heading}` : `${heading} — ${name}`;
    const canonical = new URL(path, origin).href;
    return [path, {
      title,
      description,
      canonical,
      openGraph: {
        type: "website",
        site_name: name,
        title,
        description,
        url: canonical,
        image: siteSeo.socialImage.url,
        "image:type": "image/png",
        "image:width": siteSeo.socialImage.width,
        "image:height": siteSeo.socialImage.height,
        "image:alt": siteSeo.socialImage.alt,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        image: siteSeo.socialImage.url,
        "image:alt": siteSeo.socialImage.alt,
      },
      structuredData: path === "/" ? homeStructuredData : undefined,
    }];
  }),
);

const notFoundSeo = {
  title: `Page Not Found | ${name}`,
  description: "The requested page could not be found.",
  robots: "noindex",
};

export function getPageSeo(pathname) {
  let path;
  try {
    path = decodeURI(pathname).replace(/\/$/, "").toLowerCase() || "/";
  } catch {
    return notFoundSeo;
  }
  return Object.hasOwn(seoRoutes, path) ? seoRoutes[path] : notFoundSeo;
}

export function getSeoTags(page) {
  const tags = [
    { tag: "title", attributes: {}, content: page.title },
    { tag: "meta", attributes: { name: "description", content: page.description } },
  ];

  if (page.robots) {
    tags.push({ tag: "meta", attributes: { name: "robots", content: page.robots } });
  }
  if (page.canonical) {
    tags.push({ tag: "link", attributes: { rel: "canonical", href: page.canonical } });
  }
  for (const [key, content] of Object.entries(page.openGraph ?? {})) {
    tags.push({ tag: "meta", attributes: { property: `og:${key}`, content } });
  }
  for (const [key, content] of Object.entries(page.twitter ?? {})) {
    tags.push({ tag: "meta", attributes: { name: `twitter:${key}`, content } });
  }
  if (page.structuredData) {
    tags.push({
      tag: "script",
      attributes: { type: "application/ld+json" },
      content: JSON.stringify(page.structuredData).replaceAll("<", "\\u003c"),
    });
  }

  return tags.map(({ tag, attributes, content }) => ({
    tag,
    attributes: {
      "data-seo": attributes.name ?? attributes.property ?? attributes.rel ?? tag,
      ...attributes,
    },
    content,
  }));
}
