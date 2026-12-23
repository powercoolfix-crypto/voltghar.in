import sr from '@/data/services.json'
import ar from '@/data/areas.json'
import bl from '@/data/articles.json'
import ga from '@/data/gallery.json'
import rv from '@/data/reviews.json'
import { business as b, hours } from './brand'

export const services = sr.filter((s) => s.published),
  areas = ar.filter((a) => a.published),
  articles = bl.filter((a) => a.published)
export const gallery = ga.filter((a) => a.published)
export const reviews = (
  rv as {
    name: string
    rating: number
    description: string
    date: string
    url: string
    published: boolean
  }[]
).filter((a) => a.published)
export type Service = (typeof services)[number]
export type Area = (typeof areas)[number]
export type Article = (typeof articles)[number]
export type FAQ = [string, string][]
export const emergency = '/emergency-electrician'
export const servicePath = (s: Service) => '/services/' + s.slug
export const areaPath = (a: Area) => '/areas/' + a.slug
export const blogPath = (a: Article) => '/blog/' + a.slug
export const popular = [
  'house-wiring',
  'ceiling-fan-installation',
  'led-light-installation',
  'switch-and-socket-repair',
  'mcb-installation-and-replacement',
  'cctv-camera-installation',
  'ev-charger-installation',
  'electrical-repair',
]
export const featured = popular.flatMap((k) => services.filter((s) => s.slug === k))
export const local = [
  'Adajan',
  'Vesu',
  'Pal',
  'Palanpur',
  'City Light',
  'Piplod',
  'Athwa',
  'Rander',
  'Althan',
  'Varachha',
  'Katargam',
  'Jahangirpura',
].flatMap((k) => areas.filter((a) => a.name === k))
export const searchItems = [
  ...services.map((s) => ({
    name: s.name,
    href: servicePath(s),
    type: s.category,
    keywords: s.issue + ' ' + s.summary + ' ' + s.scope,
  })),
  ...areas.map((a) => ({
    name: a.name,
    href: areaPath(a),
    type: 'Service area',
    keywords: b.city + ' ' + a.slug.replaceAll('-', ' '),
  })),
]
export const nav = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/areas', 'Service Areas'],
  ['/about', 'About Us'],
  ['/gallery', 'Gallery'],
  ['/blog', 'Blog'],
  ['/contact', 'Contact'],
]
export const pageInfo: Record<string, [string, string]> = {
  '/': [b.homeTitle + ' in ' + b.city, b.homeDescription],
  '/about': [
    'About ' + b.name,
    'Meet the local team behind our doorstep electrician service and learn how we handle enquiries, estimates and visits.',
  ],
  '/services': [
    'Electrical services in ' + b.city,
    'Search wiring, repair, fan, lighting and installation services. Check the work involved and request a quotation.',
  ],
  '/areas': [
    'Service areas in ' + b.city,
    'Find your neighbourhood, review local visit requirements and request an electrician at your address.',
  ],
  '/gallery': [
    'Electrical work gallery',
    'Browse electrical panels, cable routes, ceiling lighting and other installations by category.',
  ],
  '/blog': [
    'Electrical guides',
    'Practical advice on home wiring, electrical safety, lighting and planning an electrician visit.',
  ],
  '/contact': [
    'Contact ' + b.name,
    'Call or WhatsApp our team to discuss an electrical issue, check service coverage or request a quotation.',
  ],
  '/reviews': [
    'Customer reviews',
    'Find customer feedback and available review links for our electrical service.',
  ],
  '/book-electrician': [
    'Request an electrician visit',
    'Select a service and neighbourhood to prepare a WhatsApp enquiry. Confirm timing and costs directly with the team.',
  ],
  [emergency]: [
    'Urgent electrical help in ' + b.city,
    'Find the right contact for an electrical hazard, a shared outage or an urgent repair. Call to check electrician availability.',
  ],
  '/faq': [
    'Frequently asked questions',
    'Answers about visit availability, estimates, payment, urgent repairs and the details needed to arrange service.',
  ],
  '/privacy-policy': [
    'Privacy policy',
    'How we handle website interactions and contact details you provide by phone or WhatsApp.',
  ],
  '/terms-and-conditions': [
    'Terms and conditions',
    'Service enquiry, visit confirmation, quotation, changes and access terms.',
  ],
  '/sitemap': ['Sitemap', 'Browse all public pages, services, neighbourhoods and electrical guides.'],
}
export const routes = [
  ...Object.keys(pageInfo),
  ...services.map(servicePath),
  ...areas.map(areaPath),
  ...articles.map(blogPath),
]
export const questions: FAQ = [
  [
    'How do I book an electrician in ' + b.city + '?',
    'Call or send a WhatsApp message with your area, the work needed and a preferred time. Our team will confirm the scope and availability directly.',
  ],
  [
    'How much will the visit cost?',
    'We quote for the work you need. Point count, parts, access and testing can affect the estimate. Ask about any visit charge before confirming.',
  ],
  [
    'Can I request a visit for my office or shop?',
    'Yes. Tell us the type of premises, your working hours and which equipment must stay available during the visit.',
  ],
  [
    'What should I do if my MCB keeps tripping?',
    'Leave the affected circuit off and arrange an inspection. Repeated resets can expose damaged wiring to further stress.',
  ],
  [
    'Can I request urgent help?',
    hours + '. If there is smoke, fire or immediate danger, get to safety and call 112 first.',
  ],
  [
    'Do I need to pay online?',
    'No online payment is required here. Confirm the quotation and payment arrangements directly with our team.',
  ],
]
export function details(path: string) {
  const service = services.find((s) => servicePath(s) === path),
    area = areas.find((a) => areaPath(a) === path),
    article = articles.find((a) => blogPath(a) === path)
  const [title, summary] = service
    ? [service.name + ' in ' + b.city, service.summary]
    : area
      ? ['Electrician in ' + area.name + ', ' + b.city, area.summary]
      : article
        ? [article.title, article.summary]
        : pageInfo[path]
  const parent = service ? '/services' : area ? '/areas' : article ? '/blog' : ''
  const crumbs =
    path === '/'
      ? []
      : [
          ['/', 'Home'],
          ...(parent ? [[parent, nav.find((n) => n[0] === parent)![1]]] : []),
          [path, service?.name || area?.name || title],
        ]
  const faq: FAQ = service
    ? [
        [service.question, service.answer],
        [
          'What affects the quote for ' + service.name.toLowerCase() + '?',
          service.cost + '. Confirm what is included before booking.',
        ],
        questions[0],
      ]
    : area
      ? [
          [area.question, area.answer],
          [
            'How do I arrange a visit in ' + area.name + '?',
            'Share your nearest landmark in ' +
              area.name +
              ', property type and preferred time. We will check access and availability before confirming.',
          ],
          questions[1],
        ]
      : ['/', '/faq'].includes(path)
        ? questions
        : path === emergency
          ? [questions[4], questions[3]]
          : []
  const imageId = service?.image || article?.image
  const image = imageId ? '/images/' + imageId + '.webp' : b.shareImage
  return { path, title, summary, service, area, article, crumbs, faq, image }
}
export type Page = ReturnType<typeof details>
