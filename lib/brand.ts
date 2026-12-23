import config from '@/config/business.json'

import { identity } from './site-name'
export const brand = identity(config)
export const business = { ...config, ...brand.names }
export const absolute = (p: string) => new URL(p, brand.root).href
export const canonical = (path: string) => absolute(path === '/' ? '/' : path.replace(/\/$/, '') + '/')
export const call = 'tel:+91' + business.phone
export function chat(service = 'an electrician', area = '') {
  const location = [area, business.city].filter(Boolean).join(', ')
  return (
    'https://wa.me/91' +
    business.whatsapp +
    '?text=' +
    encodeURIComponent(
      'Hello ' +
        business.name +
        ', I need ' +
        service +
        ' in ' +
        location +
        '. Please share your availability and quotation.',
    )
  )
}
export function mapLink(area = '', embed = false) {
  const q = encodeURIComponent(
    [area, business.city, business.region, 'India'].filter(Boolean).join(', '),
  )
  return business.mapBase + (embed ? '?output=embed&q=' : '/search/?api=1&query=') + q
}
export const hours =
  business.opens && business.closes && business.days.length
    ? business.days.join(', ') + ' · ' + business.opens + ' – ' + business.closes
    : 'Call to check availability'
