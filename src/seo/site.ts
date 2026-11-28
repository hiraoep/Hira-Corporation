import { company, leadership } from '../data/content'

export const siteUrl = 'https://hiraoep.com'

export const defaultSeo = {
  siteName: 'Hira Corporation',
  title: 'Hira Corporation | OEP Since 1990 · #1061/RWP — Musaned & Gulf Manpower',
  description:
    'Hira Corporation is a Government of Pakistan licensed Overseas Employment Promoter since 1990 (OEP #1061/RWP). Musaned registered. Hire Pakistani workers for Gulf projects, browse overseas jobs, and access 50+ technical trade test centers.',
  image: `${siteUrl}/images/og-cover.svg`,
  locale: 'en_PK',
  twitterCard: 'summary_large_image' as const,
}

export type PageSeo = {
  path: string
  title: string
  description: string
  ogType?: 'website' | 'article' | 'profile'
}

export const pageSeo: Record<string, PageSeo> = {
  '/': {
    path: '/',
    title: defaultSeo.title,
    description: defaultSeo.description,
  },
  '/hiring': {
    path: '/hiring',
    title: 'Hire Pakistani Workers for Gulf Projects | Hira Corporation OEP',
    description:
      'Request trade-tested Pakistani manpower through Hira Corporation (OEP #1061/RWP). Fast screening, visa support, and Gulf deployment for employers.',
  },
  '/jobs': {
    path: '/jobs',
    title: 'Gulf Jobs & Overseas Vacancies | Hira Corporation',
    description:
      'Browse current Gulf job openings from Hira Corporation, a licensed Overseas Employment Promoter. Apply online for verified overseas roles.',
  },
  '/submit-cv': {
    path: '/submit-cv',
    title: 'Submit Your CV | Hira Corporation OEP #1061/RWP',
    description:
      'Submit your CV and candidate profile to Hira Corporation for Gulf jobs. Trade, experience, passport and trade-test readiness — licensed OEP since 1990.',
  },
  '/training': {
    path: '/training',
    title: 'Technical Trade Test Centers Across Pakistan | Hira Corporation',
    description:
      'Access Hira Corporation’s network of 50+ technical trade test centers for skills verification before Gulf deployment.',
  },
  '/services': {
    path: '/services',
    title: 'Overseas Recruitment & Manpower Services | Hira Corporation',
    description:
      'Industrial and domestic recruitment, trade testing, and end-to-end overseas employment services from licensed OEP #1061/RWP.',
  },
  '/leadership': {
    path: '/leadership',
    title: 'Leadership — Muhammad Asghar, Salaar Khan, Shahzad Hussain | Hira Corporation',
    description:
      'Meet Hira Corporation leadership: Owner & OEP licence holder Muhammad Asghar, CEO Salaar Khan, and Head of Technical Manpower Shahzad Hussain.',
  },
  '/about': {
    path: '/about',
    title: 'About Hira Corporation — OEP Since 1990 · Musaned · #1061/RWP',
    description:
      'About Hira Corporation: Government of Pakistan licensed Overseas Employment Promoter since 1990 (OEP #1061/RWP), Musaned registered, proprietor Muhammad Asghar, Rawalpindi office, valid until 31 December 2028.',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Hira Corporation — Rawalpindi OEP Office',
    description:
      'Contact Hira Corporation in Rawalpindi: Office No. 10-A, Al-Falah Askaria, Committee Chowk. WhatsApp +92 349 0307920 · Office 051-5960641.',
  },
}

export function getPageSeo(pathname: string): PageSeo {
  return pageSeo[pathname] ?? {
    path: pathname,
    title: defaultSeo.title,
    description: defaultSeo.description,
  }
}

/** Organization + LocalBusiness JSON-LD for Google and AI citation. */
export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'EmploymentAgency', 'LocalBusiness'],
        '@id': `${siteUrl}/#organization`,
        name: company.name,
        alternateName: ['Hira Corp', 'Hira OEP', 'Hira Corporation OEP'],
        url: siteUrl,
        logo: `${siteUrl}/favicon.svg`,
        image: defaultSeo.image,
        description: defaultSeo.description,
        email: company.email,
        telephone: company.phoneTel,
        foundingDate: String(company.foundedYear),
        identifier: [
          {
            '@type': 'PropertyValue',
            name: 'BEOE OEP Licence',
            value: company.licenceNo,
          },
          {
            '@type': 'PropertyValue',
            name: 'Musaned',
            value: company.musanedLabel,
          },
        ],
        knowsAbout: [
          'Overseas employment promotion',
          'Gulf manpower recruitment',
          'Musaned domestic recruitment',
          'Technical trade testing',
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Office No. 10-A, 1st Floor, Al-Falah Askaria, Committee Chowk',
          addressLocality: 'Rawalpindi',
          addressRegion: 'Punjab',
          addressCountry: 'PK',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 33.5973,
          longitude: 73.0479,
        },
        areaServed: [
          { '@type': 'Country', name: 'Pakistan' },
          { '@type': 'Place', name: 'Gulf Cooperation Council' },
        ],
        sameAs: [company.linkedinUrl, company.beoeUrl],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: company.whatsapp,
            contactType: 'customer service',
            areaServed: ['PK', 'AE', 'SA', 'QA', 'KW', 'OM', 'BH'],
            availableLanguage: ['English', 'Urdu'],
          },
          {
            '@type': 'ContactPoint',
            telephone: leadership.owner.phoneTel,
            contactType: 'sales',
            name: leadership.owner.name,
            availableLanguage: ['English', 'Urdu'],
          },
          {
            '@type': 'ContactPoint',
            telephone: leadership.ceo.phoneTel,
            contactType: 'customer service',
            name: leadership.ceo.name,
            availableLanguage: ['English', 'Urdu'],
          },
          {
            '@type': 'ContactPoint',
            telephone: leadership.technical.phoneTel,
            contactType: 'technical support',
            name: leadership.technical.name,
            availableLanguage: ['English', 'Urdu'],
          },
        ],
        employee: [
          {
            '@type': 'Person',
            name: leadership.owner.name,
            jobTitle: leadership.owner.role,
            telephone: leadership.owner.phoneTel,
            image: `${siteUrl}${leadership.owner.image}`,
            worksFor: { '@id': `${siteUrl}/#organization` },
          },
          {
            '@type': 'Person',
            name: leadership.ceo.name,
            jobTitle: leadership.ceo.role,
            telephone: leadership.ceo.phoneTel,
            image: `${siteUrl}${leadership.ceo.image}`,
            worksFor: { '@id': `${siteUrl}/#organization` },
          },
          {
            '@type': 'Person',
            name: leadership.technical.name,
            jobTitle: leadership.technical.role,
            telephone: leadership.technical.phoneTel,
            image: `${siteUrl}${leadership.technical.image}`,
            worksFor: { '@id': `${siteUrl}/#organization` },
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: company.name,
        description: defaultSeo.description,
        publisher: { '@id': `${siteUrl}/#organization` },
        inLanguage: 'en-PK',
      },
    ],
  }
}
