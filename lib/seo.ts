import type { Metadata } from 'next'
import { business as b, brand, absolute, canonical } from './brand'
import { Page, services, servicePath } from './catalog'

export function metadata(p: Page): Metadata {
  const title =
    p.path === '/'
      ? b.name + ' | ' + p.title
      : p.title.includes(b.name)
        ? p.title
        : p.title + ' | ' + b.name
  const url = canonical(p.path),
    description = p.summary,
    images = [absolute(p.image)]
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      siteName: b.name,
      url,
      title,
      description,
      type: p.article ? 'article' : 'website',
      locale: 'en_IN',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export function schema(p: Page) {
  const url = canonical(p.path),
    id = (value: string) => ({ '@id': value })
  const org = id(brand.orgId),
    web = id(brand.website['@id']),
    photo = id(url + '#photo'),
    page = id(url + '#page')
  const nodes: Record<string, unknown>[] = []
  const location = {
    '@type': 'City',
    name: b.city,
    containedInPlace: { '@type': 'State', name: b.region },
  }
  if (p.path === '/') {
    nodes.push(brand.website, {
      ...brand.organization,
      '@type': ['Organization', 'LocalBusiness', 'Electrician'],
      logo: absolute(b.logo),
      telephone: '+91' + b.phone,
      areaServed: location,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: '+91' + b.phone,
      },
      ...(b.email ? { email: b.email } : {}),
      ...(b.profileUrl || b.social.length
        ? { sameAs: [...b.social, b.profileUrl].filter(Boolean) }
        : {}),
      ...(b.publicAddress
        ? {
            address: {
              '@type': 'PostalAddress',
              streetAddress: b.publicAddress,
              addressLocality: b.city,
              addressRegion: b.region,
              addressCountry: b.country,
            },
          }
        : {}),
      ...(b.days.length && b.opens && b.closes
        ? {
            openingHoursSpecification: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: b.days,
              opens: b.opens,
              closes: b.closes,
            },
          }
        : {}),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Electrical services',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: id(canonical(servicePath(s)) + '#service'),
        })),
      },
    })
  }
  const faq = p.faq.map(([name, text]) => ({
    '@type': 'Question',
    name,
    acceptedAnswer: { '@type': 'Answer', text },
  }))
  const subject = p.article ? id(url + '#article') : p.service || p.area ? id(url + '#service') : org
  nodes.push(
    {
      '@type': faq.length ? ['WebPage', 'FAQPage'] : 'WebPage',
      ...page,
      url,
      name: p.title,
      description: p.summary,
      isPartOf: web,
      about: subject,
      inLanguage: 'en-IN',
      primaryImageOfPage: photo,
      ...(p.crumbs.length ? { breadcrumb: id(url + '#breadcrumbs') } : {}),
      ...(faq.length ? { mainEntity: faq } : { mainEntity: subject }),
    },
    { '@type': 'ImageObject', ...photo, contentUrl: absolute(p.image), url: absolute(p.image) },
  )
  if (p.crumbs.length)
    nodes.push({
      '@type': 'BreadcrumbList',
      ...id(url + '#breadcrumbs'),
      itemListElement: p.crumbs.map(([to, name], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: canonical(to),
      })),
    })
  if (p.service || p.area)
    nodes.push({
      '@type': 'Service',
      ...subject,
      url,
      name: p.title,
      description: p.summary,
      serviceType: p.service?.name || 'Doorstep electrician',
      provider: org,
      areaServed: p.area
        ? { '@type': 'Place', name: p.area.name, containedInPlace: location }
        : location,
    })
  if (p.article)
    nodes.push({
      '@type': ['Article', 'BlogPosting'],
      ...subject,
      headline: p.title,
      description: p.summary,
      image: photo,
      author: org,
      publisher: org,
      datePublished: p.article.date,
      dateModified: p.article.updated,
      mainEntityOfPage: page,
      url,
    })
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c')
}
