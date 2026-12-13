export interface Translation {
  metadata: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    work: string;
    about: string;
    contact: string;
  };
  hero: {
    headline1: string;
    headline2: string;
    description: string;
    ctaWork: string;
    ctaContact: string;
  };
  about: {
    sectionLabel: string;
    name: string;
    role: string;
    paragraphs: string[];
    valuesTitle: string;
    values: {
      title: string;
      description: string;
    }[];
  };
  work: {
    sectionTitle: string;
  };
  services: {
    sectionLabel: string;
    item: {
      title: string;
      badge: string;
      tagline: string;
      description: string;
      points: string[];
      cta: string;
    };
  };
  projects: {
    sectionLabel: string;
    sectionTitle: string;
    items: {
      title: string;
      description: string;
      tags: string[];
    }[];
    status: {
      building: string;
      shipped: string;
      live: string;
      inReview: string;
      inProgress: string;
    };
  };
  contact: {
    sectionLabel: string;
    title: string;
    description: string;
    cta: string;
  };
  footer: {
    copyright: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
  };
}
